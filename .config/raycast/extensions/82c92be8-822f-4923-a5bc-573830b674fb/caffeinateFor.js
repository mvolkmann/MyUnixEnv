"use strict";var A=Object.defineProperty;var ce=Object.getOwnPropertyDescriptor;var fe=Object.getOwnPropertyNames;var ue=Object.prototype.hasOwnProperty;var de=(t,e)=>{for(var n in e)A(t,n,{get:e[n],enumerable:!0})},le=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of fe(e))!ue.call(t,a)&&a!==n&&A(t,a,{get:()=>e[a],enumerable:!(i=ce(e,a))||i.enumerable});return t};var pe=t=>le(A({},"__esModule",{value:!0}),t);var Ge={};de(Ge,{default:()=>se});module.exports=pe(Ge);var p=require("@raycast/api");var d=require("@raycast/api");var W=require("@raycast/api");var N=require("@raycast/api"),M=require("path"),L=require("fs/promises"),F=require("child_process");async function y(t,...e){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,M.join)(N.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,L.chmod)(n,"755"),new Promise((i,a)=>{let r=(0,F.spawn)(n,[t],{stdio:["pipe","pipe","pipe"]}),o=[],c=[];r.stdout?.on("data",s=>{o.push(s.toString())}),r.stderr?.on("data",s=>{c.push(s.toString())}),r.on("exit",s=>{if(s===0)try{let u=o.join("").trim();u.length!=0?i(JSON.parse(u)):i(null)}catch(u){let m=new I("Failed to deserialize result from JSON: "+u.message);m.stdout=o.join("").trim(),m.stderr=c.join("").trim(),a(m)}else{let u=new I(c.join("").trim()||o.join("").trim()||"Could not get any data");u.stdout=o.join("").trim(),u.stderr=c.join("").trim(),a(u)}}),r.on("error",s=>{a(s)});try{let s=JSON.stringify(e);r.stdin.write(s),r.stdin.end()}catch(s){a(new I("Failed to serialize input to JSON: "+s.message))}})}var S={start_caffeinate:async t=>await y("start_caffeinate",t),start_caffeinate_worker:async t=>await y("start_caffeinate_worker",t),stop_caffeinate:async()=>await y("stop_caffeinate"),stop_caffeinate_if_matches:async t=>await y("stop_caffeinate_if_matches",t),is_caffeinate_running:async()=>await y("is_caffeinate_running"),get_caffeinate_state:async()=>await y("get_caffeinate_state"),list_processes:async()=>await y("list_processes")},j=S.start_caffeinate,Ke=S.start_caffeinate_worker,me=S.stop_caffeinate,we=S.stop_caffeinate_if_matches,Be=S.is_caffeinate_running,ye=S.get_caffeinate_state,Se=S.list_processes;var I=class extends Error{constructor(e){super(e),this.name="RustError"}};function U(t,e=Date.now()){if(!Number.isSafeInteger(t)||t<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(e+t*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return t}function J({hours:t=0,minutes:e=0,seconds:n=0},i=Date.now()){if(![t,e,n].every(a=>Number.isSafeInteger(a)&&a>=0))throw new Error("Please ensure all arguments are non-negative whole numbers within the supported range");return U(t*3600+e*60+n,i)}function g(t){let e=null;for(let n=0;n<t.length;n++){let i=t[n];if(!i.startsWith("-")||!i.includes("t"))continue;if(i!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(e!==null)throw new Error("Specify the caffeination timeout only once");let a=t[++n];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");e=U(Number(a))}return e}function he(t){let e=g(t?.trim().split(/\s+/).filter(Boolean)??[]),n=null,i=null;if(t){let a=/-w\s+(\d+)/.exec(t);a&&(n=parseInt(a[1],10));let r=/-wh\s+(\d+)/.exec(t);r&&(i=parseInt(r[1],10))}return{durationSeconds:e,pid:n,windowHandle:i}}async function G(t){let{durationSeconds:e,pid:n,windowHandle:i}=he(t),{preventDisplay:a,preventSystem:r}=(0,W.getPreferenceValues)();return{sessionId:await j({preventDisplay:a,preventSystem:r,durationSeconds:e,pid:n,windowHandle:i}),prevention:{display:a,system:r,systemOnAC:!1}}}var l=require("@raycast/api"),k=require("node:child_process"),z=require("node:crypto"),f=require("node:fs/promises"),h=require("node:path"),O=require("node:timers/promises");var H=require("node:child_process"),K=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,ge=`ObjC.import("Foundation");
${K}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Ce=`function activeAssertions(byPid) {
  const assertions = [];
  const pids = byPid.allKeys;
  for (let i = 0; i < pids.count; i++) {
    const pid = Number(ObjC.unwrap(pids.objectAtIndex(i)));
    const list = byPid.objectForKey(pids.objectAtIndex(i));
    for (let j = 0; j < list.count; j++) {
      const assertion = list.objectAtIndex(j);
      if (ObjC.unwrap(assertion.objectForKey("AssertLevel")) === 0) continue;
      if (ObjC.unwrap(assertion.objectForKey("AssertionIsStateSuspended")) === true) continue;
      assertions.push({ pid, type: ObjC.unwrap(assertion.objectForKey("AssertType")) });
    }
  }
  return assertions;
}`,be=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,ve=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${K}
${Ce}
${be}
function run(argv) {
  const session = ObjC.castRefToObject($.CGSessionCopyCurrentDictionary());
  const flag = (key) => !session.isNil() && Boolean(ObjC.unwrap(session.objectForKey(key)));
  const displays = Ref();
  if ($.CGGetActiveDisplayList(0, null, displays) !== 0) throw new Error("Cannot list displays");
  const byPid = Ref();
  if ($.IOPMCopyAssertionsByProcess(byPid) !== 0) throw new Error("Cannot read power assertions");
  const state = {
    onConsole: flag("kCGSSessionOnConsoleKey"),
    locked: flag("CGSSessionScreenIsLocked"),
    displays: displays[0],
    assertions: activeAssertions(ObjC.castRefToObject(byPid[0])),
    delay: lockScreenDelay(argv[0]),
    // loginwindow's session clock: kCGEventSourceStateCombinedSessionState, kCGAnyInputEventType (not bridged).
    idle: $.CGEventSourceSecondsSinceLastEventType(0, 0xffffffff),
  };
  return launchVerdict(Number(argv[1]), state) + " " + state.delay;
}`,Ie=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
# ps exits 0 without output when it can't read the process table, and 1 both once the PID is gone and when it fails.
owner() {
  lstart=$(ps -p "$pid" -o lstart= 2>/dev/null) || { kill -0 "$pid" 2>/dev/null && return 1; return 2; }
  [ -n "$lstart" ] || return 1
  [ "$(echo $lstart)" = "$started" ] || return 2
}
read_limit() {
  fresh=0
  value=$(osascript -l JavaScript -e "$COFFEE_IDLE_TIME" com.apple.screensaver 2>/dev/null) || return
  case $value in "" | *[!0-9]*) return 1 ;; esac
  limit=$value
}
sample_idle() {
  value=$(ioreg -c IOHIDSystem -d 4 | awk '/HIDIdleTime/ { printf "%d", $NF / 1000000; exit }')
  case $value in "" | *[!0-9]*) return 1 ;; esac
  idle=$value
}
# HIDIdleTime only falls on input, and otherwise grows at least as much as each requested sleep.
# A sleep that overran by a whole delay could hide input, so that counts too.
had_input() {
  [ $((idle + 1)) -lt $((last + slept * 1000)) ] || [ "$overran" -ge $((limit * 1000)) ]
}
wake_in() {
  [ $((($1 + 999) / 1000)) -lt $delay ] && delay=$((($1 + 999) / 1000))
}
decide() {
  set -- $(osascript -l JavaScript -e "$COFFEE_DECISION" com.apple.screensaver "$pid" 2>/dev/null)
  [ $# = 2 ] || return
  case $2 in *[!0-9]*) return 1 ;; esac
  verdict=$1 limit=$2 fresh=0
}
start_screen_saver() {
  pgrep -q -x -u "$uid" ScreenSaverEngine
  case $? in
    0) armed=0 ;;
    # A Touch ID unlock resets only this HID clock, so sample it last; kill -0 then catches caffeinate exiting meanwhile.
    1) owner && sample_idle && [ "$idle" -ge $((limit * 1000)) ] && kill -0 "$pid" 2>/dev/null &&
      open -b com.apple.ScreenSaver.Engine && armed=0 ;;
  esac
}
# /usr/bin/time times the sleep on CLOCK_MONOTONIC, which setting the clock doesn't move.
# That only matters while input would change something.
pause() {
  measured=$((delay * 1000))
  if [ $armed = 1 ] && [ -z "$blocked" ]; then
    sleep "$delay"
  else
    timed=$(command time -p sleep "$delay" 2>&1 >/dev/null |
      awk '$1 == "real" && $2 ~ /^[0-9]+[.][0-9]+$/ { printf "%d", $2 * 1000 + 0.5; exit }')
    case $timed in "" | *[!0-9]*) ;; *) measured=$timed ;; esac
  fi
  slept=$((slept + delay)) overran=$((overran + measured - delay * 1000)) fresh=$((fresh + delay))
}
while :; do
  owner
  case $? in 0) unknown=0 ;; 1) unknown=$((unknown + 1)) ;; *) break ;; esac
  [ $unknown -ge 20 ] && break
  delay=15
  if [ $unknown = 0 ]; then
    # Idle time means nothing without a delay, so read it before sampling.
    [ $fresh -ge 60 ] && [ "\${limit:-0}" = 0 ] && read_limit
    if [ "\${limit:-0}" -gt 0 ] && sample_idle; then
      had_input && armed=1 blocked=
      # A block whose own sample failed waits from this one.
      [ "$blocked" = next ] && blocked=$idle
      last=$idle slept=0 overran=0
      # Wait out the delay in force when the blocker was seen, unless the delay has since shortened.
      held=0
      [ -n "$blocked" ] && held=$((blocked + (blocked_for < limit ? blocked_for : limit) * 1000))
      if [ "$idle" -lt $((limit * 1000)) ]; then
        wake_in $((limit * 1000 - idle))
      elif [ $armed = 1 ] && [ "$idle" -lt $held ]; then
        wake_in $((held - idle))
      elif [ $armed = 1 ] && decide; then
        case $verdict in
          launch) start_screen_saver ;;
          # The wait starts after the decision, which can be slow.
          blocked)
            blocked_for=$limit blocked=next
            sample_idle && blocked=$idle last=$idle
            ;;
        esac
      fi
    fi
    if [ $fresh -ge 60 ] && [ "\${limit:-0}" != 0 ]; then
      previous=$limit
      read_limit
      # Act on a changed delay now rather than after another sleep.
      [ "$limit" = "$previous" ] || continue
    fi
  fi
  pause
done`;function B({pid:t,createdAt:e}){let n=i=>console.error("Cannot watch for the screen saver:",i);try{let i=(0,H.spawn)("/bin/sh",["-c",Ie,"coffee-screen-saver",String(t),e],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:ge,COFFEE_DECISION:ve}});i.once("error",n),i.unref()}catch(i){n(i)}}var P="caffeinationSession",V="legacySessionCutoff",Pe=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,$="/usr/bin/caffeinate",$e=5e3,_e=5e3,ke=50,Ee=500,xe=40,Y=40,Ae=25;function q(t){if(!t||typeof t!="object"||Array.isArray(t))return;let e=t;if(e.kind==="while"&&typeof e.appName=="string")return{kind:"while",appName:e.appName};if(e.kind==="for"&&typeof e.endsAt=="string"&&Number.isFinite(Date.parse(e.endsAt)))return{kind:"for",endsAt:e.endsAt};if(e.kind==="until"&&typeof e.until=="string"&&Number.isFinite(Date.parse(e.until)))return{kind:"until",until:e.until};if(e.kind==="schedule"&&typeof e.day=="string"&&typeof e.from=="string"&&typeof e.to=="string")return{kind:"schedule",day:e.day,from:e.from,to:e.to}}function X(t){if(!t||typeof t!="object")return;let{display:e,system:n,systemOnAC:i}=t;if(!(typeof e!="boolean"||typeof n!="boolean"||typeof i!="boolean"))return{display:e,system:n,systemOnAC:i}}function Te(t,e){let n=new Set(t.filter(i=>/^-[dimsu]+$/.test(i)).flatMap(i=>[...i.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||e&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function Z(t,e,n){return new Promise((i,a)=>{(0,k.execFile)("/bin/ps",t,{encoding:"utf8",env:e,timeout:$e,maxBuffer:8*1024*1024},(r,o,c)=>{r&&!(n&&r.code===1&&!o.trim()&&!c.trim())?a(r):!r&&!o.trim()?a(new Error(c.trim()||"Cannot read the macOS process table")):i(o)})})}async function Q(t){let e=t===void 0?["-axww"]:["-ww","-p",String(t)],n=await Z([...e,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},t!==void 0);if(!n.trim())return[];let i=[];for(let a of n.trim().split(`
`)){let r=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!r)throw new Error("Cannot read the macOS process table");i.push({pid:Number(r[1]),uid:Number(r[2]),createdAt:r[3].replace(/\s+/g," "),executable:r[4]})}return i}async function Oe(t){return(await Z(["-ww","-p",String(t),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function C(t){let e=await Q(t);if(e.some(n=>n.pid!==t))throw new Error("Unexpected process in macOS PID inspection");return e[0]}function ee(t){return JSON.stringify([t.pid,t.uid,t.createdAt,t.executable,t.startedAt])}function _(t,e){return!!(e&&t.pid===e.pid&&t.uid===e.uid&&t.createdAt===e.createdAt&&t.executable===e.executable)}function T(t){return t.code==="ENOENT"}async function De(t){await(0,f.mkdir)(l.environment.supportPath,{recursive:!0});let e=(0,h.join)(l.environment.supportPath,"caffeination.lock"),n=await C(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let i=(0,z.randomUUID)(),a=(0,h.join)(l.environment.supportPath,`caffeination-${i}.lock`),r=`owner-${i}.json`,o=!1,c,s=0;await(0,f.mkdir)(a,{mode:448});try{await(0,f.writeFile)((0,h.join)(a,r),JSON.stringify(n),{mode:384});let u=Date.now()+_e;for(;!o;){if(Date.now()>=u)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,f.rename)(a,e),o=!0}catch(b){if(!["EEXIST","ENOTEMPTY"].includes(b.code??""))throw b;try{let w=await(0,f.readdir)(e);if(w.length===0){await(0,f.rmdir)(e);continue}if(w.length!==1||!/^owner-[\w-]+\.json$/.test(w[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let x=(0,h.join)(e,w[0]),v=JSON.parse(await(0,f.readFile)(x,"utf8"));if(!v||!Number.isSafeInteger(v.pid)||v.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let R=`${w[0]}:${(await(0,f.stat)(x)).mtimeMs}`;if(s=R===c?s+1:0,c=R,s>=xe||!_(v,await C(v.pid))){await(0,f.unlink)(x),await(0,f.rmdir)(e);continue}}catch(w){if(!T(w)&&w.code!=="ENOTEMPTY")throw w;continue}await(0,O.setTimeout)(ke)}}let m=(0,h.join)(e,r),E=setInterval(()=>{let b=new Date;(0,f.utimes)(m,b,b).catch(()=>{})},Ee);try{return await t()}finally{clearInterval(E)}}finally{o?(await(0,f.unlink)((0,h.join)(e,r)).catch(u=>{if(!T(u))throw u}),await(0,f.rmdir)(e).catch(u=>{if(!T(u)&&u.code!=="ENOTEMPTY")throw u})):await(0,f.rm)(a,{recursive:!0,force:!0})}}async function te(t){let e=await l.LocalStorage.getItem(P);if(!e)return;let n;try{let i=JSON.parse(e);i.version===1&&Number.isSafeInteger(i.pid)&&i.pid>0&&i.uid===process.getuid?.()&&i.executable===$&&typeof i.createdAt=="string"&&Number.isFinite(i.startedAt)&&(i.durationSeconds===null||Number.isSafeInteger(i.durationSeconds)&&i.durationSeconds>0)&&(n={...i,reason:q(i.reason),prevention:X(i.prevention)})}catch{}if(n){let i=n.pid,a=t?t.find(({pid:r})=>r===i):await C(i);_(n,a)||(n=void 0)}return n||await l.LocalStorage.removeItem(P),n}async function Re(){let t=Number(await l.LocalStorage.getItem(V));if(Number.isFinite(t)&&t>0)return t;let e=Date.now();return await l.LocalStorage.setItem(V,String(e)),e}async function Ne(t,e,{strict:n=!1}={}){let i=await Re(),a=[];for(let r of t){if(r.executable!==$||r.uid!==process.getuid?.()||r.pid===e?.pid)continue;let o=Date.parse(`${r.createdAt} UTC`);if(!Number.isFinite(o)||o>=i)continue;let c=await Oe(r.pid).catch(m=>{if(n)throw m;return null});if(c===null)return;let s=Pe.exec(c??"");if(!s)continue;let u=s[1]==="t"?o+Number(s[2])*1e3:null;a.push({...r,endsAt:u})}return a.length===1?a[0]:void 0}function D(t,e,n){return{sessionId:t?ee(t):null,isRunning:!!t||!!e,isManaged:!!t,externalCount:e,totalSeconds:t?.durationSeconds??null,startTime:t?.startedAt??null,reason:t?.reason,prevention:t?.prevention,...n&&{legacySession:n}}}async function Me(){let t=await Q(),e=await te(t),n=await Ne(t,e),i=t.filter(({executable:a,pid:r})=>(a===$||a==="caffeinate")&&r!==e?.pid).length;return D(e,i,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function ne(t,e=D(void 0,null)){try{return await t()}catch(n){return console.error("Cannot read Coffee's state:",n),e}}async function Le(t){let e=await te();if(!e||t!==void 0&&(ee(e)!==t||e.reason?.kind!=="schedule"))return!1;let n=!1;if(_(e,await C(e.pid))){try{process.kill(e.pid,"SIGTERM"),n=!0}catch(i){if(i.code!=="ESRCH")throw i}for(let i=0;i<Y&&_(e,await C(e.pid));i++){if(i===Y-1)throw new Error("Coffee's caffeinate process did not stop");await(0,O.setTimeout)(Ae)}}return await l.LocalStorage.removeItem(P),n}async function ie(t,e,n){let i=g(t);return De(async()=>{await Le();let a=Date.now(),r=(0,k.spawn)($,t,{detached:!0,stdio:"ignore"});await new Promise((c,s)=>{r.once("error",s),r.once("spawn",c)});let o;try{let c=r.pid===void 0?void 0:await C(r.pid);if(!c||c.executable!==$||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");o={...c,version:1,startedAt:a,durationSeconds:i,reason:e,prevention:Te(t,i!==null)},await l.LocalStorage.setItem(P,JSON.stringify(o)),r.unref()}catch(c){throw r.kill("SIGTERM"),await l.LocalStorage.removeItem(P),c}return n?.allowScreenSaver&&B(o),ne(Me,D(o,null))})}var Fe="caffeinationReason";async function je(t,e){await d.LocalStorage.setItem(Fe,JSON.stringify({sessionId:t,...e}))}async function re(t,e,n,i){let a=n?.split(/\s+/).filter(Boolean)??[],r=g(a),o;if(process.platform==="win32"){let s=await G(n);await je(s.sessionId,{reason:i,prevention:s.prevention}),o=s}else{let{preventDisplay:s,allowScreenSaver:u}=(0,d.getPreferenceValues)(),{sessionId:m,prevention:E}=await ie(Je(r!==null,a),i,{allowScreenSaver:s&&u});o={sessionId:m,prevention:E}}let c=Ue(t);return e&&await(0,d.showHUD)(e),await c,o}async function Ue(t){let e=[];t.menubar&&e.push(ae("index",{})),t.status&&e.push(ae("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(e)}async function ae(t,e){try{await(0,d.launchCommand)({name:t,type:d.LaunchType.Background,context:e})}catch{}}function Je(t,e){let n=(0,d.getPreferenceValues)(),i=[];n.preventDisplay&&i.push("d"),n.preventDisk&&i.push("m"),n.preventSystem&&i.push("i"),n.preventSleepOnAC&&i.push("s");let a=[];return(t?n.preventDisplay:i.length===0)&&a.push("-u"),i.length>0&&a.push(`-${i.join("")}`),a.push(...e),a}function oe(){return process.platform==="win32"?"PC":"Mac"}async function We({hours:t,minutes:e,seconds:n}){if(!(t||e||n)){await(0,p.showToast)(p.Toast.Style.Failure,"No values set for caffeinate length");return}let a;try{a=J({hours:t?Number(t):void 0,minutes:e?Number(e):void 0,seconds:n?Number(n):void 0})}catch(o){await(0,p.showToast)(p.Toast.Style.Failure,o instanceof Error?o.message:String(o));return}let r=`${t?`${t}h`:""}${e?`${e}m`:""}${n?`${n}s`:""}`;await(0,p.closeMainWindow)({clearRootSearch:!0,popToRootType:p.PopToRootType.Immediate}),await re({menubar:!0,status:!0},`Caffeinating your ${oe()} for ${r}`,`-t ${a}`,{kind:"for",endsAt:new Date(Date.now()+a*1e3).toISOString()})}async function se(t){try{await We(t.arguments)}catch(e){await(0,p.showToast)(p.Toast.Style.Failure,"Failed to caffeinate",e instanceof Error?e.message:String(e))}}
