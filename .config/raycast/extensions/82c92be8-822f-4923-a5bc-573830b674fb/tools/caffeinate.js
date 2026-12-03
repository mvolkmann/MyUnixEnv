"use strict";var x=Object.defineProperty;var ae=Object.getOwnPropertyDescriptor;var oe=Object.getOwnPropertyNames;var re=Object.prototype.hasOwnProperty;var se=(e,t)=>{for(var i in t)x(e,i,{get:t[i],enumerable:!0})},ce=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of oe(t))!re.call(e,a)&&a!==i&&x(e,a,{get:()=>t[a],enumerable:!(n=ae(t,a))||n.enumerable});return e};var fe=e=>ce(x({},"__esModule",{value:!0}),e);var Ge={};se(Ge,{default:()=>Je});module.exports=fe(Ge);var d=require("@raycast/api");var F=require("@raycast/api");var R=require("@raycast/api"),N=require("path"),M=require("fs/promises"),L=require("child_process");async function w(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let i=(0,N.join)(R.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,M.chmod)(i,"755"),new Promise((n,a)=>{let o=(0,L.spawn)(i,[e],{stdio:["pipe","pipe","pipe"]}),r=[],c=[];o.stdout?.on("data",s=>{r.push(s.toString())}),o.stderr?.on("data",s=>{c.push(s.toString())}),o.on("exit",s=>{if(s===0)try{let u=r.join("").trim();u.length!=0?n(JSON.parse(u)):n(null)}catch(u){let p=new v("Failed to deserialize result from JSON: "+u.message);p.stdout=r.join("").trim(),p.stderr=c.join("").trim(),a(p)}else{let u=new v(c.join("").trim()||r.join("").trim()||"Could not get any data");u.stdout=r.join("").trim(),u.stderr=c.join("").trim(),a(u)}}),o.on("error",s=>{a(s)});try{let s=JSON.stringify(t);o.stdin.write(s),o.stdin.end()}catch(s){a(new v("Failed to serialize input to JSON: "+s.message))}})}var y={start_caffeinate:async e=>await w("start_caffeinate",e),start_caffeinate_worker:async e=>await w("start_caffeinate_worker",e),stop_caffeinate:async()=>await w("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await w("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await w("is_caffeinate_running"),get_caffeinate_state:async()=>await w("get_caffeinate_state"),list_processes:async()=>await w("list_processes")},j=y.start_caffeinate,He=y.start_caffeinate_worker,ue=y.stop_caffeinate,de=y.stop_caffeinate_if_matches,Ke=y.is_caffeinate_running,le=y.get_caffeinate_state,pe=y.list_processes;var v=class extends Error{constructor(t){super(t),this.name="RustError"}};function me(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function h(e){let t=null;for(let i=0;i<e.length;i++){let n=e[i];if(!n.startsWith("-")||!n.includes("t"))continue;if(n!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let a=e[++i];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=me(Number(a))}return t}function we(e){let t=h(e?.trim().split(/\s+/).filter(Boolean)??[]),i=null,n=null;if(e){let a=/-w\s+(\d+)/.exec(e);a&&(i=parseInt(a[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(n=parseInt(o[1],10))}return{durationSeconds:t,pid:i,windowHandle:n}}async function U(e){let{durationSeconds:t,pid:i,windowHandle:n}=we(e),{preventDisplay:a,preventSystem:o}=(0,F.getPreferenceValues)();return{sessionId:await j({preventDisplay:a,preventSystem:o,durationSeconds:t,pid:i,windowHandle:n}),prevention:{display:a,system:o,systemOnAC:!1}}}var l=require("@raycast/api"),$=require("node:child_process"),B=require("node:crypto"),f=require("node:fs/promises"),S=require("node:path"),T=require("node:timers/promises");var J=require("node:child_process"),G=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,ye=`ObjC.import("Foundation");
${G}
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
}`,he=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,ge=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${G}
${Se}
${he}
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
}`,Ce=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function W({pid:e,createdAt:t}){let i=n=>console.error("Cannot watch for the screen saver:",n);try{let n=(0,J.spawn)("/bin/sh",["-c",Ce,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:ye,COFFEE_DECISION:ge}});n.once("error",i),n.unref()}catch(n){i(n)}}var I="caffeinationSession",H="legacySessionCutoff",be=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,P="/usr/bin/caffeinate",ve=5e3,Ie=5e3,Pe=50,_e=500,$e=40,K=40,ke=25;function Y(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function V(e){if(!e||typeof e!="object")return;let{display:t,system:i,systemOnAC:n}=e;if(!(typeof t!="boolean"||typeof i!="boolean"||typeof n!="boolean"))return{display:t,system:i,systemOnAC:n}}function Ee(e,t){let i=new Set(e.filter(n=>/^-[dimsu]+$/.test(n)).flatMap(n=>[...n.slice(1)]));return i.size===0&&i.add("i"),{display:i.has("d")||t&&i.has("u"),system:i.has("i"),systemOnAC:i.has("s")}}function z(e,t,i){return new Promise((n,a)=>{(0,$.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:ve,maxBuffer:8*1024*1024},(o,r,c)=>{o&&!(i&&o.code===1&&!r.trim()&&!c.trim())?a(o):!o&&!r.trim()?a(new Error(c.trim()||"Cannot read the macOS process table")):n(r)})})}async function q(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],i=await z([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!i.trim())return[];let n=[];for(let a of i.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!o)throw new Error("Cannot read the macOS process table");n.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return n}async function xe(e){return(await z(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function g(e){let t=await q(e);if(t.some(i=>i.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function X(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function _(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function A(e){return e.code==="ENOENT"}async function Ae(e){await(0,f.mkdir)(l.environment.supportPath,{recursive:!0});let t=(0,S.join)(l.environment.supportPath,"caffeination.lock"),i=await g(process.pid);if(!i)throw new Error("Cannot identify the Coffee command process");let n=(0,B.randomUUID)(),a=(0,S.join)(l.environment.supportPath,`caffeination-${n}.lock`),o=`owner-${n}.json`,r=!1,c,s=0;await(0,f.mkdir)(a,{mode:448});try{await(0,f.writeFile)((0,S.join)(a,o),JSON.stringify(i),{mode:384});let u=Date.now()+Ie;for(;!r;){if(Date.now()>=u)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,f.rename)(a,t),r=!0}catch(C){if(!["EEXIST","ENOTEMPTY"].includes(C.code??""))throw C;try{let m=await(0,f.readdir)(t);if(m.length===0){await(0,f.rmdir)(t);continue}if(m.length!==1||!/^owner-[\w-]+\.json$/.test(m[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let E=(0,S.join)(t,m[0]),b=JSON.parse(await(0,f.readFile)(E,"utf8"));if(!b||!Number.isSafeInteger(b.pid)||b.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let D=`${m[0]}:${(await(0,f.stat)(E)).mtimeMs}`;if(s=D===c?s+1:0,c=D,s>=$e||!_(b,await g(b.pid))){await(0,f.unlink)(E),await(0,f.rmdir)(t);continue}}catch(m){if(!A(m)&&m.code!=="ENOTEMPTY")throw m;continue}await(0,T.setTimeout)(Pe)}}let p=(0,S.join)(t,o),k=setInterval(()=>{let C=new Date;(0,f.utimes)(p,C,C).catch(()=>{})},_e);try{return await e()}finally{clearInterval(k)}}finally{r?(await(0,f.unlink)((0,S.join)(t,o)).catch(u=>{if(!A(u))throw u}),await(0,f.rmdir)(t).catch(u=>{if(!A(u)&&u.code!=="ENOTEMPTY")throw u})):await(0,f.rm)(a,{recursive:!0,force:!0})}}async function Z(e){let t=await l.LocalStorage.getItem(I);if(!t)return;let i;try{let n=JSON.parse(t);n.version===1&&Number.isSafeInteger(n.pid)&&n.pid>0&&n.uid===process.getuid?.()&&n.executable===P&&typeof n.createdAt=="string"&&Number.isFinite(n.startedAt)&&(n.durationSeconds===null||Number.isSafeInteger(n.durationSeconds)&&n.durationSeconds>0)&&(i={...n,reason:Y(n.reason),prevention:V(n.prevention)})}catch{}if(i){let n=i.pid,a=e?e.find(({pid:o})=>o===n):await g(n);_(i,a)||(i=void 0)}return i||await l.LocalStorage.removeItem(I),i}async function Te(){let e=Number(await l.LocalStorage.getItem(H));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await l.LocalStorage.setItem(H,String(t)),t}async function Oe(e,t,{strict:i=!1}={}){let n=await Te(),a=[];for(let o of e){if(o.executable!==P||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let r=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(r)||r>=n)continue;let c=await xe(o.pid).catch(p=>{if(i)throw p;return null});if(c===null)return;let s=be.exec(c??"");if(!s)continue;let u=s[1]==="t"?r+Number(s[2])*1e3:null;a.push({...o,endsAt:u})}return a.length===1?a[0]:void 0}function O(e,t,i){return{sessionId:e?X(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...i&&{legacySession:i}}}async function De(){let e=await q(),t=await Z(e),i=await Oe(e,t),n=e.filter(({executable:a,pid:o})=>(a===P||a==="caffeinate")&&o!==t?.pid).length;return O(t,n,i&&{pid:i.pid,createdAt:i.createdAt,endsAt:i.endsAt})}async function Q(e,t=O(void 0,null)){try{return await e()}catch(i){return console.error("Cannot read Coffee's state:",i),t}}async function Re(e){let t=await Z();if(!t||e!==void 0&&(X(t)!==e||t.reason?.kind!=="schedule"))return!1;let i=!1;if(_(t,await g(t.pid))){try{process.kill(t.pid,"SIGTERM"),i=!0}catch(n){if(n.code!=="ESRCH")throw n}for(let n=0;n<K&&_(t,await g(t.pid));n++){if(n===K-1)throw new Error("Coffee's caffeinate process did not stop");await(0,T.setTimeout)(ke)}}return await l.LocalStorage.removeItem(I),i}async function ee(e,t,i){let n=h(e);return Ae(async()=>{await Re();let a=Date.now(),o=(0,$.spawn)(P,e,{detached:!0,stdio:"ignore"});await new Promise((c,s)=>{o.once("error",s),o.once("spawn",c)});let r;try{let c=o.pid===void 0?void 0:await g(o.pid);if(!c||c.executable!==P||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");r={...c,version:1,startedAt:a,durationSeconds:n,reason:t,prevention:Ee(e,n!==null)},await l.LocalStorage.setItem(I,JSON.stringify(r)),o.unref()}catch(c){throw o.kill("SIGTERM"),await l.LocalStorage.removeItem(I),c}return i?.allowScreenSaver&&W(r),Q(De,O(r,null))})}var Ne="caffeinationReason";async function Me(e,t){await d.LocalStorage.setItem(Ne,JSON.stringify({sessionId:e,...t}))}async function ne(e,t,i,n){let a=i?.split(/\s+/).filter(Boolean)??[],o=h(a),r;if(process.platform==="win32"){let s=await U(i);await Me(s.sessionId,{reason:n,prevention:s.prevention}),r=s}else{let{preventDisplay:s,allowScreenSaver:u}=(0,d.getPreferenceValues)(),{sessionId:p,prevention:k}=await ee(je(o!==null,a),n,{allowScreenSaver:s&&u});r={sessionId:p,prevention:k}}let c=Le(e);return t&&await(0,d.showHUD)(t),await c,r}async function Le(e){let t=[];e.menubar&&t.push(te("index",{})),e.status&&t.push(te("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function te(e,t){try{await(0,d.launchCommand)({name:e,type:d.LaunchType.Background,context:t})}catch{}}function je(e,t){let i=(0,d.getPreferenceValues)(),n=[];i.preventDisplay&&n.push("d"),i.preventDisk&&n.push("m"),i.preventSystem&&n.push("i"),i.preventSleepOnAC&&n.push("s");let a=[];return(e?i.preventDisplay:n.length===0)&&a.push("-u"),n.length>0&&a.push(`-${n.join("")}`),a.push(...t),a}function Fe(){return process.platform==="win32"?"PC":"Mac"}function Ue({display:e,system:t,systemOnAC:i}){let n="because Prevent display sleep and Prevent system sleep are off for this session";if(process.platform==="win32")return t?void 0:`it isn't keeping your PC awake ${e?"because Prevent system sleep is off for this session":n}`;if(!(e||t))return i?`it keeps your Mac awake only on AC power ${n}`:`it isn't keeping your Mac awake ${n}`}function ie(e,t){let i=t&&Ue(t);return i?`Coffee is active ${e}, but ${i}`:t?`${Fe()} will stay awake ${e}`:`Coffee is active ${e}`}async function Je(){let{prevention:e}=await ne({menubar:!0,status:!0},void 0,"");return ie("until you manually disable it",e)}
