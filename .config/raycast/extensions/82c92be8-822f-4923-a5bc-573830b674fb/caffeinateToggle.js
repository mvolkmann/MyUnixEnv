"use strict";var A=Object.defineProperty;var ve=Object.getOwnPropertyDescriptor;var Ie=Object.getOwnPropertyNames;var Pe=Object.prototype.hasOwnProperty;var _e=(e,t)=>{for(var n in t)A(e,n,{get:t[n],enumerable:!0})},$e=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Ie(t))!Pe.call(e,a)&&a!==n&&A(e,a,{get:()=>t[a],enumerable:!(i=ve(t,a))||i.enumerable});return e};var ke=e=>$e(A({},"__esModule",{value:!0}),e);var st={};_e(st,{default:()=>at});module.exports=ke(st);var c=require("@raycast/api");var Y=require("@raycast/api");var U=require("@raycast/api"),J=require("path"),G=require("fs/promises"),W=require("child_process");async function w(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,J.join)(U.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,G.chmod)(n,"755"),new Promise((i,a)=>{let s=(0,W.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),o=[],f=[];s.stdout?.on("data",r=>{o.push(r.toString())}),s.stderr?.on("data",r=>{f.push(r.toString())}),s.on("exit",r=>{if(r===0)try{let d=o.join("").trim();d.length!=0?i(JSON.parse(d)):i(null)}catch(d){let p=new v("Failed to deserialize result from JSON: "+d.message);p.stdout=o.join("").trim(),p.stderr=f.join("").trim(),a(p)}else{let d=new v(f.join("").trim()||o.join("").trim()||"Could not get any data");d.stdout=o.join("").trim(),d.stderr=f.join("").trim(),a(d)}}),s.on("error",r=>{a(r)});try{let r=JSON.stringify(t);s.stdin.write(r),s.stdin.end()}catch(r){a(new v("Failed to serialize input to JSON: "+r.message))}})}var y={start_caffeinate:async e=>await w("start_caffeinate",e),start_caffeinate_worker:async e=>await w("start_caffeinate_worker",e),stop_caffeinate:async()=>await w("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await w("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await w("is_caffeinate_running"),get_caffeinate_state:async()=>await w("get_caffeinate_state"),list_processes:async()=>await w("list_processes")},H=y.start_caffeinate,rt=y.start_caffeinate_worker,K=y.stop_caffeinate,Ee=y.stop_caffeinate_if_matches,ct=y.is_caffeinate_running,B=y.get_caffeinate_state,xe=y.list_processes;var v=class extends Error{constructor(t){super(t),this.name="RustError"}};function Ae(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function h(e){let t=null;for(let n=0;n<e.length;n++){let i=e[n];if(!i.startsWith("-")||!i.includes("t"))continue;if(i!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let a=e[++n];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=Ae(Number(a))}return t}function Te(e){let t=h(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,i=null;if(e){let a=/-w\s+(\d+)/.exec(e);a&&(n=parseInt(a[1],10));let s=/-wh\s+(\d+)/.exec(e);s&&(i=parseInt(s[1],10))}return{durationSeconds:t,pid:n,windowHandle:i}}async function V(e){let{durationSeconds:t,pid:n,windowHandle:i}=Te(e),{preventDisplay:a,preventSystem:s}=(0,Y.getPreferenceValues)();return{sessionId:await H({preventDisplay:a,preventSystem:s,durationSeconds:t,pid:n,windowHandle:i}),prevention:{display:a,system:s,systemOnAC:!1}}}async function z(){return await K()}async function q(){let e=await B();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}function X(e,t){return e?.IsRunning?t?{allowed:!0,pauseRunningSchedule:!0}:{allowed:!1}:{allowed:!0,pauseRunningSchedule:!1}}var l=require("@raycast/api"),$=require("node:child_process"),ie=require("node:crypto"),u=require("node:fs/promises"),S=require("node:path"),O=require("node:timers/promises");var Z=require("node:child_process"),Q=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Oe=`ObjC.import("Foundation");
${Q}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Re=`function activeAssertions(byPid) {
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
}`,De=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,Ne=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${Q}
${Re}
${De}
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
}`,Me=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function ee({pid:e,createdAt:t}){let n=i=>console.error("Cannot watch for the screen saver:",i);try{let i=(0,Z.spawn)("/bin/sh",["-c",Me,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Oe,COFFEE_DECISION:Ne}});i.once("error",n),i.unref()}catch(i){n(i)}}var I="caffeinationSession",te="legacySessionCutoff",Le=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,P="/usr/bin/caffeinate",je=5e3,Fe=5e3,Ue=50,Je=500,Ge=40,ne=40,We=25;function R(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function D(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:i}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof i!="boolean"))return{display:t,system:n,systemOnAC:i}}function He(e,t){let n=new Set(e.filter(i=>/^-[dimsu]+$/.test(i)).flatMap(i=>[...i.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function ae(e,t,n){return new Promise((i,a)=>{(0,$.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:je,maxBuffer:8*1024*1024},(s,o,f)=>{s&&!(n&&s.code===1&&!o.trim()&&!f.trim())?a(s):!s&&!o.trim()?a(new Error(f.trim()||"Cannot read the macOS process table")):i(o)})})}async function se(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await ae([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let i=[];for(let a of n.trim().split(`
`)){let s=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!s)throw new Error("Cannot read the macOS process table");i.push({pid:Number(s[1]),uid:Number(s[2]),createdAt:s[3].replace(/\s+/g," "),executable:s[4]})}return i}async function Ke(e){return(await ae(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function g(e){let t=await se(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function oe(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function _(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function T(e){return e.code==="ENOENT"}async function N(e){await(0,u.mkdir)(l.environment.supportPath,{recursive:!0});let t=(0,S.join)(l.environment.supportPath,"caffeination.lock"),n=await g(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let i=(0,ie.randomUUID)(),a=(0,S.join)(l.environment.supportPath,`caffeination-${i}.lock`),s=`owner-${i}.json`,o=!1,f,r=0;await(0,u.mkdir)(a,{mode:448});try{await(0,u.writeFile)((0,S.join)(a,s),JSON.stringify(n),{mode:384});let d=Date.now()+Fe;for(;!o;){if(Date.now()>=d)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,u.rename)(a,t),o=!0}catch(C){if(!["EEXIST","ENOTEMPTY"].includes(C.code??""))throw C;try{let m=await(0,u.readdir)(t);if(m.length===0){await(0,u.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let x=(0,S.join)(t,m[0]),b=JSON.parse(await(0,u.readFile)(x,"utf8"));if(!b||!Number.isSafeInteger(b.pid)||b.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let F=`${m[0]}:${(await(0,u.stat)(x)).mtimeMs}`;if(r=F===f?r+1:0,f=F,r>=Ge||!_(b,await g(b.pid))){await(0,u.unlink)(x),await(0,u.rmdir)(t);continue}}catch(m){if(!T(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,O.setTimeout)(Ue)}}let p=(0,S.join)(t,s),E=setInterval(()=>{let C=new Date;(0,u.utimes)(p,C,C).catch(()=>{})},Je);try{return await e()}finally{clearInterval(E)}}finally{o?(await(0,u.unlink)((0,S.join)(t,s)).catch(d=>{if(!T(d))throw d}),await(0,u.rmdir)(t).catch(d=>{if(!T(d)&&d.code!=="ENOTEMPTY")throw d})):await(0,u.rm)(a,{recursive:!0,force:!0})}}async function re(e){let t=await l.LocalStorage.getItem(I);if(!t)return;let n;try{let i=JSON.parse(t);i.version===1&&Number.isSafeInteger(i.pid)&&i.pid>0&&i.uid===process.getuid?.()&&i.executable===P&&typeof i.createdAt=="string"&&Number.isFinite(i.startedAt)&&(i.durationSeconds===null||Number.isSafeInteger(i.durationSeconds)&&i.durationSeconds>0)&&(n={...i,reason:R(i.reason),prevention:D(i.prevention)})}catch{}if(n){let i=n.pid,a=e?e.find(({pid:s})=>s===i):await g(i);_(n,a)||(n=void 0)}return n||await l.LocalStorage.removeItem(I),n}async function Be(){let e=Number(await l.LocalStorage.getItem(te));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await l.LocalStorage.setItem(te,String(t)),t}async function Ye(e,t,{strict:n=!1}={}){let i=await Be(),a=[];for(let s of e){if(s.executable!==P||s.uid!==process.getuid?.()||s.pid===t?.pid)continue;let o=Date.parse(`${s.createdAt} UTC`);if(!Number.isFinite(o)||o>=i)continue;let f=await Ke(s.pid).catch(p=>{if(n)throw p;return null});if(f===null)return;let r=Le.exec(f??"");if(!r)continue;let d=r[1]==="t"?o+Number(r[2])*1e3:null;a.push({...s,endsAt:d})}return a.length===1?a[0]:void 0}function M(e,t,n){return{sessionId:e?oe(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function L(){let e=await se(),t=await re(e),n=await Ye(e,t),i=e.filter(({executable:a,pid:s})=>(a===P||a==="caffeinate")&&s!==t?.pid).length;return M(t,i,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function k(e,t=M(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function ce(e){let t=await re();if(!t||e!==void 0&&(oe(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(_(t,await g(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(i){if(i.code!=="ESRCH")throw i}for(let i=0;i<ne&&_(t,await g(t.pid));i++){if(i===ne-1)throw new Error("Coffee's caffeinate process did not stop");await(0,O.setTimeout)(We)}}return await l.LocalStorage.removeItem(I),n}function fe(){return N(L)}function ue(){return N(async()=>(await ce(),k(L)))}async function de(e,t,n){let i=h(e);return N(async()=>{await ce();let a=Date.now(),s=(0,$.spawn)(P,e,{detached:!0,stdio:"ignore"});await new Promise((f,r)=>{s.once("error",r),s.once("spawn",f)});let o;try{let f=s.pid===void 0?void 0:await g(s.pid);if(!f||f.executable!==P||f.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");o={...f,version:1,startedAt:a,durationSeconds:i,reason:t,prevention:He(e,i!==null)},await l.LocalStorage.setItem(I,JSON.stringify(o)),s.unref()}catch(f){throw s.kill("SIGTERM"),await l.LocalStorage.removeItem(I),f}return n?.allowScreenSaver&&ee(o),k(L,M(o,null))})}var j="caffeinationReason";async function Ve(e,t){await c.LocalStorage.setItem(j,JSON.stringify({sessionId:e,...t}))}async function ze(e){let t=await c.LocalStorage.getItem(j);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?R(n.reason):void 0,prevention:"prevention"in n?D(n.prevention):void 0}}catch{return{}}}async function pe(){if(process.platform!=="win32")return fe();let e=await q();return{...e,...e.isManaged?await ze(e.sessionId):{}}}async function qe(e,t){try{await(0,c.showToast)(e);return}catch(n){console.error(n)}try{await(0,c.showHUD)(t??(e.message?`${e.title}: ${e.message}`:e.title))}catch(n){console.error(n)}}async function me(){let e=X(await be(),(0,c.getPreferenceValues)().decaffeinatePausesSchedules);return e.allowed||await qe({style:c.Toast.Style.Failure,title:"Caffeination schedule running",message:"Pause to decaffeinate",primaryAction:{title:"Open Schedules",onAction:()=>(0,c.launchCommand)({name:"addSchedule",type:c.LaunchType.UserInitiated})}},"Caffeination schedule running: pause it in Schedule Caffeination to decaffeinate"),e}function Xe(e,t=!1){let n=t?"Coffee caffeination stopped (schedule paused)":"Coffee caffeination stopped";return e.externalCount?`${n}; external caffeination remains active`:n}async function we(e,t,n,i){let a=n?.split(/\s+/).filter(Boolean)??[],s=h(a),o;if(process.platform==="win32"){let r=await V(n);await Ve(r.sessionId,{reason:i,prevention:r.prevention}),o=r}else{let{preventDisplay:r,allowScreenSaver:d}=(0,c.getPreferenceValues)(),{sessionId:p,prevention:E}=await de(et(s!==null,a),i,{allowScreenSaver:r&&d});o={sessionId:p,prevention:E}}let f=Se(e);return t&&await(0,c.showHUD)(t),await f,o}async function ye(e,t=!1,n){let i=n?.pauseRunningSchedule?await Ze():void 0,a;try{process.platform==="win32"?await z():a=await ue()}catch(o){throw i&&await Qe(i),o}a??=await k(pe),process.platform!=="win32"&&await c.LocalStorage.removeItem(j);let s=Se(e);return t&&await(0,c.showHUD)(Xe(a,!!i)),await s,a}async function Ze(){let e=await be();if(!(!e||!it(e)||!e.IsRunning))return await nt("decaffeinate",e),e}async function Qe(e){e.IsManuallyDecafed=!1,e.IsRunning=!0,await c.LocalStorage.setItem(e.day,JSON.stringify(e))}async function Se(e){let t=[];e.menubar&&t.push(le("index",{})),e.status&&t.push(le("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function le(e,t){try{await(0,c.launchCommand)({name:e,type:c.LaunchType.Background,context:t})}catch{}}function et(e,t){let n=(0,c.getPreferenceValues)(),i=[];n.preventDisplay&&i.push("d"),n.preventDisk&&i.push("m"),n.preventSystem&&i.push("i"),n.preventSleepOnAC&&i.push("s");let a=[];return(e?n.preventDisplay:i.length===0)&&a.push("-u"),i.length>0&&a.push(`-${i.join("")}`),a.push(...t),a}function he(){return process.platform==="win32"?"PC":"Mac"}async function ge(){return(await pe()).isManaged}function Ce(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function be(){let t=Ce(new Date().getDay()).toLowerCase(),n=await c.LocalStorage.getItem(t);return tt(n)}function tt(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}async function nt(e,t){switch(e){case"caffeinate":{t.IsManuallyDecafed=!1,t.IsRunning=!1,await c.LocalStorage.setItem(t.day,JSON.stringify(t));break}case"decaffeinate":{t.IsManuallyDecafed=!0,t.IsRunning=!1,await c.LocalStorage.setItem(t.day,JSON.stringify(t));break}default:break}}function it(e){let n=Ce(new Date().getDay()).toLowerCase();return e.day===n}var at=async()=>{if(await ge()){let t=await me();if(!t.allowed)return;await ye({menubar:!0,status:!0},!0,{pauseRunningSchedule:t.pauseRunningSchedule})}else await we({menubar:!0,status:!0},`Your ${he()} is now caffeinated`)};
