"use strict";var L=Object.defineProperty;var De=Object.getOwnPropertyDescriptor;var Re=Object.getOwnPropertyNames;var Me=Object.prototype.hasOwnProperty;var Oe=(e,t)=>{for(var n in t)L(e,n,{get:t[n],enumerable:!0})},Ne=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Re(t))!Me.call(e,i)&&i!==n&&L(e,i,{get:()=>t[i],enumerable:!(a=De(t,i))||a.enumerable});return e};var Le=e=>Ne(L({},"__esModule",{value:!0}),e);var mt={};Oe(mt,{confirmation:()=>dt,default:()=>Ae});module.exports=Le(mt);var h=require("@raycast/api");var y=require("@raycast/api");var d=require("@raycast/api");var oe=require("@raycast/api");var Z=require("@raycast/api"),Q=require("path"),ee=require("fs/promises"),te=require("child_process");async function S(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,Q.join)(Z.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,ee.chmod)(n,"755"),new Promise((a,i)=>{let s=(0,te.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),o=[],u=[];s.stdout?.on("data",r=>{o.push(r.toString())}),s.stderr?.on("data",r=>{u.push(r.toString())}),s.on("exit",r=>{if(r===0)try{let c=o.join("").trim();c.length!=0?a(JSON.parse(c)):a(null)}catch(c){let l=new _("Failed to deserialize result from JSON: "+c.message);l.stdout=o.join("").trim(),l.stderr=u.join("").trim(),i(l)}else{let c=new _(u.join("").trim()||o.join("").trim()||"Could not get any data");c.stdout=o.join("").trim(),c.stderr=u.join("").trim(),i(c)}}),s.on("error",r=>{i(r)});try{let r=JSON.stringify(t);s.stdin.write(r),s.stdin.end()}catch(r){i(new _("Failed to serialize input to JSON: "+r.message))}})}var g={start_caffeinate:async e=>await S("start_caffeinate",e),start_caffeinate_worker:async e=>await S("start_caffeinate_worker",e),stop_caffeinate:async()=>await S("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await S("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await S("is_caffeinate_running"),get_caffeinate_state:async()=>await S("get_caffeinate_state"),list_processes:async()=>await S("list_processes")},ne=g.start_caffeinate,yt=g.start_caffeinate_worker,ae=g.stop_caffeinate,ie=g.stop_caffeinate_if_matches,ht=g.is_caffeinate_running,se=g.get_caffeinate_state,Fe=g.list_processes;var _=class extends Error{constructor(t){super(t),this.name="RustError"}};function je(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function b(e){let t=null;for(let n=0;n<e.length;n++){let a=e[n];if(!a.startsWith("-")||!a.includes("t"))continue;if(a!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let i=e[++n];if(i===void 0||!/^\d+$/.test(i))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=je(Number(i))}return t}function Ue(e){let t=b(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,a=null;if(e){let i=/-w\s+(\d+)/.exec(e);i&&(n=parseInt(i[1],10));let s=/-wh\s+(\d+)/.exec(e);s&&(a=parseInt(s[1],10))}return{durationSeconds:t,pid:n,windowHandle:a}}async function re(e){let{durationSeconds:t,pid:n,windowHandle:a}=Ue(e),{preventDisplay:i,preventSystem:s}=(0,oe.getPreferenceValues)();return{sessionId:await ne({preventDisplay:i,preventSystem:s,durationSeconds:t,pid:n,windowHandle:a}),prevention:{display:i,system:s,systemOnAC:!1}}}async function ce(){return await ae()}async function ue(e){return await ie(e)}async function fe(){let e=await se();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}var p=require("@raycast/api"),D=require("node:child_process"),ye=require("node:crypto"),f=require("node:fs/promises"),C=require("node:path"),j=require("node:timers/promises");var de=require("node:child_process"),le=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Je=`ObjC.import("Foundation");
${le}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,He=`function activeAssertions(byPid) {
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
${le}
${He}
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
done`;function pe({pid:e,createdAt:t}){let n=a=>console.error("Cannot watch for the screen saver:",a);try{let a=(0,de.spawn)("/bin/sh",["-c",Ke,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Je,COFFEE_DECISION:Ge}});a.once("error",n),a.unref()}catch(a){n(a)}}var k="caffeinationSession",me="legacySessionCutoff",Be=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,x="/usr/bin/caffeinate",Ye=5e3,Ve=5e3,ze=50,qe=500,Xe=40,we=40,Ze=25;function U(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function J(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:a}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof a!="boolean"))return{display:t,system:n,systemOnAC:a}}function Qe(e,t){let n=new Set(e.filter(a=>/^-[dimsu]+$/.test(a)).flatMap(a=>[...a.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function he(e,t,n){return new Promise((a,i)=>{(0,D.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:Ye,maxBuffer:8*1024*1024},(s,o,u)=>{s&&!(n&&s.code===1&&!o.trim()&&!u.trim())?i(s):!s&&!o.trim()?i(new Error(u.trim()||"Cannot read the macOS process table")):a(o)})})}async function Se(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await he([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let a=[];for(let i of n.trim().split(`
`)){let s=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(i);if(!s)throw new Error("Cannot read the macOS process table");a.push({pid:Number(s[1]),uid:Number(s[2]),createdAt:s[3].replace(/\s+/g," "),executable:s[4]})}return a}async function et(e){return(await he(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function I(e){let t=await Se(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function ge(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function A(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function F(e){return e.code==="ENOENT"}async function R(e){await(0,f.mkdir)(p.environment.supportPath,{recursive:!0});let t=(0,C.join)(p.environment.supportPath,"caffeination.lock"),n=await I(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let a=(0,ye.randomUUID)(),i=(0,C.join)(p.environment.supportPath,`caffeination-${a}.lock`),s=`owner-${a}.json`,o=!1,u,r=0;await(0,f.mkdir)(i,{mode:448});try{await(0,f.writeFile)((0,C.join)(i,s),JSON.stringify(n),{mode:384});let c=Date.now()+Ve;for(;!o;){if(Date.now()>=c)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,f.rename)(i,t),o=!0}catch(w){if(!["EEXIST","ENOTEMPTY"].includes(w.code??""))throw w;try{let m=await(0,f.readdir)(t);if(m.length===0){await(0,f.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let N=(0,C.join)(t,m[0]),P=JSON.parse(await(0,f.readFile)(N,"utf8"));if(!P||!Number.isSafeInteger(P.pid)||P.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let X=`${m[0]}:${(await(0,f.stat)(N)).mtimeMs}`;if(r=X===u?r+1:0,u=X,r>=Xe||!A(P,await I(P.pid))){await(0,f.unlink)(N),await(0,f.rmdir)(t);continue}}catch(m){if(!F(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,j.setTimeout)(ze)}}let l=(0,C.join)(t,s),v=setInterval(()=>{let w=new Date;(0,f.utimes)(l,w,w).catch(()=>{})},qe);try{return await e()}finally{clearInterval(v)}}finally{o?(await(0,f.unlink)((0,C.join)(t,s)).catch(c=>{if(!F(c))throw c}),await(0,f.rmdir)(t).catch(c=>{if(!F(c)&&c.code!=="ENOTEMPTY")throw c})):await(0,f.rm)(i,{recursive:!0,force:!0})}}async function Ce(e){let t=await p.LocalStorage.getItem(k);if(!t)return;let n;try{let a=JSON.parse(t);a.version===1&&Number.isSafeInteger(a.pid)&&a.pid>0&&a.uid===process.getuid?.()&&a.executable===x&&typeof a.createdAt=="string"&&Number.isFinite(a.startedAt)&&(a.durationSeconds===null||Number.isSafeInteger(a.durationSeconds)&&a.durationSeconds>0)&&(n={...a,reason:U(a.reason),prevention:J(a.prevention)})}catch{}if(n){let a=n.pid,i=e?e.find(({pid:s})=>s===a):await I(a);A(n,i)||(n=void 0)}return n||await p.LocalStorage.removeItem(k),n}async function tt(){let e=Number(await p.LocalStorage.getItem(me));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await p.LocalStorage.setItem(me,String(t)),t}async function nt(e,t,{strict:n=!1}={}){let a=await tt(),i=[];for(let s of e){if(s.executable!==x||s.uid!==process.getuid?.()||s.pid===t?.pid)continue;let o=Date.parse(`${s.createdAt} UTC`);if(!Number.isFinite(o)||o>=a)continue;let u=await et(s.pid).catch(l=>{if(n)throw l;return null});if(u===null)return;let r=Be.exec(u??"");if(!r)continue;let c=r[1]==="t"?o+Number(r[2])*1e3:null;i.push({...s,endsAt:c})}return i.length===1?i[0]:void 0}function H(e,t,n){return{sessionId:e?ge(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function M(){let e=await Se(),t=await Ce(e),n=await nt(e,t),a=e.filter(({executable:i,pid:s})=>(i===x||i==="caffeinate")&&s!==t?.pid).length;return H(t,a,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function E(e,t=H(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function W(e,t){return{stopped:e,state:e?await E(t):await t()}}async function G(e){let t=await Ce();if(!t||e!==void 0&&(ge(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(A(t,await I(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(a){if(a.code!=="ESRCH")throw a}for(let a=0;a<we&&A(t,await I(t.pid));a++){if(a===we-1)throw new Error("Coffee's caffeinate process did not stop");await(0,j.setTimeout)(Ze)}}return await p.LocalStorage.removeItem(k),n}function be(){return R(M)}function Ie(){return R(async()=>(await G(),E(M)))}function $e(e){return R(async()=>W(await G(e),M))}async function ve(e,t,n){let a=b(e);return R(async()=>{await G();let i=Date.now(),s=(0,D.spawn)(x,e,{detached:!0,stdio:"ignore"});await new Promise((u,r)=>{s.once("error",r),s.once("spawn",u)});let o;try{let u=s.pid===void 0?void 0:await I(s.pid);if(!u||u.executable!==x||u.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");o={...u,version:1,startedAt:i,durationSeconds:a,reason:t,prevention:Qe(e,a!==null)},await p.LocalStorage.setItem(k,JSON.stringify(o)),s.unref()}catch(u){throw s.kill("SIGTERM"),await p.LocalStorage.removeItem(k),u}return n?.allowScreenSaver&&pe(o),E(M,H(o,null))})}var K="caffeinationReason";async function at(e,t){await d.LocalStorage.setItem(K,JSON.stringify({sessionId:e,...t}))}async function it(e){let t=await d.LocalStorage.getItem(K);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?U(n.reason):void 0,prevention:"prevention"in n?J(n.prevention):void 0}}catch{return{}}}async function T(){if(process.platform!=="win32")return be();let e=await fe();return{...e,...e.isManaged?await it(e.sessionId):{}}}function st(e,t=!1){let n=t?"Coffee caffeination stopped (schedule paused)":"Coffee caffeination stopped";return e.externalCount?`${n}; external caffeination remains active`:n}async function _e(e,t,n,a){let i=n?.split(/\s+/).filter(Boolean)??[],s=b(i),o;if(process.platform==="win32"){let r=await re(n);await at(r.sessionId,{reason:a,prevention:r.prevention}),o=r}else{let{preventDisplay:r,allowScreenSaver:c}=(0,d.getPreferenceValues)(),{sessionId:l,prevention:v}=await ve(ct(s!==null,i),a,{allowScreenSaver:r&&c});o={sessionId:l,prevention:v}}let u=V(e);return t&&await(0,d.showHUD)(t),await u,o}async function B(e,t=!1,n){let a=n?.pauseRunningSchedule?await ot():void 0,i;try{process.platform==="win32"?await ce():i=await Ie()}catch(o){throw a&&await rt(a),o}i??=await E(T),process.platform!=="win32"&&await d.LocalStorage.removeItem(K);let s=V(e);return t&&await(0,d.showHUD)(st(i,!!a)),await s,i}async function ot(){let e=await z();if(!(!e||!$(e)||!e.IsRunning))return await ut("decaffeinate",e),e}async function rt(e){e.IsManuallyDecafed=!1,e.IsRunning=!0,await d.LocalStorage.setItem(e.day,JSON.stringify(e))}async function Y(e,t){let n;if(process.platform==="win32"){let a=await T();if(a.sessionId!==t||a.reason?.kind!=="schedule")return{stopped:!1,state:a};let i=await ue(t);n=await W(i,T)}else n=await $e(t);return n.stopped&&await V(e),n}async function V(e){let t=[];e.menubar&&t.push(Pe("index",{})),e.status&&t.push(Pe("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function Pe(e,t){try{await(0,d.launchCommand)({name:e,type:d.LaunchType.Background,context:t})}catch{}}function ct(e,t){let n=(0,d.getPreferenceValues)(),a=[];n.preventDisplay&&a.push("d"),n.preventDisk&&a.push("m"),n.preventSystem&&a.push("i"),n.preventSleepOnAC&&a.push("s");let i=[];return(e?n.preventDisplay:a.length===0)&&i.push("-u"),a.length>0&&i.push(`-${a.join("")}`),i.push(...t),i}function ke(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function z(){let t=ke(new Date().getDay()).toLowerCase(),n=await d.LocalStorage.getItem(t);return q(n)}function q(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}function xe(e,t){return e===void 0||t===void 0?e===t:e.day===t.day&&e.from===t.from&&e.to===t.to&&e.IsManuallyDecafed===t.IsManuallyDecafed&&e.IsRunning===t.IsRunning}async function ut(e,t){switch(e){case"caffeinate":{t.IsManuallyDecafed=!1,t.IsRunning=!1,await d.LocalStorage.setItem(t.day,JSON.stringify(t));break}case"decaffeinate":{t.IsManuallyDecafed=!0,t.IsRunning=!1,await d.LocalStorage.setItem(t.day,JSON.stringify(t));break}default:break}}function $(e){let n=ke(new Date().getDay()).toLowerCase();return e.day===n}var Kt=120*1e3;async function Ee(e){let t=q(await y.LocalStorage.getItem(e.day));return xe(t&&{...t,IsRunning:e.IsRunning},e)}async function ft(e){if(!e||Object.keys(e).length===0)return!1;let t=new Date,[n,a]=e.from.split(":").map(Number),[i,s]=e.to.split(":").map(Number),o=t.getHours(),u=t.getMinutes(),r=(o>n||o===n&&u>=a)&&(o<i||o===i&&u<s),c=await T();if(r===!1&&e.IsRunning===!0)return c.sessionId&&c.reason?.kind==="schedule"&&c.reason.day===e.day&&await Y({menubar:!0,status:!1},c.sessionId),e.IsRunning=!1,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!1;if(r===!0&&(!e.IsRunning||!c.isManaged)){let l=new Date(t);l.setHours(i,s,0,0);let v=Math.ceil((l.getTime()-t.getTime())/1e3);if(!await Ee(e))return!1;let{sessionId:w}=await _e({menubar:!0,status:!0},void 0,`-t ${v}`,{kind:"schedule",day:e.day,from:e.from,to:e.to});return await Ee(e)?(e.IsRunning=!0,await y.LocalStorage.setItem(e.day,JSON.stringify(e)),!0):(w&&await Y({menubar:!0,status:!0},w),!1)}return r&&c.isManaged}async function Te(){let e=await z();return e===void 0||e.IsManuallyDecafed?!1:await ft(e)}var dt=async e=>({message:`${O(e.action)} the caffeination schedule for ${O(e.day)}?`,style:e.action==="delete"?h.Action.Style.Destructive:h.Action.Style.Regular});async function Ae(e){let t=pt(e.day),n=await h.LocalStorage.getItem(t);if(!n)throw new Error(`No caffeination schedule exists for ${O(t)}`);let a=JSON.parse(n);if(e.action==="delete")return $(a)&&a.IsRunning&&await B({menubar:!0,status:!0}),await h.LocalStorage.removeItem(t),{action:e.action,day:t,success:!0};let i=a.IsRunning;return a.IsManuallyDecafed=e.action==="pause",a.IsRunning=!1,e.action==="pause"&&i&&$(a)&&await B({menubar:!0,status:!0}),await h.LocalStorage.setItem(t,JSON.stringify(a)),e.action==="resume"&&$(a)&&await Te(),{action:e.action,day:t,paused:a.IsManuallyDecafed,running:e.action==="resume"&&$(a)?(await lt(t)).IsRunning:!1,success:!0}}async function lt(e){let t=await h.LocalStorage.getItem(e);if(!t)throw new Error(`No caffeination schedule exists for ${O(e)}`);return JSON.parse(t)}function pt(e){let t=e.trim().toLowerCase();if(!["sunday","monday","tuesday","wednesday","thursday","friday","saturday"].includes(t))throw new Error(`Invalid day "${e}". Use a weekday name such as Monday.`);return t}function O(e){return e.charAt(0).toUpperCase()+e.slice(1)}0&&(module.exports={confirmation});
