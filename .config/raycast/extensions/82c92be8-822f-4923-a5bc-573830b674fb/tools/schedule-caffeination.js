"use strict";var A=Object.defineProperty;var _e=Object.getOwnPropertyDescriptor;var ke=Object.getOwnPropertyNames;var Ee=Object.prototype.hasOwnProperty;var De=(e,t)=>{for(var n in t)A(e,n,{get:t[n],enumerable:!0})},Te=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of ke(t))!Ee.call(e,i)&&i!==n&&A(e,i,{get:()=>t[i],enumerable:!(a=_e(t,i))||a.enumerable});return e};var Ae=e=>Te(A({},"__esModule",{value:!0}),e);var it={};De(it,{default:()=>at});module.exports=Ae(it);var xe=require("@raycast/api");var C=require("@raycast/api");async function B(e){let t=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],n=e.toLowerCase(),a=/(\d{2}:\d{2})/g,i=n.match(a);if(!i||i.length<2)return await(0,C.showToast)({style:C.Toast.Style.Failure,title:"Enter both a start and end time",message:"Example: Monday from 09:00 to 17:00"}),null;let[o,s]=i,r=t.filter(f=>n.includes(f));return n.includes("except")?r.length===0?(await(0,C.showToast)({style:C.Toast.Style.Failure,title:"Enter the days to exclude",message:"Example: Every day except Saturday and Sunday from 09:00 to 17:00"}),null):{days:t.filter(u=>!r.includes(u)),from:o,to:s}:{days:r.length>0?r:t,from:o,to:s}}var l=require("@raycast/api");var ee=require("@raycast/api");var Y=require("@raycast/api"),V=require("path"),q=require("fs/promises"),z=require("child_process");async function h(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,V.join)(Y.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,q.chmod)(n,"755"),new Promise((a,i)=>{let o=(0,z.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),s=[],r=[];o.stdout?.on("data",c=>{s.push(c.toString())}),o.stderr?.on("data",c=>{r.push(c.toString())}),o.on("exit",c=>{if(c===0)try{let f=s.join("").trim();f.length!=0?a(JSON.parse(f)):a(null)}catch(f){let u=new $("Failed to deserialize result from JSON: "+f.message);u.stdout=s.join("").trim(),u.stderr=r.join("").trim(),i(u)}else{let f=new $(r.join("").trim()||s.join("").trim()||"Could not get any data");f.stdout=s.join("").trim(),f.stderr=r.join("").trim(),i(f)}}),o.on("error",c=>{i(c)});try{let c=JSON.stringify(t);o.stdin.write(c),o.stdin.end()}catch(c){i(new $("Failed to serialize input to JSON: "+c.message))}})}var S={start_caffeinate:async e=>await h("start_caffeinate",e),start_caffeinate_worker:async e=>await h("start_caffeinate_worker",e),stop_caffeinate:async()=>await h("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await h("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await h("is_caffeinate_running"),get_caffeinate_state:async()=>await h("get_caffeinate_state"),list_processes:async()=>await h("list_processes")},X=S.start_caffeinate,rt=S.start_caffeinate_worker,Me=S.stop_caffeinate,Z=S.stop_caffeinate_if_matches,ct=S.is_caffeinate_running,Q=S.get_caffeinate_state,Re=S.list_processes;var $=class extends Error{constructor(t){super(t),this.name="RustError"}};function Oe(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function b(e){let t=null;for(let n=0;n<e.length;n++){let a=e[n];if(!a.startsWith("-")||!a.includes("t"))continue;if(a!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let i=e[++n];if(i===void 0||!/^\d+$/.test(i))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=Oe(Number(i))}return t}function Ne(e){let t=b(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,a=null;if(e){let i=/-w\s+(\d+)/.exec(e);i&&(n=parseInt(i[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(a=parseInt(o[1],10))}return{durationSeconds:t,pid:n,windowHandle:a}}async function te(e){let{durationSeconds:t,pid:n,windowHandle:a}=Ne(e),{preventDisplay:i,preventSystem:o}=(0,ee.getPreferenceValues)();return{sessionId:await X({preventDisplay:i,preventSystem:o,durationSeconds:t,pid:n,windowHandle:a}),prevention:{display:i,system:o,systemOnAC:!1}}}async function ne(e){return await Z(e)}async function ae(){let e=await Q();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}var p=require("@raycast/api"),E=require("node:child_process"),fe=require("node:crypto"),d=require("node:fs/promises"),g=require("node:path"),R=require("node:timers/promises");var ie=require("node:child_process"),oe=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Le=`ObjC.import("Foundation");
${oe}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Fe=`function activeAssertions(byPid) {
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
}`,je=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,Ue=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${oe}
${Fe}
${je}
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
}`,He=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function se({pid:e,createdAt:t}){let n=a=>console.error("Cannot watch for the screen saver:",a);try{let a=(0,ie.spawn)("/bin/sh",["-c",He,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Le,COFFEE_DECISION:Ue}});a.once("error",n),a.unref()}catch(a){n(a)}}var x="caffeinationSession",re="legacySessionCutoff",Je=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,_="/usr/bin/caffeinate",We=5e3,Ge=5e3,Ke=50,Be=500,Ye=40,ce=40,Ve=25;function O(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function N(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:a}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof a!="boolean"))return{display:t,system:n,systemOnAC:a}}function qe(e,t){let n=new Set(e.filter(a=>/^-[dimsu]+$/.test(a)).flatMap(a=>[...a.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function ue(e,t,n){return new Promise((a,i)=>{(0,E.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:We,maxBuffer:8*1024*1024},(o,s,r)=>{o&&!(n&&o.code===1&&!s.trim()&&!r.trim())?i(o):!o&&!s.trim()?i(new Error(r.trim()||"Cannot read the macOS process table")):a(s)})})}async function de(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await ue([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let a=[];for(let i of n.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(i);if(!o)throw new Error("Cannot read the macOS process table");a.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return a}async function ze(e){return(await ue(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function I(e){let t=await de(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function le(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function k(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function M(e){return e.code==="ENOENT"}async function L(e){await(0,d.mkdir)(p.environment.supportPath,{recursive:!0});let t=(0,g.join)(p.environment.supportPath,"caffeination.lock"),n=await I(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let a=(0,fe.randomUUID)(),i=(0,g.join)(p.environment.supportPath,`caffeination-${a}.lock`),o=`owner-${a}.json`,s=!1,r,c=0;await(0,d.mkdir)(i,{mode:448});try{await(0,d.writeFile)((0,g.join)(i,o),JSON.stringify(n),{mode:384});let f=Date.now()+Ge;for(;!s;){if(Date.now()>=f)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,d.rename)(i,t),s=!0}catch(w){if(!["EEXIST","ENOTEMPTY"].includes(w.code??""))throw w;try{let m=await(0,d.readdir)(t);if(m.length===0){await(0,d.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let T=(0,g.join)(t,m[0]),P=JSON.parse(await(0,d.readFile)(T,"utf8"));if(!P||!Number.isSafeInteger(P.pid)||P.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let K=`${m[0]}:${(await(0,d.stat)(T)).mtimeMs}`;if(c=K===r?c+1:0,r=K,c>=Ye||!k(P,await I(P.pid))){await(0,d.unlink)(T),await(0,d.rmdir)(t);continue}}catch(m){if(!M(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,R.setTimeout)(Ke)}}let u=(0,g.join)(t,o),v=setInterval(()=>{let w=new Date;(0,d.utimes)(u,w,w).catch(()=>{})},Be);try{return await e()}finally{clearInterval(v)}}finally{s?(await(0,d.unlink)((0,g.join)(t,o)).catch(f=>{if(!M(f))throw f}),await(0,d.rmdir)(t).catch(f=>{if(!M(f)&&f.code!=="ENOTEMPTY")throw f})):await(0,d.rm)(i,{recursive:!0,force:!0})}}async function pe(e){let t=await p.LocalStorage.getItem(x);if(!t)return;let n;try{let a=JSON.parse(t);a.version===1&&Number.isSafeInteger(a.pid)&&a.pid>0&&a.uid===process.getuid?.()&&a.executable===_&&typeof a.createdAt=="string"&&Number.isFinite(a.startedAt)&&(a.durationSeconds===null||Number.isSafeInteger(a.durationSeconds)&&a.durationSeconds>0)&&(n={...a,reason:O(a.reason),prevention:N(a.prevention)})}catch{}if(n){let a=n.pid,i=e?e.find(({pid:o})=>o===a):await I(a);k(n,i)||(n=void 0)}return n||await p.LocalStorage.removeItem(x),n}async function Xe(){let e=Number(await p.LocalStorage.getItem(re));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await p.LocalStorage.setItem(re,String(t)),t}async function Ze(e,t,{strict:n=!1}={}){let a=await Xe(),i=[];for(let o of e){if(o.executable!==_||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let s=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(s)||s>=a)continue;let r=await ze(o.pid).catch(u=>{if(n)throw u;return null});if(r===null)return;let c=Je.exec(r??"");if(!c)continue;let f=c[1]==="t"?s+Number(c[2])*1e3:null;i.push({...o,endsAt:f})}return i.length===1?i[0]:void 0}function F(e,t,n){return{sessionId:e?le(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function j(){let e=await de(),t=await pe(e),n=await Ze(e,t),a=e.filter(({executable:i,pid:o})=>(i===_||i==="caffeinate")&&o!==t?.pid).length;return F(t,a,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function U(e,t=F(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function H(e,t){return{stopped:e,state:e?await U(t):await t()}}async function me(e){let t=await pe();if(!t||e!==void 0&&(le(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(k(t,await I(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(a){if(a.code!=="ESRCH")throw a}for(let a=0;a<ce&&k(t,await I(t.pid));a++){if(a===ce-1)throw new Error("Coffee's caffeinate process did not stop");await(0,R.setTimeout)(Ve)}}return await p.LocalStorage.removeItem(x),n}function we(){return L(j)}function ye(e){return L(async()=>H(await me(e),j))}async function he(e,t,n){let a=b(e);return L(async()=>{await me();let i=Date.now(),o=(0,E.spawn)(_,e,{detached:!0,stdio:"ignore"});await new Promise((r,c)=>{o.once("error",c),o.once("spawn",r)});let s;try{let r=o.pid===void 0?void 0:await I(o.pid);if(!r||r.executable!==_||r.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");s={...r,version:1,startedAt:i,durationSeconds:a,reason:t,prevention:qe(e,a!==null)},await p.LocalStorage.setItem(x,JSON.stringify(s)),o.unref()}catch(r){throw o.kill("SIGTERM"),await p.LocalStorage.removeItem(x),r}return n?.allowScreenSaver&&se(s),U(j,F(s,null))})}var ge="caffeinationReason";async function Qe(e,t){await l.LocalStorage.setItem(ge,JSON.stringify({sessionId:e,...t}))}async function et(e){let t=await l.LocalStorage.getItem(ge);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?O(n.reason):void 0,prevention:"prevention"in n?N(n.prevention):void 0}}catch{return{}}}async function D(){if(process.platform!=="win32")return we();let e=await ae();return{...e,...e.isManaged?await et(e.sessionId):{}}}async function Ce(e,t,n,a){let i=n?.split(/\s+/).filter(Boolean)??[],o=b(i),s;if(process.platform==="win32"){let c=await te(n);await Qe(c.sessionId,{reason:a,prevention:c.prevention}),s=c}else{let{preventDisplay:c,allowScreenSaver:f}=(0,l.getPreferenceValues)(),{sessionId:u,prevention:v}=await he(tt(o!==null,i),a,{allowScreenSaver:c&&f});s={sessionId:u,prevention:v}}let r=be(e);return t&&await(0,l.showHUD)(t),await r,s}async function J(e,t){let n;if(process.platform==="win32"){let a=await D();if(a.sessionId!==t||a.reason?.kind!=="schedule")return{stopped:!1,state:a};let i=await ne(t);n=await H(i,D)}else n=await ye(t);return n.stopped&&await be(e),n}async function be(e){let t=[];e.menubar&&t.push(Se("index",{})),e.status&&t.push(Se("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function Se(e,t){try{await(0,l.launchCommand)({name:e,type:l.LaunchType.Background,context:t})}catch{}}function tt(e,t){let n=(0,l.getPreferenceValues)(),a=[];n.preventDisplay&&a.push("d"),n.preventDisk&&a.push("m"),n.preventSystem&&a.push("i"),n.preventSleepOnAC&&a.push("s");let i=[];return(e?n.preventDisplay:a.length===0)&&i.push("-u"),a.length>0&&i.push(`-${a.join("")}`),i.push(...t),i}function W(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function Ie(){let t=W(new Date().getDay()).toLowerCase(),n=await l.LocalStorage.getItem(t);return G(n)}function G(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}function ve(e,t){return e===void 0||t===void 0?e===t:e.day===t.day&&e.from===t.from&&e.to===t.to&&e.IsManuallyDecafed===t.IsManuallyDecafed&&e.IsRunning===t.IsRunning}var y=require("@raycast/api");var Ft=120*1e3;async function Pe(e){let t=G(await y.LocalStorage.getItem(e.day));return ve(t&&{...t,IsRunning:e.IsRunning},e)}async function nt(e){if(!e||Object.keys(e).length===0)return!1;let t=new Date,[n,a]=e.from.split(":").map(Number),[i,o]=e.to.split(":").map(Number),s=t.getHours(),r=t.getMinutes(),c=(s>n||s===n&&r>=a)&&(s<i||s===i&&r<o),f=await D();if(c===!1&&e.IsRunning===!0)return f.sessionId&&f.reason?.kind==="schedule"&&f.reason.day===e.day&&await J({menubar:!0,status:!1},f.sessionId),e.IsRunning=!1,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!1;if(c===!0&&(!e.IsRunning||!f.isManaged)){let u=new Date(t);u.setHours(i,o,0,0);let v=Math.ceil((u.getTime()-t.getTime())/1e3);if(!await Pe(e))return!1;let{sessionId:w}=await Ce({menubar:!0,status:!0},void 0,`-t ${v}`,{kind:"schedule",day:e.day,from:e.from,to:e.to});return await Pe(e)?(e.IsRunning=!0,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!0):(w&&await J({menubar:!0,status:!0},w),!1)}return c&&f.isManaged}async function $e(){let e=await Ie();return e===void 0||e.IsManuallyDecafed?!1:await nt(e)}async function at(e){let t=await B(e.schedule);if(!t)throw new Error("Invalid schedule format. Please specify days and time range (HH:MM).");let{days:n,from:a,to:i}=t,o=n.map(u=>({day:u,from:a,to:i,IsManuallyDecafed:!1,IsRunning:!1})),r=W(new Date().getDay()).toLowerCase(),c=await $e();for(let u of o)r===u.day&&(u.IsRunning=c),await xe.LocalStorage.setItem(u.day,JSON.stringify(u));return`Caffeination scheduled for ${n.map(u=>u.charAt(0).toUpperCase()+u.slice(1)).join(", ")} from ${a} to ${i}`}
