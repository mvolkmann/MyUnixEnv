"use strict";var T=Object.defineProperty;var Pe=Object.getOwnPropertyDescriptor;var _e=Object.getOwnPropertyNames;var ke=Object.prototype.hasOwnProperty;var xe=(e,t)=>{for(var n in t)T(e,n,{get:t[n],enumerable:!0})},Ee=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of _e(t))!ke.call(e,i)&&i!==n&&T(e,i,{get:()=>t[i],enumerable:!(a=Pe(t,i))||a.enumerable});return e};var Ae=e=>Ee(T({},"__esModule",{value:!0}),e);var it={};xe(it,{default:()=>nt});module.exports=Ae(it);var y=require("@raycast/api");var d=require("@raycast/api");var Z=require("@raycast/api");var K=require("@raycast/api"),B=require("path"),Y=require("fs/promises"),V=require("child_process");async function S(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,B.join)(K.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,Y.chmod)(n,"755"),new Promise((a,i)=>{let o=(0,V.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),r=[],f=[];o.stdout?.on("data",s=>{r.push(s.toString())}),o.stderr?.on("data",s=>{f.push(s.toString())}),o.on("exit",s=>{if(s===0)try{let c=r.join("").trim();c.length!=0?a(JSON.parse(c)):a(null)}catch(c){let l=new P("Failed to deserialize result from JSON: "+c.message);l.stdout=r.join("").trim(),l.stderr=f.join("").trim(),i(l)}else{let c=new P(f.join("").trim()||r.join("").trim()||"Could not get any data");c.stdout=r.join("").trim(),c.stderr=f.join("").trim(),i(c)}}),o.on("error",s=>{i(s)});try{let s=JSON.stringify(t);o.stdin.write(s),o.stdin.end()}catch(s){i(new P("Failed to serialize input to JSON: "+s.message))}})}var h={start_caffeinate:async e=>await S("start_caffeinate",e),start_caffeinate_worker:async e=>await S("start_caffeinate_worker",e),stop_caffeinate:async()=>await S("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await S("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await S("is_caffeinate_running"),get_caffeinate_state:async()=>await S("get_caffeinate_state"),list_processes:async()=>await S("list_processes")},q=h.start_caffeinate,rt=h.start_caffeinate_worker,Te=h.stop_caffeinate,z=h.stop_caffeinate_if_matches,st=h.is_caffeinate_running,X=h.get_caffeinate_state,De=h.list_processes;var P=class extends Error{constructor(t){super(t),this.name="RustError"}};function Me(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function C(e){let t=null;for(let n=0;n<e.length;n++){let a=e[n];if(!a.startsWith("-")||!a.includes("t"))continue;if(a!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let i=e[++n];if(i===void 0||!/^\d+$/.test(i))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=Me(Number(i))}return t}function Oe(e){let t=C(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,a=null;if(e){let i=/-w\s+(\d+)/.exec(e);i&&(n=parseInt(i[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(a=parseInt(o[1],10))}return{durationSeconds:t,pid:n,windowHandle:a}}async function Q(e){let{durationSeconds:t,pid:n,windowHandle:a}=Oe(e),{preventDisplay:i,preventSystem:o}=(0,Z.getPreferenceValues)();return{sessionId:await q({preventDisplay:i,preventSystem:o,durationSeconds:t,pid:n,windowHandle:a}),prevention:{display:i,system:o,systemOnAC:!1}}}async function ee(e){return await z(e)}async function te(){let e=await X();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}var p=require("@raycast/api"),E=require("node:child_process"),se=require("node:crypto"),u=require("node:fs/promises"),g=require("node:path"),M=require("node:timers/promises");var ne=require("node:child_process"),ae=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Re=`ObjC.import("Foundation");
${ae}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Ne=`function activeAssertions(byPid) {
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
}`,Le=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,Fe=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${ae}
${Ne}
${Le}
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
}`,je=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function ie({pid:e,createdAt:t}){let n=a=>console.error("Cannot watch for the screen saver:",a);try{let a=(0,ne.spawn)("/bin/sh",["-c",je,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Re,COFFEE_DECISION:Fe}});a.once("error",n),a.unref()}catch(a){n(a)}}var _="caffeinationSession",oe="legacySessionCutoff",Ue=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,k="/usr/bin/caffeinate",He=5e3,Je=5e3,We=50,Ge=500,Ke=40,re=40,Be=25;function O(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function R(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:a}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof a!="boolean"))return{display:t,system:n,systemOnAC:a}}function Ye(e,t){let n=new Set(e.filter(a=>/^-[dimsu]+$/.test(a)).flatMap(a=>[...a.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function ce(e,t,n){return new Promise((a,i)=>{(0,E.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:He,maxBuffer:8*1024*1024},(o,r,f)=>{o&&!(n&&o.code===1&&!r.trim()&&!f.trim())?i(o):!o&&!r.trim()?i(new Error(f.trim()||"Cannot read the macOS process table")):a(r)})})}async function fe(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await ce([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let a=[];for(let i of n.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(i);if(!o)throw new Error("Cannot read the macOS process table");a.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return a}async function Ve(e){return(await ce(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function b(e){let t=await fe(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function ue(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function x(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function D(e){return e.code==="ENOENT"}async function N(e){await(0,u.mkdir)(p.environment.supportPath,{recursive:!0});let t=(0,g.join)(p.environment.supportPath,"caffeination.lock"),n=await b(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let a=(0,se.randomUUID)(),i=(0,g.join)(p.environment.supportPath,`caffeination-${a}.lock`),o=`owner-${a}.json`,r=!1,f,s=0;await(0,u.mkdir)(i,{mode:448});try{await(0,u.writeFile)((0,g.join)(i,o),JSON.stringify(n),{mode:384});let c=Date.now()+Je;for(;!r;){if(Date.now()>=c)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,u.rename)(i,t),r=!0}catch(w){if(!["EEXIST","ENOTEMPTY"].includes(w.code??""))throw w;try{let m=await(0,u.readdir)(t);if(m.length===0){await(0,u.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let A=(0,g.join)(t,m[0]),$=JSON.parse(await(0,u.readFile)(A,"utf8"));if(!$||!Number.isSafeInteger($.pid)||$.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let G=`${m[0]}:${(await(0,u.stat)(A)).mtimeMs}`;if(s=G===f?s+1:0,f=G,s>=Ke||!x($,await b($.pid))){await(0,u.unlink)(A),await(0,u.rmdir)(t);continue}}catch(m){if(!D(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,M.setTimeout)(We)}}let l=(0,g.join)(t,o),v=setInterval(()=>{let w=new Date;(0,u.utimes)(l,w,w).catch(()=>{})},Ge);try{return await e()}finally{clearInterval(v)}}finally{r?(await(0,u.unlink)((0,g.join)(t,o)).catch(c=>{if(!D(c))throw c}),await(0,u.rmdir)(t).catch(c=>{if(!D(c)&&c.code!=="ENOTEMPTY")throw c})):await(0,u.rm)(i,{recursive:!0,force:!0})}}async function de(e){let t=await p.LocalStorage.getItem(_);if(!t)return;let n;try{let a=JSON.parse(t);a.version===1&&Number.isSafeInteger(a.pid)&&a.pid>0&&a.uid===process.getuid?.()&&a.executable===k&&typeof a.createdAt=="string"&&Number.isFinite(a.startedAt)&&(a.durationSeconds===null||Number.isSafeInteger(a.durationSeconds)&&a.durationSeconds>0)&&(n={...a,reason:O(a.reason),prevention:R(a.prevention)})}catch{}if(n){let a=n.pid,i=e?e.find(({pid:o})=>o===a):await b(a);x(n,i)||(n=void 0)}return n||await p.LocalStorage.removeItem(_),n}async function qe(){let e=Number(await p.LocalStorage.getItem(oe));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await p.LocalStorage.setItem(oe,String(t)),t}async function ze(e,t,{strict:n=!1}={}){let a=await qe(),i=[];for(let o of e){if(o.executable!==k||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let r=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(r)||r>=a)continue;let f=await Ve(o.pid).catch(l=>{if(n)throw l;return null});if(f===null)return;let s=Ue.exec(f??"");if(!s)continue;let c=s[1]==="t"?r+Number(s[2])*1e3:null;i.push({...o,endsAt:c})}return i.length===1?i[0]:void 0}function L(e,t,n){return{sessionId:e?ue(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function F(){let e=await fe(),t=await de(e),n=await ze(e,t),a=e.filter(({executable:i,pid:o})=>(i===k||i==="caffeinate")&&o!==t?.pid).length;return L(t,a,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function j(e,t=L(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function U(e,t){return{stopped:e,state:e?await j(t):await t()}}async function le(e){let t=await de();if(!t||e!==void 0&&(ue(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(x(t,await b(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(a){if(a.code!=="ESRCH")throw a}for(let a=0;a<re&&x(t,await b(t.pid));a++){if(a===re-1)throw new Error("Coffee's caffeinate process did not stop");await(0,M.setTimeout)(Be)}}return await p.LocalStorage.removeItem(_),n}function pe(){return N(F)}function me(e){return N(async()=>U(await le(e),F))}async function we(e,t,n){let a=C(e);return N(async()=>{await le();let i=Date.now(),o=(0,E.spawn)(k,e,{detached:!0,stdio:"ignore"});await new Promise((f,s)=>{o.once("error",s),o.once("spawn",f)});let r;try{let f=o.pid===void 0?void 0:await b(o.pid);if(!f||f.executable!==k||f.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");r={...f,version:1,startedAt:i,durationSeconds:a,reason:t,prevention:Ye(e,a!==null)},await p.LocalStorage.setItem(_,JSON.stringify(r)),o.unref()}catch(f){throw o.kill("SIGTERM"),await p.LocalStorage.removeItem(_),f}return n?.allowScreenSaver&&ie(r),j(F,L(r,null))})}var Se="caffeinationReason";async function Xe(e,t){await d.LocalStorage.setItem(Se,JSON.stringify({sessionId:e,...t}))}async function Ze(e){let t=await d.LocalStorage.getItem(Se);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?O(n.reason):void 0,prevention:"prevention"in n?R(n.prevention):void 0}}catch{return{}}}async function I(){if(process.platform!=="win32")return pe();let e=await te();return{...e,...e.isManaged?await Ze(e.sessionId):{}}}async function he(e,t,n,a){let i=n?.split(/\s+/).filter(Boolean)??[],o=C(i),r;if(process.platform==="win32"){let s=await Q(n);await Xe(s.sessionId,{reason:a,prevention:s.prevention}),r=s}else{let{preventDisplay:s,allowScreenSaver:c}=(0,d.getPreferenceValues)(),{sessionId:l,prevention:v}=await we(Qe(o!==null,i),a,{allowScreenSaver:s&&c});r={sessionId:l,prevention:v}}let f=ge(e);return t&&await(0,d.showHUD)(t),await f,r}async function H(e,t){let n;if(process.platform==="win32"){let a=await I();if(a.sessionId!==t||a.reason?.kind!=="schedule")return{stopped:!1,state:a};let i=await ee(t);n=await U(i,I)}else n=await me(t);return n.stopped&&await ge(e),n}async function ge(e){let t=[];e.menubar&&t.push(ye("index",{})),e.status&&t.push(ye("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function ye(e,t){try{await(0,d.launchCommand)({name:e,type:d.LaunchType.Background,context:t})}catch{}}function Qe(e,t){let n=(0,d.getPreferenceValues)(),a=[];n.preventDisplay&&a.push("d"),n.preventDisk&&a.push("m"),n.preventSystem&&a.push("i"),n.preventSleepOnAC&&a.push("s");let i=[];return(e?n.preventDisplay:a.length===0)&&i.push("-u"),a.length>0&&i.push(`-${a.join("")}`),i.push(...t),i}function J(){return process.platform==="win32"?"PC":"Mac"}function Ce({display:e,system:t,systemOnAC:n}){let a="because Prevent display sleep and Prevent system sleep are off for this session";if(process.platform==="win32")return t?void 0:`it isn't keeping your PC awake ${e?"because Prevent system sleep is off for this session":a}`;if(!(e||t))return n?`it keeps your Mac awake only on AC power ${a}`:`it isn't keeping your Mac awake ${a}`}function et(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function be(){let t=et(new Date().getDay()).toLowerCase(),n=await d.LocalStorage.getItem(t);return W(n)}function W(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}function Ie(e,t){return e===void 0||t===void 0?e===t:e.day===t.day&&e.from===t.from&&e.to===t.to&&e.IsManuallyDecafed===t.IsManuallyDecafed&&e.IsRunning===t.IsRunning}var Nt=120*1e3;async function ve(e){let t=W(await y.LocalStorage.getItem(e.day));return Ie(t&&{...t,IsRunning:e.IsRunning},e)}async function tt(e){if(!e||Object.keys(e).length===0)return!1;let t=new Date,[n,a]=e.from.split(":").map(Number),[i,o]=e.to.split(":").map(Number),r=t.getHours(),f=t.getMinutes(),s=(r>n||r===n&&f>=a)&&(r<i||r===i&&f<o),c=await I();if(s===!1&&e.IsRunning===!0)return c.sessionId&&c.reason?.kind==="schedule"&&c.reason.day===e.day&&await H({menubar:!0,status:!1},c.sessionId),e.IsRunning=!1,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!1;if(s===!0&&(!e.IsRunning||!c.isManaged)){let l=new Date(t);l.setHours(i,o,0,0);let v=Math.ceil((l.getTime()-t.getTime())/1e3);if(!await ve(e))return!1;let{sessionId:w}=await he({menubar:!0,status:!0},void 0,`-t ${v}`,{kind:"schedule",day:e.day,from:e.from,to:e.to});return await ve(e)?(e.IsRunning=!0,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!0):(w&&await H({menubar:!0,status:!0},w),!1)}return s&&c.isManaged}async function $e(){let e=await be();return e===void 0||e.IsManuallyDecafed?!1:await tt(e)}async function nt(){await $e();let e=await I(),t=`${e.externalCount} ${e.externalCount===1?"process":"processes"}`;if(e.isManaged){let n=e.externalCount?`; external caffeination is also active (${t})`:"";return`${at(e.prevention)}${n}`}return e.externalCount?`Coffee is inactive; external caffeination is active (${t})`:`Coffee is inactive; ${e.externalCount===null?"external sleep prevention is not monitored on Windows":"no caffeinate processes were detected"}`}function at(e){if(!e)return"Coffee is active";let t=Ce(e);return t?`Coffee is active, but ${t}`:`Coffee is currently keeping your ${J()} awake`}
