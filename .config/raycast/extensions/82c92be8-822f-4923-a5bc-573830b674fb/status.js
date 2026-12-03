"use strict";var T=Object.defineProperty;var Te=Object.getOwnPropertyDescriptor;var De=Object.getOwnPropertyNames;var Me=Object.prototype.hasOwnProperty;var Oe=(e,t)=>{for(var n in t)T(e,n,{get:t[n],enumerable:!0})},Re=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of De(t))!Me.call(e,i)&&i!==n&&T(e,i,{get:()=>t[i],enumerable:!(a=Te(t,i))||a.enumerable});return e};var Ne=e=>Re(T({},"__esModule",{value:!0}),e);var pt={};Oe(pt,{activateScheduleMonitor:()=>ct,checkSchedule:()=>K,default:()=>Ae,isScheduleMonitorActivated:()=>ft,maybeAutoCaffeinate:()=>xe});module.exports=Ne(pt);var d=require("@raycast/api"),G=require("node:child_process");var l=require("@raycast/api");var ee=require("@raycast/api");var Y=require("@raycast/api"),V=require("path"),q=require("fs/promises"),z=require("child_process");async function S(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,V.join)(Y.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,q.chmod)(n,"755"),new Promise((a,i)=>{let o=(0,z.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),s=[],c=[];o.stdout?.on("data",r=>{s.push(r.toString())}),o.stderr?.on("data",r=>{c.push(r.toString())}),o.on("exit",r=>{if(r===0)try{let f=s.join("").trim();f.length!=0?a(JSON.parse(f)):a(null)}catch(f){let p=new P("Failed to deserialize result from JSON: "+f.message);p.stdout=s.join("").trim(),p.stderr=c.join("").trim(),i(p)}else{let f=new P(c.join("").trim()||s.join("").trim()||"Could not get any data");f.stdout=s.join("").trim(),f.stderr=c.join("").trim(),i(f)}}),o.on("error",r=>{i(r)});try{let r=JSON.stringify(t);o.stdin.write(r),o.stdin.end()}catch(r){i(new P("Failed to serialize input to JSON: "+r.message))}})}var h={start_caffeinate:async e=>await S("start_caffeinate",e),start_caffeinate_worker:async e=>await S("start_caffeinate_worker",e),stop_caffeinate:async()=>await S("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await S("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await S("is_caffeinate_running"),get_caffeinate_state:async()=>await S("get_caffeinate_state"),list_processes:async()=>await S("list_processes")},X=h.start_caffeinate,wt=h.start_caffeinate_worker,Le=h.stop_caffeinate,Z=h.stop_caffeinate_if_matches,yt=h.is_caffeinate_running,Q=h.get_caffeinate_state,Fe=h.list_processes;var P=class extends Error{constructor(t){super(t),this.name="RustError"}};function je(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function C(e){let t=null;for(let n=0;n<e.length;n++){let a=e[n];if(!a.startsWith("-")||!a.includes("t"))continue;if(a!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let i=e[++n];if(i===void 0||!/^\d+$/.test(i))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=je(Number(i))}return t}function Ue(e){let t=C(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,a=null;if(e){let i=/-w\s+(\d+)/.exec(e);i&&(n=parseInt(i[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(a=parseInt(o[1],10))}return{durationSeconds:t,pid:n,windowHandle:a}}async function te(e){let{durationSeconds:t,pid:n,windowHandle:a}=Ue(e),{preventDisplay:i,preventSystem:o}=(0,ee.getPreferenceValues)();return{sessionId:await X({preventDisplay:i,preventSystem:o,durationSeconds:t,pid:n,windowHandle:a}),prevention:{display:i,system:o,systemOnAC:!1}}}async function ne(e){return await Z(e)}async function ae(){let e=await Q();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}var m=require("@raycast/api"),x=require("node:child_process"),fe=require("node:crypto"),u=require("node:fs/promises"),g=require("node:path"),M=require("node:timers/promises");var ie=require("node:child_process"),oe=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,He=`ObjC.import("Foundation");
${oe}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Je=`function activeAssertions(byPid) {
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
}`,We=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,Ge=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${oe}
${Je}
${We}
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
}`,Ke=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function se({pid:e,createdAt:t}){let n=a=>console.error("Cannot watch for the screen saver:",a);try{let a=(0,ie.spawn)("/bin/sh",["-c",Ke,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:He,COFFEE_DECISION:Ge}});a.once("error",n),a.unref()}catch(a){n(a)}}var _="caffeinationSession",re="legacySessionCutoff",Be=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,k="/usr/bin/caffeinate",Ye=5e3,Ve=5e3,qe=50,ze=500,Xe=40,ce=40,Ze=25;function O(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function R(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:a}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof a!="boolean"))return{display:t,system:n,systemOnAC:a}}function Qe(e,t){let n=new Set(e.filter(a=>/^-[dimsu]+$/.test(a)).flatMap(a=>[...a.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function ue(e,t,n){return new Promise((a,i)=>{(0,x.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:Ye,maxBuffer:8*1024*1024},(o,s,c)=>{o&&!(n&&o.code===1&&!s.trim()&&!c.trim())?i(o):!o&&!s.trim()?i(new Error(c.trim()||"Cannot read the macOS process table")):a(s)})})}async function de(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await ue([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let a=[];for(let i of n.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(i);if(!o)throw new Error("Cannot read the macOS process table");a.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return a}async function et(e){return(await ue(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function b(e){let t=await de(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function le(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function E(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function D(e){return e.code==="ENOENT"}async function N(e){await(0,u.mkdir)(m.environment.supportPath,{recursive:!0});let t=(0,g.join)(m.environment.supportPath,"caffeination.lock"),n=await b(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let a=(0,fe.randomUUID)(),i=(0,g.join)(m.environment.supportPath,`caffeination-${a}.lock`),o=`owner-${a}.json`,s=!1,c,r=0;await(0,u.mkdir)(i,{mode:448});try{await(0,u.writeFile)((0,g.join)(i,o),JSON.stringify(n),{mode:384});let f=Date.now()+Ve;for(;!s;){if(Date.now()>=f)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,u.rename)(i,t),s=!0}catch(y){if(!["EEXIST","ENOTEMPTY"].includes(y.code??""))throw y;try{let w=await(0,u.readdir)(t);if(w.length===0){await(0,u.rmdir)(t);continue}if(w.length!==1||!/^owner-[\w-]+\.json$/.test(w[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let A=(0,g.join)(t,w[0]),$=JSON.parse(await(0,u.readFile)(A,"utf8"));if(!$||!Number.isSafeInteger($.pid)||$.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let B=`${w[0]}:${(await(0,u.stat)(A)).mtimeMs}`;if(r=B===c?r+1:0,c=B,r>=Xe||!E($,await b($.pid))){await(0,u.unlink)(A),await(0,u.rmdir)(t);continue}}catch(w){if(!D(w)&&w.code!=="ENOTEMPTY")throw w;continue}await(0,M.setTimeout)(qe)}}let p=(0,g.join)(t,o),v=setInterval(()=>{let y=new Date;(0,u.utimes)(p,y,y).catch(()=>{})},ze);try{return await e()}finally{clearInterval(v)}}finally{s?(await(0,u.unlink)((0,g.join)(t,o)).catch(f=>{if(!D(f))throw f}),await(0,u.rmdir)(t).catch(f=>{if(!D(f)&&f.code!=="ENOTEMPTY")throw f})):await(0,u.rm)(i,{recursive:!0,force:!0})}}async function pe(e){let t=await m.LocalStorage.getItem(_);if(!t)return;let n;try{let a=JSON.parse(t);a.version===1&&Number.isSafeInteger(a.pid)&&a.pid>0&&a.uid===process.getuid?.()&&a.executable===k&&typeof a.createdAt=="string"&&Number.isFinite(a.startedAt)&&(a.durationSeconds===null||Number.isSafeInteger(a.durationSeconds)&&a.durationSeconds>0)&&(n={...a,reason:O(a.reason),prevention:R(a.prevention)})}catch{}if(n){let a=n.pid,i=e?e.find(({pid:o})=>o===a):await b(a);E(n,i)||(n=void 0)}return n||await m.LocalStorage.removeItem(_),n}async function tt(){let e=Number(await m.LocalStorage.getItem(re));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await m.LocalStorage.setItem(re,String(t)),t}async function nt(e,t,{strict:n=!1}={}){let a=await tt(),i=[];for(let o of e){if(o.executable!==k||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let s=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(s)||s>=a)continue;let c=await et(o.pid).catch(p=>{if(n)throw p;return null});if(c===null)return;let r=Be.exec(c??"");if(!r)continue;let f=r[1]==="t"?s+Number(r[2])*1e3:null;i.push({...o,endsAt:f})}return i.length===1?i[0]:void 0}function L(e,t,n){return{sessionId:e?le(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function F(){let e=await de(),t=await pe(e),n=await nt(e,t),a=e.filter(({executable:i,pid:o})=>(i===k||i==="caffeinate")&&o!==t?.pid).length;return L(t,a,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function j(e,t=L(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function U(e,t){return{stopped:e,state:e?await j(t):await t()}}async function me(e){let t=await pe();if(!t||e!==void 0&&(le(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(E(t,await b(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(a){if(a.code!=="ESRCH")throw a}for(let a=0;a<ce&&E(t,await b(t.pid));a++){if(a===ce-1)throw new Error("Coffee's caffeinate process did not stop");await(0,M.setTimeout)(Ze)}}return await m.LocalStorage.removeItem(_),n}function we(){return N(F)}function ye(e){return N(async()=>U(await me(e),F))}async function Se(e,t,n){let a=C(e);return N(async()=>{await me();let i=Date.now(),o=(0,x.spawn)(k,e,{detached:!0,stdio:"ignore"});await new Promise((c,r)=>{o.once("error",r),o.once("spawn",c)});let s;try{let c=o.pid===void 0?void 0:await b(o.pid);if(!c||c.executable!==k||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");s={...c,version:1,startedAt:i,durationSeconds:a,reason:t,prevention:Qe(e,a!==null)},await m.LocalStorage.setItem(_,JSON.stringify(s)),o.unref()}catch(c){throw o.kill("SIGTERM"),await m.LocalStorage.removeItem(_),c}return n?.allowScreenSaver&&se(s),j(F,L(s,null))})}var ge="caffeinationReason";async function at(e,t){await l.LocalStorage.setItem(ge,JSON.stringify({sessionId:e,...t}))}async function it(e){let t=await l.LocalStorage.getItem(ge);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?O(n.reason):void 0,prevention:"prevention"in n?R(n.prevention):void 0}}catch{return{}}}async function I(){if(process.platform!=="win32")return we();let e=await ae();return{...e,...e.isManaged?await it(e.sessionId):{}}}async function H(e,t,n,a){let i=n?.split(/\s+/).filter(Boolean)??[],o=C(i),s;if(process.platform==="win32"){let r=await te(n);await at(r.sessionId,{reason:a,prevention:r.prevention}),s=r}else{let{preventDisplay:r,allowScreenSaver:f}=(0,l.getPreferenceValues)(),{sessionId:p,prevention:v}=await Se(ot(o!==null,i),a,{allowScreenSaver:r&&f});s={sessionId:p,prevention:v}}let c=Ce(e);return t&&await(0,l.showHUD)(t),await c,s}async function J(e,t){let n;if(process.platform==="win32"){let a=await I();if(a.sessionId!==t||a.reason?.kind!=="schedule")return{stopped:!1,state:a};let i=await ne(t);n=await U(i,I)}else n=await ye(t);return n.stopped&&await Ce(e),n}async function Ce(e){let t=[];e.menubar&&t.push(he("index",{})),e.status&&t.push(he("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function he(e,t){try{await(0,l.launchCommand)({name:e,type:l.LaunchType.Background,context:t})}catch{}}function ot(e,t){let n=(0,l.getPreferenceValues)(),a=[];n.preventDisplay&&a.push("d"),n.preventDisk&&a.push("m"),n.preventSystem&&a.push("i"),n.preventSleepOnAC&&a.push("s");let i=[];return(e?n.preventDisplay:a.length===0)&&i.push("-u"),a.length>0&&i.push(`-${a.join("")}`),i.push(...t),i}function be(){return process.platform==="win32"?"PC":"Mac"}async function Ie(){return(await I()).isManaged}function st(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function ve(){let t=st(new Date().getDay()).toLowerCase(),n=await l.LocalStorage.getItem(t);return W(n)}function W(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}function $e(e,t){return e===void 0||t===void 0?e===t:e.day===t.day&&e.from===t.from&&e.to===t.to&&e.IsManuallyDecafed===t.IsManuallyDecafed&&e.IsRunning===t.IsRunning}function Pe(e){let t=[{label:"d",value:86400},{label:"h",value:3600},{label:"m",value:60},{label:"s",value:1}],n=[];for(let a of t){let i=Math.floor(e/a.value);e%=a.value,i>0&&n.push(`${i}${a.label}`)}return n.join(" ")}var _e="autoCaffeinateRaycastPid",Ee="scheduleMonitorLastRun",rt=120*1e3;async function ct(e=!1){try{return await(0,d.launchCommand)({name:"status",type:d.LaunchType.UserInitiated,context:{returnToSchedule:e}}),!0}catch(t){return console.error("Failed to launch the caffeination schedule monitor:",t),!1}}async function ft(){let e=await d.LocalStorage.getItem(Ee);return typeof e=="number"&&Date.now()-e<=rt}function ut(){if(process.platform==="win32")try{let t=(0,G.execFileSync)("tasklist",["/FI","IMAGENAME eq Raycast.exe","/FO","CSV","/NH"],{encoding:"utf8"}).trim().match(/"Raycast\.exe","(\d+)"/);if(t?.[1])return`pid:${t[1]}`}catch{}else try{let e=(0,G.execFileSync)("/usr/bin/lsappinfo",["info","-app","com.raycast.macos"],{encoding:"utf8"}).trim(),t=e.match(/pid\s*=\s*(\d+)/);if(t?.[1])return`pid:${t[1]}`;let n=e.match(/\d{4}\/\d{2}\/\d{2}\s+\d{2}:\d{2}:\d{2}/);if(n?.[0])return`launch:${n[0]}`}catch{}return`ppid:${process.ppid}`}async function ke(e){let t=W(await d.LocalStorage.getItem(e.day));return $e(t&&{...t,IsRunning:e.IsRunning},e)}async function dt(e){if(!e||Object.keys(e).length===0)return!1;let t=new Date,[n,a]=e.from.split(":").map(Number),[i,o]=e.to.split(":").map(Number),s=t.getHours(),c=t.getMinutes(),r=(s>n||s===n&&c>=a)&&(s<i||s===i&&c<o),f=await I();if(r===!1&&e.IsRunning===!0)return f.sessionId&&f.reason?.kind==="schedule"&&f.reason.day===e.day&&await J({menubar:!0,status:!1},f.sessionId),e.IsRunning=!1,await d.LocalStorage.setItem(e.day,JSON.stringify(e)),!1;if(r===!0&&(!e.IsRunning||!f.isManaged)){let p=new Date(t);p.setHours(i,o,0,0);let v=Math.ceil((p.getTime()-t.getTime())/1e3);if(!await ke(e))return!1;let{sessionId:y}=await H({menubar:!0,status:!0},void 0,`-t ${v}`,{kind:"schedule",day:e.day,from:e.from,to:e.to});return await ke(e)?(e.IsRunning=!0,await d.LocalStorage.setItem(e.day,JSON.stringify(e)),!0):(y&&await J({menubar:!0,status:!0},y),!1)}return r&&f.isManaged}async function K(){let e=await ve();return e===void 0||e.IsManuallyDecafed?!1:await dt(e)}async function xe(e){let t=ut(),n=await d.LocalStorage.getItem(_e);return await d.LocalStorage.setItem(_e,t),!(0,d.getPreferenceValues)().startCaffeinateOnLaunch||await Ie()||(e??await K())||t===n?!1:(await H({menubar:!0,status:!0},`Auto-caffeinating your ${be()}`),!0)}async function Ae(e){e.launchContext?.skipScheduleMonitorHeartbeat||await d.LocalStorage.setItem(Ee,Date.now());let t="\u2716 Coffee inactive";try{let n=await K();await xe(n);let a=await I();if(a.isManaged){t="\u2713 Caffeinated by Coffee";let i=a.reason;if(i?.kind==="while")t=`\u2713 Caffeinated (while ${i.appName} is running)`;else if(i?.kind==="for"){let o=new Date(i.endsAt),s=Math.floor((o.getTime()-Date.now())/1e3);!Number.isNaN(o.getTime())&&s>0&&(t=`\u2713 Caffeinated (${Pe(s)} left)`)}else if(i?.kind==="until"){let o=new Date(i.until);if(!Number.isNaN(o.getTime())&&o.getTime()>Date.now()){let s=o.toLocaleTimeString([],{timeStyle:"short"});t=`\u2713 Caffeinated (until ${o.toDateString()===new Date().toDateString()?s:`${o.toLocaleDateString([],{weekday:"short"})} ${s}`})`}}else i?.kind==="schedule"&&(t=`\u2713 Caffeinated (schedule: ${lt(i.day)} from ${i.from} to ${i.to})`)}if(a.externalCount){let i=`External caffeination (${a.externalCount} ${a.externalCount===1?"process":"processes"})`;t=a.isManaged?`${t} \xB7 ${i}`:`\u2713 ${i}`}}catch(n){console.error("Cannot determine caffeination status:",n),t="Caffeination status unavailable"}await(0,d.updateCommandMetadata)({subtitle:t}),e.launchContext?.returnToSchedule&&await(0,d.launchCommand)({name:"addSchedule",type:d.LaunchType.UserInitiated})}function lt(e){let t=e.charAt(0).toUpperCase()+e.slice(1).toLowerCase();return t.endsWith("s")?t:`${t}s`}0&&(module.exports={activateScheduleMonitor,checkSchedule,isScheduleMonitorActivated,maybeAutoCaffeinate});
