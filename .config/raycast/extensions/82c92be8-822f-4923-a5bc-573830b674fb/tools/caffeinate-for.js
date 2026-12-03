"use strict";var x=Object.defineProperty;var re=Object.getOwnPropertyDescriptor;var se=Object.getOwnPropertyNames;var ce=Object.prototype.hasOwnProperty;var fe=(t,e)=>{for(var i in e)x(t,i,{get:e[i],enumerable:!0})},ue=(t,e,i,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of se(e))!ce.call(t,a)&&a!==i&&x(t,a,{get:()=>e[a],enumerable:!(n=re(e,a))||n.enumerable});return t};var de=t=>ue(x({},"__esModule",{value:!0}),t);var We={};fe(We,{default:()=>Ge});module.exports=de(We);var d=require("@raycast/api");var J=require("@raycast/api");var R=require("@raycast/api"),N=require("path"),M=require("fs/promises"),L=require("child_process");async function w(t,...e){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let i=(0,N.join)(R.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,M.chmod)(i,"755"),new Promise((n,a)=>{let o=(0,L.spawn)(i,[t],{stdio:["pipe","pipe","pipe"]}),r=[],c=[];o.stdout?.on("data",s=>{r.push(s.toString())}),o.stderr?.on("data",s=>{c.push(s.toString())}),o.on("exit",s=>{if(s===0)try{let u=r.join("").trim();u.length!=0?n(JSON.parse(u)):n(null)}catch(u){let p=new v("Failed to deserialize result from JSON: "+u.message);p.stdout=r.join("").trim(),p.stderr=c.join("").trim(),a(p)}else{let u=new v(c.join("").trim()||r.join("").trim()||"Could not get any data");u.stdout=r.join("").trim(),u.stderr=c.join("").trim(),a(u)}}),o.on("error",s=>{a(s)});try{let s=JSON.stringify(e);o.stdin.write(s),o.stdin.end()}catch(s){a(new v("Failed to serialize input to JSON: "+s.message))}})}var y={start_caffeinate:async t=>await w("start_caffeinate",t),start_caffeinate_worker:async t=>await w("start_caffeinate_worker",t),stop_caffeinate:async()=>await w("stop_caffeinate"),stop_caffeinate_if_matches:async t=>await w("stop_caffeinate_if_matches",t),is_caffeinate_running:async()=>await w("is_caffeinate_running"),get_caffeinate_state:async()=>await w("get_caffeinate_state"),list_processes:async()=>await w("list_processes")},j=y.start_caffeinate,Ke=y.start_caffeinate_worker,le=y.stop_caffeinate,pe=y.stop_caffeinate_if_matches,Be=y.is_caffeinate_running,me=y.get_caffeinate_state,we=y.list_processes;var v=class extends Error{constructor(e){super(e),this.name="RustError"}};function F(t,e=Date.now()){if(!Number.isSafeInteger(t)||t<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(e+t*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return t}function U({hours:t=0,minutes:e=0,seconds:i=0},n=Date.now()){if(![t,e,i].every(a=>Number.isSafeInteger(a)&&a>=0))throw new Error("Please ensure all arguments are non-negative whole numbers within the supported range");return F(t*3600+e*60+i,n)}function S(t){let e=null;for(let i=0;i<t.length;i++){let n=t[i];if(!n.startsWith("-")||!n.includes("t"))continue;if(n!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(e!==null)throw new Error("Specify the caffeination timeout only once");let a=t[++i];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");e=F(Number(a))}return e}function ye(t){let e=S(t?.trim().split(/\s+/).filter(Boolean)??[]),i=null,n=null;if(t){let a=/-w\s+(\d+)/.exec(t);a&&(i=parseInt(a[1],10));let o=/-wh\s+(\d+)/.exec(t);o&&(n=parseInt(o[1],10))}return{durationSeconds:e,pid:i,windowHandle:n}}async function G(t){let{durationSeconds:e,pid:i,windowHandle:n}=ye(t),{preventDisplay:a,preventSystem:o}=(0,J.getPreferenceValues)();return{sessionId:await j({preventDisplay:a,preventSystem:o,durationSeconds:e,pid:i,windowHandle:n}),prevention:{display:a,system:o,systemOnAC:!1}}}var l=require("@raycast/api"),_=require("node:child_process"),V=require("node:crypto"),f=require("node:fs/promises"),h=require("node:path"),T=require("node:timers/promises");var W=require("node:child_process"),H=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,he=`ObjC.import("Foundation");
${H}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Se=`function activeAssertions(byPid) {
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
}`,ge=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,Ce=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${H}
${Se}
${ge}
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
}`,be=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function K({pid:t,createdAt:e}){let i=n=>console.error("Cannot watch for the screen saver:",n);try{let n=(0,W.spawn)("/bin/sh",["-c",be,"coffee-screen-saver",String(t),e],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:he,COFFEE_DECISION:Ce}});n.once("error",i),n.unref()}catch(n){i(n)}}var I="caffeinationSession",B="legacySessionCutoff",ve=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,P="/usr/bin/caffeinate",Ie=5e3,Pe=5e3,$e=50,_e=500,ke=40,Y=40,Ee=25;function z(t){if(!t||typeof t!="object"||Array.isArray(t))return;let e=t;if(e.kind==="while"&&typeof e.appName=="string")return{kind:"while",appName:e.appName};if(e.kind==="for"&&typeof e.endsAt=="string"&&Number.isFinite(Date.parse(e.endsAt)))return{kind:"for",endsAt:e.endsAt};if(e.kind==="until"&&typeof e.until=="string"&&Number.isFinite(Date.parse(e.until)))return{kind:"until",until:e.until};if(e.kind==="schedule"&&typeof e.day=="string"&&typeof e.from=="string"&&typeof e.to=="string")return{kind:"schedule",day:e.day,from:e.from,to:e.to}}function q(t){if(!t||typeof t!="object")return;let{display:e,system:i,systemOnAC:n}=t;if(!(typeof e!="boolean"||typeof i!="boolean"||typeof n!="boolean"))return{display:e,system:i,systemOnAC:n}}function xe(t,e){let i=new Set(t.filter(n=>/^-[dimsu]+$/.test(n)).flatMap(n=>[...n.slice(1)]));return i.size===0&&i.add("i"),{display:i.has("d")||e&&i.has("u"),system:i.has("i"),systemOnAC:i.has("s")}}function X(t,e,i){return new Promise((n,a)=>{(0,_.execFile)("/bin/ps",t,{encoding:"utf8",env:e,timeout:Ie,maxBuffer:8*1024*1024},(o,r,c)=>{o&&!(i&&o.code===1&&!r.trim()&&!c.trim())?a(o):!o&&!r.trim()?a(new Error(c.trim()||"Cannot read the macOS process table")):n(r)})})}async function Z(t){let e=t===void 0?["-axww"]:["-ww","-p",String(t)],i=await X([...e,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},t!==void 0);if(!i.trim())return[];let n=[];for(let a of i.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!o)throw new Error("Cannot read the macOS process table");n.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return n}async function Ae(t){return(await X(["-ww","-p",String(t),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function g(t){let e=await Z(t);if(e.some(i=>i.pid!==t))throw new Error("Unexpected process in macOS PID inspection");return e[0]}function Q(t){return JSON.stringify([t.pid,t.uid,t.createdAt,t.executable,t.startedAt])}function $(t,e){return!!(e&&t.pid===e.pid&&t.uid===e.uid&&t.createdAt===e.createdAt&&t.executable===e.executable)}function A(t){return t.code==="ENOENT"}async function Te(t){await(0,f.mkdir)(l.environment.supportPath,{recursive:!0});let e=(0,h.join)(l.environment.supportPath,"caffeination.lock"),i=await g(process.pid);if(!i)throw new Error("Cannot identify the Coffee command process");let n=(0,V.randomUUID)(),a=(0,h.join)(l.environment.supportPath,`caffeination-${n}.lock`),o=`owner-${n}.json`,r=!1,c,s=0;await(0,f.mkdir)(a,{mode:448});try{await(0,f.writeFile)((0,h.join)(a,o),JSON.stringify(i),{mode:384});let u=Date.now()+Pe;for(;!r;){if(Date.now()>=u)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,f.rename)(a,e),r=!0}catch(C){if(!["EEXIST","ENOTEMPTY"].includes(C.code??""))throw C;try{let m=await(0,f.readdir)(e);if(m.length===0){await(0,f.rmdir)(e);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let E=(0,h.join)(e,m[0]),b=JSON.parse(await(0,f.readFile)(E,"utf8"));if(!b||!Number.isSafeInteger(b.pid)||b.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let D=`${m[0]}:${(await(0,f.stat)(E)).mtimeMs}`;if(s=D===c?s+1:0,c=D,s>=ke||!$(b,await g(b.pid))){await(0,f.unlink)(E),await(0,f.rmdir)(e);continue}}catch(m){if(!A(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,T.setTimeout)($e)}}let p=(0,h.join)(e,o),k=setInterval(()=>{let C=new Date;(0,f.utimes)(p,C,C).catch(()=>{})},_e);try{return await t()}finally{clearInterval(k)}}finally{r?(await(0,f.unlink)((0,h.join)(e,o)).catch(u=>{if(!A(u))throw u}),await(0,f.rmdir)(e).catch(u=>{if(!A(u)&&u.code!=="ENOTEMPTY")throw u})):await(0,f.rm)(a,{recursive:!0,force:!0})}}async function ee(t){let e=await l.LocalStorage.getItem(I);if(!e)return;let i;try{let n=JSON.parse(e);n.version===1&&Number.isSafeInteger(n.pid)&&n.pid>0&&n.uid===process.getuid?.()&&n.executable===P&&typeof n.createdAt=="string"&&Number.isFinite(n.startedAt)&&(n.durationSeconds===null||Number.isSafeInteger(n.durationSeconds)&&n.durationSeconds>0)&&(i={...n,reason:z(n.reason),prevention:q(n.prevention)})}catch{}if(i){let n=i.pid,a=t?t.find(({pid:o})=>o===n):await g(n);$(i,a)||(i=void 0)}return i||await l.LocalStorage.removeItem(I),i}async function Oe(){let t=Number(await l.LocalStorage.getItem(B));if(Number.isFinite(t)&&t>0)return t;let e=Date.now();return await l.LocalStorage.setItem(B,String(e)),e}async function De(t,e,{strict:i=!1}={}){let n=await Oe(),a=[];for(let o of t){if(o.executable!==P||o.uid!==process.getuid?.()||o.pid===e?.pid)continue;let r=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(r)||r>=n)continue;let c=await Ae(o.pid).catch(p=>{if(i)throw p;return null});if(c===null)return;let s=ve.exec(c??"");if(!s)continue;let u=s[1]==="t"?r+Number(s[2])*1e3:null;a.push({...o,endsAt:u})}return a.length===1?a[0]:void 0}function O(t,e,i){return{sessionId:t?Q(t):null,isRunning:!!t||!!e,isManaged:!!t,externalCount:e,totalSeconds:t?.durationSeconds??null,startTime:t?.startedAt??null,reason:t?.reason,prevention:t?.prevention,...i&&{legacySession:i}}}async function Re(){let t=await Z(),e=await ee(t),i=await De(t,e),n=t.filter(({executable:a,pid:o})=>(a===P||a==="caffeinate")&&o!==e?.pid).length;return O(e,n,i&&{pid:i.pid,createdAt:i.createdAt,endsAt:i.endsAt})}async function te(t,e=O(void 0,null)){try{return await t()}catch(i){return console.error("Cannot read Coffee's state:",i),e}}async function Ne(t){let e=await ee();if(!e||t!==void 0&&(Q(e)!==t||e.reason?.kind!=="schedule"))return!1;let i=!1;if($(e,await g(e.pid))){try{process.kill(e.pid,"SIGTERM"),i=!0}catch(n){if(n.code!=="ESRCH")throw n}for(let n=0;n<Y&&$(e,await g(e.pid));n++){if(n===Y-1)throw new Error("Coffee's caffeinate process did not stop");await(0,T.setTimeout)(Ee)}}return await l.LocalStorage.removeItem(I),i}async function ne(t,e,i){let n=S(t);return Te(async()=>{await Ne();let a=Date.now(),o=(0,_.spawn)(P,t,{detached:!0,stdio:"ignore"});await new Promise((c,s)=>{o.once("error",s),o.once("spawn",c)});let r;try{let c=o.pid===void 0?void 0:await g(o.pid);if(!c||c.executable!==P||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");r={...c,version:1,startedAt:a,durationSeconds:n,reason:e,prevention:xe(t,n!==null)},await l.LocalStorage.setItem(I,JSON.stringify(r)),o.unref()}catch(c){throw o.kill("SIGTERM"),await l.LocalStorage.removeItem(I),c}return i?.allowScreenSaver&&K(r),te(Re,O(r,null))})}var Me="caffeinationReason";async function Le(t,e){await d.LocalStorage.setItem(Me,JSON.stringify({sessionId:t,...e}))}async function ae(t,e,i,n){let a=i?.split(/\s+/).filter(Boolean)??[],o=S(a),r;if(process.platform==="win32"){let s=await G(i);await Le(s.sessionId,{reason:n,prevention:s.prevention}),r=s}else{let{preventDisplay:s,allowScreenSaver:u}=(0,d.getPreferenceValues)(),{sessionId:p,prevention:k}=await ne(Fe(o!==null,a),n,{allowScreenSaver:s&&u});r={sessionId:p,prevention:k}}let c=je(t);return e&&await(0,d.showHUD)(e),await c,r}async function je(t){let e=[];t.menubar&&e.push(ie("index",{})),t.status&&e.push(ie("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(e)}async function ie(t,e){try{await(0,d.launchCommand)({name:t,type:d.LaunchType.Background,context:e})}catch{}}function Fe(t,e){let i=(0,d.getPreferenceValues)(),n=[];i.preventDisplay&&n.push("d"),i.preventDisk&&n.push("m"),i.preventSystem&&n.push("i"),i.preventSleepOnAC&&n.push("s");let a=[];return(t?i.preventDisplay:n.length===0)&&a.push("-u"),n.length>0&&a.push(`-${n.join("")}`),a.push(...e),a}function Ue(){return process.platform==="win32"?"PC":"Mac"}function Je({display:t,system:e,systemOnAC:i}){let n="because Prevent display sleep and Prevent system sleep are off for this session";if(process.platform==="win32")return e?void 0:`it isn't keeping your PC awake ${t?"because Prevent system sleep is off for this session":n}`;if(!(t||e))return i?`it keeps your Mac awake only on AC power ${n}`:`it isn't keeping your Mac awake ${n}`}function oe(t,e){let i=e&&Je(e);return i?`Coffee is active ${t}, but ${i}`:e?`${Ue()} will stay awake ${t}`:`Coffee is active ${t}`}async function Ge(t){let{hours:e=0,minutes:i=0,seconds:n=0}=t;if(e===0&&i===0&&n===0)throw new Error("Please specify a duration");let a=U({hours:e,minutes:i,seconds:n}),o=`${e?`${e}h`:""}${i?`${i}m`:""}${n?`${n}s`:""}`,{prevention:r}=await ae({menubar:!0,status:!0},void 0,`-t ${a}`,{kind:"for",endsAt:new Date(Date.now()+a*1e3).toISOString()});return oe(`for ${o}`,r)}
