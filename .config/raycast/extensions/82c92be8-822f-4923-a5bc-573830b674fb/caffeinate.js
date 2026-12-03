"use strict";var x=Object.defineProperty;var se=Object.getOwnPropertyDescriptor;var re=Object.getOwnPropertyNames;var ce=Object.prototype.hasOwnProperty;var fe=(t,e)=>{for(var n in e)x(t,n,{get:e[n],enumerable:!0})},ue=(t,e,n,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of re(e))!ce.call(t,a)&&a!==n&&x(t,a,{get:()=>e[a],enumerable:!(i=se(e,a))||i.enumerable});return t};var de=t=>ue(x({},"__esModule",{value:!0}),t);var He={};fe(He,{default:()=>We});module.exports=de(He);var d=require("@raycast/api");var F=require("@raycast/api");var R=require("@raycast/api"),N=require("path"),M=require("fs/promises"),L=require("child_process");async function w(t,...e){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,N.join)(R.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,M.chmod)(n,"755"),new Promise((i,a)=>{let o=(0,L.spawn)(n,[t],{stdio:["pipe","pipe","pipe"]}),s=[],c=[];o.stdout?.on("data",r=>{s.push(r.toString())}),o.stderr?.on("data",r=>{c.push(r.toString())}),o.on("exit",r=>{if(r===0)try{let u=s.join("").trim();u.length!=0?i(JSON.parse(u)):i(null)}catch(u){let p=new v("Failed to deserialize result from JSON: "+u.message);p.stdout=s.join("").trim(),p.stderr=c.join("").trim(),a(p)}else{let u=new v(c.join("").trim()||s.join("").trim()||"Could not get any data");u.stdout=s.join("").trim(),u.stderr=c.join("").trim(),a(u)}}),o.on("error",r=>{a(r)});try{let r=JSON.stringify(e);o.stdin.write(r),o.stdin.end()}catch(r){a(new v("Failed to serialize input to JSON: "+r.message))}})}var y={start_caffeinate:async t=>await w("start_caffeinate",t),start_caffeinate_worker:async t=>await w("start_caffeinate_worker",t),stop_caffeinate:async()=>await w("stop_caffeinate"),stop_caffeinate_if_matches:async t=>await w("stop_caffeinate_if_matches",t),is_caffeinate_running:async()=>await w("is_caffeinate_running"),get_caffeinate_state:async()=>await w("get_caffeinate_state"),list_processes:async()=>await w("list_processes")},j=y.start_caffeinate,Be=y.start_caffeinate_worker,le=y.stop_caffeinate,pe=y.stop_caffeinate_if_matches,Ye=y.is_caffeinate_running,me=y.get_caffeinate_state,we=y.list_processes;var v=class extends Error{constructor(e){super(e),this.name="RustError"}};function ye(t,e=Date.now()){if(!Number.isSafeInteger(t)||t<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(e+t*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return t}function S(t){let e=null;for(let n=0;n<t.length;n++){let i=t[n];if(!i.startsWith("-")||!i.includes("t"))continue;if(i!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(e!==null)throw new Error("Specify the caffeination timeout only once");let a=t[++n];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");e=ye(Number(a))}return e}function he(t){let e=S(t?.trim().split(/\s+/).filter(Boolean)??[]),n=null,i=null;if(t){let a=/-w\s+(\d+)/.exec(t);a&&(n=parseInt(a[1],10));let o=/-wh\s+(\d+)/.exec(t);o&&(i=parseInt(o[1],10))}return{durationSeconds:e,pid:n,windowHandle:i}}async function U(t){let{durationSeconds:e,pid:n,windowHandle:i}=he(t),{preventDisplay:a,preventSystem:o}=(0,F.getPreferenceValues)();return{sessionId:await j({preventDisplay:a,preventSystem:o,durationSeconds:e,pid:n,windowHandle:i}),prevention:{display:a,system:o,systemOnAC:!1}}}var l=require("@raycast/api"),$=require("node:child_process"),B=require("node:crypto"),f=require("node:fs/promises"),h=require("node:path"),T=require("node:timers/promises");var J=require("node:child_process"),G=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Se=`ObjC.import("Foundation");
${G}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,ge=`function activeAssertions(byPid) {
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
}`,Ce=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,be=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${G}
${ge}
${Ce}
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
}`,ve=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function W({pid:t,createdAt:e}){let n=i=>console.error("Cannot watch for the screen saver:",i);try{let i=(0,J.spawn)("/bin/sh",["-c",ve,"coffee-screen-saver",String(t),e],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Se,COFFEE_DECISION:be}});i.once("error",n),i.unref()}catch(i){n(i)}}var I="caffeinationSession",H="legacySessionCutoff",Ie=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,P="/usr/bin/caffeinate",Pe=5e3,_e=5e3,$e=50,ke=500,Ee=40,K=40,xe=25;function Y(t){if(!t||typeof t!="object"||Array.isArray(t))return;let e=t;if(e.kind==="while"&&typeof e.appName=="string")return{kind:"while",appName:e.appName};if(e.kind==="for"&&typeof e.endsAt=="string"&&Number.isFinite(Date.parse(e.endsAt)))return{kind:"for",endsAt:e.endsAt};if(e.kind==="until"&&typeof e.until=="string"&&Number.isFinite(Date.parse(e.until)))return{kind:"until",until:e.until};if(e.kind==="schedule"&&typeof e.day=="string"&&typeof e.from=="string"&&typeof e.to=="string")return{kind:"schedule",day:e.day,from:e.from,to:e.to}}function V(t){if(!t||typeof t!="object")return;let{display:e,system:n,systemOnAC:i}=t;if(!(typeof e!="boolean"||typeof n!="boolean"||typeof i!="boolean"))return{display:e,system:n,systemOnAC:i}}function Ae(t,e){let n=new Set(t.filter(i=>/^-[dimsu]+$/.test(i)).flatMap(i=>[...i.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||e&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function z(t,e,n){return new Promise((i,a)=>{(0,$.execFile)("/bin/ps",t,{encoding:"utf8",env:e,timeout:Pe,maxBuffer:8*1024*1024},(o,s,c)=>{o&&!(n&&o.code===1&&!s.trim()&&!c.trim())?a(o):!o&&!s.trim()?a(new Error(c.trim()||"Cannot read the macOS process table")):i(s)})})}async function q(t){let e=t===void 0?["-axww"]:["-ww","-p",String(t)],n=await z([...e,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},t!==void 0);if(!n.trim())return[];let i=[];for(let a of n.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!o)throw new Error("Cannot read the macOS process table");i.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return i}async function Te(t){return(await z(["-ww","-p",String(t),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function g(t){let e=await q(t);if(e.some(n=>n.pid!==t))throw new Error("Unexpected process in macOS PID inspection");return e[0]}function X(t){return JSON.stringify([t.pid,t.uid,t.createdAt,t.executable,t.startedAt])}function _(t,e){return!!(e&&t.pid===e.pid&&t.uid===e.uid&&t.createdAt===e.createdAt&&t.executable===e.executable)}function A(t){return t.code==="ENOENT"}async function Oe(t){await(0,f.mkdir)(l.environment.supportPath,{recursive:!0});let e=(0,h.join)(l.environment.supportPath,"caffeination.lock"),n=await g(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let i=(0,B.randomUUID)(),a=(0,h.join)(l.environment.supportPath,`caffeination-${i}.lock`),o=`owner-${i}.json`,s=!1,c,r=0;await(0,f.mkdir)(a,{mode:448});try{await(0,f.writeFile)((0,h.join)(a,o),JSON.stringify(n),{mode:384});let u=Date.now()+_e;for(;!s;){if(Date.now()>=u)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,f.rename)(a,e),s=!0}catch(C){if(!["EEXIST","ENOTEMPTY"].includes(C.code??""))throw C;try{let m=await(0,f.readdir)(e);if(m.length===0){await(0,f.rmdir)(e);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let E=(0,h.join)(e,m[0]),b=JSON.parse(await(0,f.readFile)(E,"utf8"));if(!b||!Number.isSafeInteger(b.pid)||b.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let D=`${m[0]}:${(await(0,f.stat)(E)).mtimeMs}`;if(r=D===c?r+1:0,c=D,r>=Ee||!_(b,await g(b.pid))){await(0,f.unlink)(E),await(0,f.rmdir)(e);continue}}catch(m){if(!A(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,T.setTimeout)($e)}}let p=(0,h.join)(e,o),k=setInterval(()=>{let C=new Date;(0,f.utimes)(p,C,C).catch(()=>{})},ke);try{return await t()}finally{clearInterval(k)}}finally{s?(await(0,f.unlink)((0,h.join)(e,o)).catch(u=>{if(!A(u))throw u}),await(0,f.rmdir)(e).catch(u=>{if(!A(u)&&u.code!=="ENOTEMPTY")throw u})):await(0,f.rm)(a,{recursive:!0,force:!0})}}async function Z(t){let e=await l.LocalStorage.getItem(I);if(!e)return;let n;try{let i=JSON.parse(e);i.version===1&&Number.isSafeInteger(i.pid)&&i.pid>0&&i.uid===process.getuid?.()&&i.executable===P&&typeof i.createdAt=="string"&&Number.isFinite(i.startedAt)&&(i.durationSeconds===null||Number.isSafeInteger(i.durationSeconds)&&i.durationSeconds>0)&&(n={...i,reason:Y(i.reason),prevention:V(i.prevention)})}catch{}if(n){let i=n.pid,a=t?t.find(({pid:o})=>o===i):await g(i);_(n,a)||(n=void 0)}return n||await l.LocalStorage.removeItem(I),n}async function De(){let t=Number(await l.LocalStorage.getItem(H));if(Number.isFinite(t)&&t>0)return t;let e=Date.now();return await l.LocalStorage.setItem(H,String(e)),e}async function Re(t,e,{strict:n=!1}={}){let i=await De(),a=[];for(let o of t){if(o.executable!==P||o.uid!==process.getuid?.()||o.pid===e?.pid)continue;let s=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(s)||s>=i)continue;let c=await Te(o.pid).catch(p=>{if(n)throw p;return null});if(c===null)return;let r=Ie.exec(c??"");if(!r)continue;let u=r[1]==="t"?s+Number(r[2])*1e3:null;a.push({...o,endsAt:u})}return a.length===1?a[0]:void 0}function O(t,e,n){return{sessionId:t?X(t):null,isRunning:!!t||!!e,isManaged:!!t,externalCount:e,totalSeconds:t?.durationSeconds??null,startTime:t?.startedAt??null,reason:t?.reason,prevention:t?.prevention,...n&&{legacySession:n}}}async function Ne(){let t=await q(),e=await Z(t),n=await Re(t,e),i=t.filter(({executable:a,pid:o})=>(a===P||a==="caffeinate")&&o!==e?.pid).length;return O(e,i,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function Q(t,e=O(void 0,null)){try{return await t()}catch(n){return console.error("Cannot read Coffee's state:",n),e}}async function Me(t){let e=await Z();if(!e||t!==void 0&&(X(e)!==t||e.reason?.kind!=="schedule"))return!1;let n=!1;if(_(e,await g(e.pid))){try{process.kill(e.pid,"SIGTERM"),n=!0}catch(i){if(i.code!=="ESRCH")throw i}for(let i=0;i<K&&_(e,await g(e.pid));i++){if(i===K-1)throw new Error("Coffee's caffeinate process did not stop");await(0,T.setTimeout)(xe)}}return await l.LocalStorage.removeItem(I),n}async function ee(t,e,n){let i=S(t);return Oe(async()=>{await Me();let a=Date.now(),o=(0,$.spawn)(P,t,{detached:!0,stdio:"ignore"});await new Promise((c,r)=>{o.once("error",r),o.once("spawn",c)});let s;try{let c=o.pid===void 0?void 0:await g(o.pid);if(!c||c.executable!==P||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");s={...c,version:1,startedAt:a,durationSeconds:i,reason:e,prevention:Ae(t,i!==null)},await l.LocalStorage.setItem(I,JSON.stringify(s)),o.unref()}catch(c){throw o.kill("SIGTERM"),await l.LocalStorage.removeItem(I),c}return n?.allowScreenSaver&&W(s),Q(Ne,O(s,null))})}var Le="caffeinationReason";async function je(t,e){await d.LocalStorage.setItem(Le,JSON.stringify({sessionId:t,...e}))}async function ne(t,e,n,i){let a=n?.split(/\s+/).filter(Boolean)??[],o=S(a),s;if(process.platform==="win32"){let r=await U(n);await je(r.sessionId,{reason:i,prevention:r.prevention}),s=r}else{let{preventDisplay:r,allowScreenSaver:u}=(0,d.getPreferenceValues)(),{sessionId:p,prevention:k}=await ee(Ue(o!==null,a),i,{allowScreenSaver:r&&u});s={sessionId:p,prevention:k}}let c=Fe(t);return e&&await(0,d.showHUD)(e),await c,s}async function Fe(t){let e=[];t.menubar&&e.push(te("index",{})),t.status&&e.push(te("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(e)}async function te(t,e){try{await(0,d.launchCommand)({name:t,type:d.LaunchType.Background,context:e})}catch{}}function Ue(t,e){let n=(0,d.getPreferenceValues)(),i=[];n.preventDisplay&&i.push("d"),n.preventDisk&&i.push("m"),n.preventSystem&&i.push("i"),n.preventSleepOnAC&&i.push("s");let a=[];return(t?n.preventDisplay:i.length===0)&&a.push("-u"),i.length>0&&a.push(`-${i.join("")}`),a.push(...e),a}function ie(){return process.platform==="win32"?"PC":"Mac"}function Je(t){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][t]}async function ae(){let e=Je(new Date().getDay()).toLowerCase(),n=await d.LocalStorage.getItem(e);return Ge(n)}function Ge(t){if(typeof t=="string")try{let e=JSON.parse(t);if(!e||typeof e!="object"||Array.isArray(e))return;let n=e;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}async function oe(t,e){switch(t){case"caffeinate":{e.IsManuallyDecafed=!1,e.IsRunning=!1,await d.LocalStorage.setItem(e.day,JSON.stringify(e));break}case"decaffeinate":{e.IsManuallyDecafed=!0,e.IsRunning=!1,await d.LocalStorage.setItem(e.day,JSON.stringify(e));break}default:break}}var We=async()=>{let t=await ae();t?.IsRunning&&await oe("decaffeinate",t),await ne({menubar:!0,status:!0},`Your ${ie()} is now caffeinated`)};
