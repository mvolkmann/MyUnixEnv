"use strict";var Y=Object.defineProperty;var Ze=Object.getOwnPropertyDescriptor;var Qe=Object.getOwnPropertyNames;var et=Object.prototype.hasOwnProperty;var tt=(e,t)=>{for(var n in t)Y(e,n,{get:t[n],enumerable:!0})},nt=(e,t,n,a)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of Qe(t))!et.call(e,i)&&i!==n&&Y(e,i,{get:()=>t[i],enumerable:!(a=Ze(t,i))||a.enumerable});return e};var at=e=>nt(Y({},"__esModule",{value:!0}),e);var Mt={};tt(Mt,{default:()=>Ve});module.exports=at(Mt);var B=require("react"),s=require("@raycast/api");var re=require("@raycast/api"),T=require("react");var h=require("@raycast/api");var Se=require("@raycast/api");var ue=require("@raycast/api"),de=require("path"),le=require("fs/promises"),fe=require("child_process");async function A(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,de.join)(ue.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,le.chmod)(n,"755"),new Promise((a,i)=>{let o=(0,fe.spawn)(n,[e],{stdio:["pipe","pipe","pipe"]}),r=[],l=[];o.stdout?.on("data",u=>{r.push(u.toString())}),o.stderr?.on("data",u=>{l.push(u.toString())}),o.on("exit",u=>{if(u===0)try{let d=r.join("").trim();d.length!=0?a(JSON.parse(d)):a(null)}catch(d){let c=new M("Failed to deserialize result from JSON: "+d.message);c.stdout=r.join("").trim(),c.stderr=l.join("").trim(),i(c)}else{let d=new M(l.join("").trim()||r.join("").trim()||"Could not get any data");d.stdout=r.join("").trim(),d.stderr=l.join("").trim(),i(d)}}),o.on("error",u=>{i(u)});try{let u=JSON.stringify(t);o.stdin.write(u),o.stdin.end()}catch(u){i(new M("Failed to serialize input to JSON: "+u.message))}})}var $={start_caffeinate:async e=>await A("start_caffeinate",e),start_caffeinate_worker:async e=>await A("start_caffeinate_worker",e),stop_caffeinate:async()=>await A("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await A("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await A("is_caffeinate_running"),get_caffeinate_state:async()=>await A("get_caffeinate_state"),list_processes:async()=>await A("list_processes")},pe=$.start_caffeinate,Nt=$.start_caffeinate_worker,me=$.stop_caffeinate,ye=$.stop_caffeinate_if_matches,Lt=$.is_caffeinate_running,he=$.get_caffeinate_state,it=$.list_processes;var M=class extends Error{constructor(t){super(t),this.name="RustError"}};function ot(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function x(e){let t=null;for(let n=0;n<e.length;n++){let a=e[n];if(!a.startsWith("-")||!a.includes("t"))continue;if(a!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let i=e[++n];if(i===void 0||!/^\d+$/.test(i))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=ot(Number(i))}return t}function st(e){let t=x(e?.trim().split(/\s+/).filter(Boolean)??[]),n=null,a=null;if(e){let i=/-w\s+(\d+)/.exec(e);i&&(n=parseInt(i[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(a=parseInt(o[1],10))}return{durationSeconds:t,pid:n,windowHandle:a}}async function we(e){let{durationSeconds:t,pid:n,windowHandle:a}=st(e),{preventDisplay:i,preventSystem:o}=(0,Se.getPreferenceValues)();return{sessionId:await pe({preventDisplay:i,preventSystem:o,durationSeconds:t,pid:n,windowHandle:a}),prevention:{display:i,system:o,systemOnAC:!1}}}async function ge(){return await me()}async function Ce(e){return await ye(e)}async function be(){let e=await he();return{isRunning:e.running,isManaged:e.running,sessionId:e.running?e.sessionId??null:null,externalCount:null,totalSeconds:e.durationSeconds??null,startTime:e.startTime==null?null:e.startTime*1e3}}var w=require("@raycast/api"),U=require("node:child_process"),Ee=require("node:crypto"),p=require("node:fs/promises"),E=require("node:path"),z=require("node:timers/promises");var Ie=require("node:child_process"),Pe=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,rt=`ObjC.import("Foundation");
${Pe}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,ct=`function activeAssertions(byPid) {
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
}`,ut=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,dt=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${Pe}
${ct}
${ut}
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
}`,lt=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function ve({pid:e,createdAt:t}){let n=a=>console.error("Cannot watch for the screen saver:",a);try{let a=(0,Ie.spawn)("/bin/sh",["-c",lt,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:rt,COFFEE_DECISION:dt}});a.once("error",n),a.unref()}catch(a){n(a)}}var O="caffeinationSession",Ae="legacySessionCutoff",ft=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,N="/usr/bin/caffeinate",pt=5e3,mt=5e3,yt=50,ht=500,St=40,$e=40,wt=25;function X(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function Z(e){if(!e||typeof e!="object")return;let{display:t,system:n,systemOnAC:a}=e;if(!(typeof t!="boolean"||typeof n!="boolean"||typeof a!="boolean"))return{display:t,system:n,systemOnAC:a}}function gt(e,t){let n=new Set(e.filter(a=>/^-[dimsu]+$/.test(a)).flatMap(a=>[...a.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||t&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function _e(e,t,n){return new Promise((a,i)=>{(0,U.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:pt,maxBuffer:8*1024*1024},(o,r,l)=>{o&&!(n&&o.code===1&&!r.trim()&&!l.trim())?i(o):!o&&!r.trim()?i(new Error(l.trim()||"Cannot read the macOS process table")):a(r)})})}async function ke(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],n=await _e([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!n.trim())return[];let a=[];for(let i of n.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(i);if(!o)throw new Error("Cannot read the macOS process table");a.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return a}async function Ct(e){return(await _e(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function D(e){let t=await ke(e);if(t.some(n=>n.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function xe(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function j(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function q(e){return e.code==="ENOENT"}async function H(e){await(0,p.mkdir)(w.environment.supportPath,{recursive:!0});let t=(0,E.join)(w.environment.supportPath,"caffeination.lock"),n=await D(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let a=(0,Ee.randomUUID)(),i=(0,E.join)(w.environment.supportPath,`caffeination-${a}.lock`),o=`owner-${a}.json`,r=!1,l,u=0;await(0,p.mkdir)(i,{mode:448});try{await(0,p.writeFile)((0,E.join)(i,o),JSON.stringify(n),{mode:384});let d=Date.now()+mt;for(;!r;){if(Date.now()>=d)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,p.rename)(i,t),r=!0}catch(f){if(!["EEXIST","ENOTEMPTY"].includes(f.code??""))throw f;try{let m=await(0,p.readdir)(t);if(m.length===0){await(0,p.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let v=(0,E.join)(t,m[0]),I=JSON.parse(await(0,p.readFile)(v,"utf8"));if(!I||!Number.isSafeInteger(I.pid)||I.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let V=`${m[0]}:${(await(0,p.stat)(v)).mtimeMs}`;if(u=V===l?u+1:0,l=V,u>=St||!j(I,await D(I.pid))){await(0,p.unlink)(v),await(0,p.rmdir)(t);continue}}catch(m){if(!q(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,z.setTimeout)(yt)}}let c=(0,E.join)(t,o),y=setInterval(()=>{let f=new Date;(0,p.utimes)(c,f,f).catch(()=>{})},ht);try{return await e()}finally{clearInterval(y)}}finally{r?(await(0,p.unlink)((0,E.join)(t,o)).catch(d=>{if(!q(d))throw d}),await(0,p.rmdir)(t).catch(d=>{if(!q(d)&&d.code!=="ENOTEMPTY")throw d})):await(0,p.rm)(i,{recursive:!0,force:!0})}}async function De(e){let t=await w.LocalStorage.getItem(O);if(!t)return;let n;try{let a=JSON.parse(t);a.version===1&&Number.isSafeInteger(a.pid)&&a.pid>0&&a.uid===process.getuid?.()&&a.executable===N&&typeof a.createdAt=="string"&&Number.isFinite(a.startedAt)&&(a.durationSeconds===null||Number.isSafeInteger(a.durationSeconds)&&a.durationSeconds>0)&&(n={...a,reason:X(a.reason),prevention:Z(a.prevention)})}catch{}if(n){let a=n.pid,i=e?e.find(({pid:o})=>o===a):await D(a);j(n,i)||(n=void 0)}return n||await w.LocalStorage.removeItem(O),n}async function bt(){let e=Number(await w.LocalStorage.getItem(Ae));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await w.LocalStorage.setItem(Ae,String(t)),t}async function It(e,t,{strict:n=!1}={}){let a=await bt(),i=[];for(let o of e){if(o.executable!==N||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let r=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(r)||r>=a)continue;let l=await Ct(o.pid).catch(c=>{if(n)throw c;return null});if(l===null)return;let u=ft.exec(l??"");if(!u)continue;let d=u[1]==="t"?r+Number(u[2])*1e3:null;i.push({...o,endsAt:d})}return i.length===1?i[0]:void 0}function Q(e,t,n){return{sessionId:e?xe(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...n&&{legacySession:n}}}async function J(){let e=await ke(),t=await De(e),n=await It(e,t),a=e.filter(({executable:i,pid:o})=>(i===N||i==="caffeinate")&&o!==t?.pid).length;return Q(t,a,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function L(e,t=Q(void 0,null)){try{return await e()}catch(n){return console.error("Cannot read Coffee's state:",n),t}}async function ee(e,t){return{stopped:e,state:e?await L(t):await t()}}async function te(e){let t=await De();if(!t||e!==void 0&&(xe(t)!==e||t.reason?.kind!=="schedule"))return!1;let n=!1;if(j(t,await D(t.pid))){try{process.kill(t.pid,"SIGTERM"),n=!0}catch(a){if(a.code!=="ESRCH")throw a}for(let a=0;a<$e&&j(t,await D(t.pid));a++){if(a===$e-1)throw new Error("Coffee's caffeinate process did not stop");await(0,z.setTimeout)(wt)}}return await w.LocalStorage.removeItem(O),n}function Te(){return H(J)}function Re(){return H(async()=>(await te(),L(J)))}function Me(e){return H(async()=>ee(await te(e),J))}async function Oe(e,t,n){let a=x(e);return H(async()=>{await te();let i=Date.now(),o=(0,U.spawn)(N,e,{detached:!0,stdio:"ignore"});await new Promise((l,u)=>{o.once("error",u),o.once("spawn",l)});let r;try{let l=o.pid===void 0?void 0:await D(o.pid);if(!l||l.executable!==N||l.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");r={...l,version:1,startedAt:i,durationSeconds:a,reason:t,prevention:gt(e,a!==null)},await w.LocalStorage.setItem(O,JSON.stringify(r)),o.unref()}catch(l){throw o.kill("SIGTERM"),await w.LocalStorage.removeItem(O),l}return n?.allowScreenSaver&&ve(r),L(J,Q(r,null))})}var ne="caffeinationReason";async function Pt(e,t){await h.LocalStorage.setItem(ne,JSON.stringify({sessionId:e,...t}))}async function vt(e){let t=await h.LocalStorage.getItem(ne);if(!t||!e)return{};try{let n=JSON.parse(t);return!n||typeof n!="object"||!("sessionId"in n)||n.sessionId!==e?{}:{reason:"reason"in n?X(n.reason):void 0,prevention:"prevention"in n?Z(n.prevention):void 0}}catch{return{}}}async function F(){if(process.platform!=="win32")return Te();let e=await be();return{...e,...e.isManaged?await vt(e.sessionId):{}}}function At(e,t=!1){let n=t?"Coffee caffeination stopped (schedule paused)":"Coffee caffeination stopped";return e.externalCount?`${n}; external caffeination remains active`:n}async function Le(e,t,n,a){let i=n?.split(/\s+/).filter(Boolean)??[],o=x(i),r;if(process.platform==="win32"){let u=await we(n);await Pt(u.sessionId,{reason:a,prevention:u.prevention}),r=u}else{let{preventDisplay:u,allowScreenSaver:d}=(0,h.getPreferenceValues)(),{sessionId:c,prevention:y}=await Oe(_t(o!==null,i),a,{allowScreenSaver:u&&d});r={sessionId:c,prevention:y}}let l=oe(e);return t&&await(0,h.showHUD)(t),await l,r}async function ae(e,t=!1,n){let a=n?.pauseRunningSchedule?await $t():void 0,i;try{process.platform==="win32"?await ge():i=await Re()}catch(r){throw a&&await Et(a),r}i??=await L(F),process.platform!=="win32"&&await h.LocalStorage.removeItem(ne);let o=oe(e);return t&&await(0,h.showHUD)(At(i,!!a)),await o,i}async function $t(){let e=await se();if(!(!e||!G(e)||!e.IsRunning))return await K("decaffeinate",e),e}async function Et(e){e.IsManuallyDecafed=!1,e.IsRunning=!0,await h.LocalStorage.setItem(e.day,JSON.stringify(e))}async function ie(e,t){let n;if(process.platform==="win32"){let a=await F();if(a.sessionId!==t||a.reason?.kind!=="schedule")return{stopped:!1,state:a};let i=await Ce(t);n=await ee(i,F)}else n=await Me(t);return n.stopped&&await oe(e),n}async function oe(e){let t=[];e.menubar&&t.push(Ne("index",{})),e.status&&t.push(Ne("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function Ne(e,t){try{await(0,h.launchCommand)({name:e,type:h.LaunchType.Background,context:t})}catch{}}function _t(e,t){let n=(0,h.getPreferenceValues)(),a=[];n.preventDisplay&&a.push("d"),n.preventDisk&&a.push("m"),n.preventSystem&&a.push("i"),n.preventSleepOnAC&&a.push("s");let i=[];return(e?n.preventDisplay:a.length===0)&&i.push("-u"),a.length>0&&i.push(`-${a.join("")}`),i.push(...t),i}function _(e){return["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][e]}async function se(){let t=_(new Date().getDay()).toLowerCase(),n=await h.LocalStorage.getItem(t);return P(n)}function P(e){if(typeof e=="string")try{let t=JSON.parse(e);if(!t||typeof t!="object"||Array.isArray(t))return;let n=t;if(typeof n.day=="string"&&typeof n.from=="string"&&typeof n.to=="string"&&typeof n.IsManuallyDecafed=="boolean"&&typeof n.IsRunning=="boolean")return{day:n.day,from:n.from,to:n.to,IsManuallyDecafed:n.IsManuallyDecafed,IsRunning:n.IsRunning}}catch{}}function W(e,t){return e===void 0||t===void 0?e===t:e.day===t.day&&e.from===t.from&&e.to===t.to&&e.IsManuallyDecafed===t.IsManuallyDecafed&&e.IsRunning===t.IsRunning}async function K(e,t){switch(e){case"caffeinate":{t.IsManuallyDecafed=!1,t.IsRunning=!1,await h.LocalStorage.setItem(t.day,JSON.stringify(t));break}case"decaffeinate":{t.IsManuallyDecafed=!0,t.IsRunning=!1,await h.LocalStorage.setItem(t.day,JSON.stringify(t));break}default:break}}function G(e){let n=_(new Date().getDay()).toLowerCase();return e.day===n}function Fe(e){let n=_(new Date().getDay()).toLowerCase();return e.day!==n}var kt=15e3,je={sunday:0,monday:1,tuesday:2,wednesday:3,thursday:4,friday:5,saturday:6};function He(e,t){let n=(0,T.useRef)(e),a=(0,T.useRef)(t);(0,T.useEffect)(()=>{n.current=e,a.current=t}),(0,T.useEffect)(()=>{let i=!0;async function o(){a.current(!0);try{let u=await re.LocalStorage.allItems();if(!i)return;let d=Object.values(u).map(P).filter(c=>c!==void 0).sort(Ue);n.current(d)}finally{i&&a.current(!1)}}async function r(){let u=_(new Date().getDay()).toLowerCase();try{let d=await re.LocalStorage.getItem(u);if(!i)return;let c=d===void 0?void 0:P(d);n.current(y=>{let f=y.find(m=>m.day===u);return W(f,c)?y:[...y.filter(m=>m.day!==u),...c?[c]:[]].sort(Ue)})}catch(d){console.error("Failed to refresh today's caffeination schedule:",d)}}o();let l=setInterval(()=>{r()},kt);return()=>{i=!1,clearInterval(l)}},[])}function Ue(e,t){return(je[e.day]??-1)-(je[t.day]??-1)}var S=require("@raycast/api"),k=require("react/jsx-runtime");function Je({schedule:e,onSetScheduleAction:t,onDeleteScheduleAction:n,onPauseScheduleAction:a,onResumeScheduleAction:i}){return(0,k.jsxs)(S.ActionPanel,{children:[(0,k.jsx)(S.Action,{title:"Set Caffeination Schedule",icon:S.Icon.Calendar,onAction:t}),e.IsManuallyDecafed?(0,k.jsx)(S.Action,{title:"Resume Caffeination Schedule",icon:S.Icon.Play,onAction:()=>i(e)}):(0,k.jsx)(S.Action,{title:"Pause Caffeination Schedule",icon:S.Icon.Pause,onAction:()=>a(e)}),(0,k.jsx)(S.Action,{title:"Delete Caffeination Schedule",style:S.Action.Style.Destructive,icon:S.Icon.Trash,shortcut:S.Keyboard.Shortcut.Common.Remove,onAction:()=>n(e)})]})}var R=require("@raycast/api");async function We(e){let t=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],n=e.toLowerCase(),a=/(\d{2}:\d{2})/g,i=n.match(a);if(!i||i.length<2)return await(0,R.showToast)({style:R.Toast.Style.Failure,title:"Enter both a start and end time",message:"Example: Monday from 09:00 to 17:00"}),null;let[o,r]=i,l=t.filter(d=>n.includes(d));return n.includes("except")?l.length===0?(await(0,R.showToast)({style:R.Toast.Style.Failure,title:"Enter the days to exclude",message:"Example: Every day except Saturday and Sunday from 09:00 to 17:00"}),null):{days:t.filter(c=>!l.includes(c)),from:o,to:r}:{days:l.length>0?l:t,from:o,to:r}}var g=require("@raycast/api");var xt="scheduleMonitorLastRun",Dt=120*1e3;async function Ge(e=!1){try{return await(0,g.launchCommand)({name:"status",type:g.LaunchType.UserInitiated,context:{returnToSchedule:e}}),!0}catch(t){return console.error("Failed to launch the caffeination schedule monitor:",t),!1}}async function Be(){let e=await g.LocalStorage.getItem(xt);return typeof e=="number"&&Date.now()-e<=Dt}async function Ke(e){let t=P(await g.LocalStorage.getItem(e.day));return W(t&&{...t,IsRunning:e.IsRunning},e)}async function Tt(e){if(!e||Object.keys(e).length===0)return!1;let t=new Date,[n,a]=e.from.split(":").map(Number),[i,o]=e.to.split(":").map(Number),r=t.getHours(),l=t.getMinutes(),u=(r>n||r===n&&l>=a)&&(r<i||r===i&&l<o),d=await F();if(u===!1&&e.IsRunning===!0)return d.sessionId&&d.reason?.kind==="schedule"&&d.reason.day===e.day&&await ie({menubar:!0,status:!1},d.sessionId),e.IsRunning=!1,await g.LocalStorage.setItem(e.day,JSON.stringify(e)),!1;if(u===!0&&(!e.IsRunning||!d.isManaged)){let c=new Date(t);c.setHours(i,o,0,0);let y=Math.ceil((c.getTime()-t.getTime())/1e3);if(!await Ke(e))return!1;let{sessionId:f}=await Le({menubar:!0,status:!0},void 0,`-t ${y}`,{kind:"schedule",day:e.day,from:e.from,to:e.to});return await Ke(e)?(e.IsRunning=!0,await g.LocalStorage.setItem(e.day,JSON.stringify(e)),!0):(f&&await ie({menubar:!0,status:!0},f),!1)}return u&&d.isManaged}async function ce(){let e=await se();return e===void 0||e.IsManuallyDecafed?!1:await Tt(e)}var C=require("react/jsx-runtime");async function Rt(){return await Be()?!1:await(0,s.confirmAlert)({title:"Enable Automatic Scheduling?",message:"Coffee needs Background Refresh to start schedules at their configured times. This is a one-time setup.",icon:s.Icon.Clock,primaryAction:{title:"Enable and Continue"},dismissAction:{title:"Cancel",style:s.Alert.ActionStyle.Cancel}})?!0:null}function Ve(){let[e,t]=(0,B.useState)(""),[n,a]=(0,B.useState)(!0),[i,o]=(0,B.useState)([]);He(o,a);let r=async()=>{try{let c=await We(e);if(!c)return;let y=await Rt();if(y===null)return;let{days:f,from:m,to:v}=c,I=f.map(b=>({day:b,from:m,to:v,IsManuallyDecafed:!1,IsRunning:!1}));for(let b of I)await s.LocalStorage.setItem(b.day,JSON.stringify(b));let Ye=_(new Date().getDay()).toLowerCase(),qe=await ce(),ze=I.map(b=>Ye===b.day?{...b,IsRunning:qe}:b);o(b=>[...b.filter(Xe=>!f.includes(Xe.day)),...ze]),await(0,s.showToast)(s.Toast.Style.Success,"Caffeination schedule set successfully."),t(""),y&&!await Ge(!0)&&await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Schedule saved, but automatic scheduling is not enabled",message:"Enable Caffeinate Status in Raycast Settings, then run it once."})}catch(c){console.error("Failed to set schedule:",c),await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Couldn\u2019t save the schedule",message:"Please try again."})}},l=async c=>{if(await(0,s.confirmAlert)({title:"Delete schedule",message:"Are you sure you wish to delete this schedule?",primaryAction:{title:"Yes",style:s.Alert.ActionStyle.Destructive},dismissAction:{title:"No",style:s.Alert.ActionStyle.Cancel},icon:{source:s.Icon.Trash,tintColor:s.Color.Red}}))try{P(await s.LocalStorage.getItem(c.day))?.IsRunning===!0&&await ae({menubar:!0,status:!0}),await s.LocalStorage.removeItem(c.day),await(0,s.showToast)(s.Toast.Style.Success,"Schedule deleted.");let m=i.filter(v=>v.day!==c.day);o(m)}catch(f){console.error("Failed to delete schedule:",f),await(0,s.showToast)({style:s.Toast.Style.Failure,title:"Couldn\u2019t delete the schedule",message:"Please try again."})}},u=async c=>{await K("decaffeinate",c),await(0,s.showToast)(s.Toast.Style.Success,`Schedule for ${c.day.charAt(0).toUpperCase()+c.day.slice(1).toLowerCase()} is now paused`),G(c)&&await ae({menubar:!0,status:!0}),o(y=>y.map(f=>f.day===c.day?{...f,IsRunning:!1,IsManuallyDecafed:!0}:f))},d=async c=>{await K("caffeinate",c),await(0,s.showToast)(s.Toast.Style.Success,`Schedule for ${c.day.charAt(0).toUpperCase()+c.day.slice(1).toLowerCase()} is now resumed`);let y=await ce();o(f=>f.map(m=>m.day===c.day?{...m,IsRunning:y,IsManuallyDecafed:!1}:m))};return(0,C.jsx)(s.List,{searchText:e,isLoading:n,searchBarPlaceholder:"Schedule for Monday and Tuesday from 12:00 to 14:00",onSearchTextChange:t,filtering:!1,actions:(0,C.jsx)(s.ActionPanel,{children:(0,C.jsx)(s.Action,{autoFocus:!0,title:"Set Caffeination Schedule",icon:s.Icon.Calendar,onAction:r})}),children:i.length===0?(0,C.jsx)(s.List.EmptyView,{title:"No caffeination schedules yet",description:"To schedule, enter the days to be scheduled and time range, then hit enter!",icon:s.Icon.Calendar}):(0,C.jsx)(C.Fragment,{children:["Today's Schedule","Caffeination Schedule"].map((c,y)=>(0,C.jsx)(s.List.Section,{title:c,children:i.filter(y===0?G:Fe).map((f,m)=>(0,C.jsx)(s.List.Item,{title:f.day.charAt(0).toUpperCase()+f.day.slice(1),accessories:[{text:y===0?f.IsRunning?"Running":f.IsManuallyDecafed?"Paused":"Scheduled":f.IsManuallyDecafed?"Scheduled Paused":"Scheduled",icon:y===0?f.IsRunning?s.Icon.Play:f.IsManuallyDecafed?s.Icon.Pause:s.Icon.Calendar:s.Icon.Calendar}],subtitle:`Set from ${f.from} to ${f.to}`,icon:s.Icon.Calendar,actions:(0,C.jsx)(Je,{schedule:f,onSetScheduleAction:r,onDeleteScheduleAction:l,onPauseScheduleAction:()=>u(f),onResumeScheduleAction:()=>d(f)})},m))},y))})})}
