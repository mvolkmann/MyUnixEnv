"use strict";var A=Object.defineProperty;var ue=Object.getOwnPropertyDescriptor;var de=Object.getOwnPropertyNames;var le=Object.prototype.hasOwnProperty;var pe=(e,t)=>{for(var i in t)A(e,i,{get:t[i],enumerable:!0})},me=(e,t,i,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of de(t))!le.call(e,a)&&a!==i&&A(e,a,{get:()=>t[a],enumerable:!(n=ue(t,a))||n.enumerable});return e};var we=e=>me(A({},"__esModule",{value:!0}),e);var Be={};pe(Be,{default:()=>fe});module.exports=we(Be);var d=require("@raycast/api"),x=require("react");var l=require("@raycast/api");var J=require("@raycast/api");var L=require("@raycast/api"),F=require("path"),j=require("fs/promises"),U=require("child_process");async function y(e,...t){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let i=(0,F.join)(L.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,j.chmod)(i,"755"),new Promise((n,a)=>{let o=(0,U.spawn)(i,[e],{stdio:["pipe","pipe","pipe"]}),r=[],f=[];o.stdout?.on("data",s=>{r.push(s.toString())}),o.stderr?.on("data",s=>{f.push(s.toString())}),o.on("exit",s=>{if(s===0)try{let c=r.join("").trim();c.length!=0?n(JSON.parse(c)):n(null)}catch(c){let m=new P("Failed to deserialize result from JSON: "+c.message);m.stdout=r.join("").trim(),m.stderr=f.join("").trim(),a(m)}else{let c=new P(f.join("").trim()||r.join("").trim()||"Could not get any data");c.stdout=r.join("").trim(),c.stderr=f.join("").trim(),a(c)}}),o.on("error",s=>{a(s)});try{let s=JSON.stringify(t);o.stdin.write(s),o.stdin.end()}catch(s){a(new P("Failed to serialize input to JSON: "+s.message))}})}var S={start_caffeinate:async e=>await y("start_caffeinate",e),start_caffeinate_worker:async e=>await y("start_caffeinate_worker",e),stop_caffeinate:async()=>await y("stop_caffeinate"),stop_caffeinate_if_matches:async e=>await y("stop_caffeinate_if_matches",e),is_caffeinate_running:async()=>await y("is_caffeinate_running"),get_caffeinate_state:async()=>await y("get_caffeinate_state"),list_processes:async()=>await y("list_processes")},H=S.start_caffeinate,Ye=S.start_caffeinate_worker,ye=S.stop_caffeinate,Se=S.stop_caffeinate_if_matches,ze=S.is_caffeinate_running,he=S.get_caffeinate_state,ge=S.list_processes;var P=class extends Error{constructor(t){super(t),this.name="RustError"}};function Ce(e,t=Date.now()){if(!Number.isSafeInteger(e)||e<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(t+e*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return e}function g(e){let t=null;for(let i=0;i<e.length;i++){let n=e[i];if(!n.startsWith("-")||!n.includes("t"))continue;if(n!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(t!==null)throw new Error("Specify the caffeination timeout only once");let a=e[++i];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");t=Ce(Number(a))}return t}function be(e){let t=g(e?.trim().split(/\s+/).filter(Boolean)??[]),i=null,n=null;if(e){let a=/-w\s+(\d+)/.exec(e);a&&(i=parseInt(a[1],10));let o=/-wh\s+(\d+)/.exec(e);o&&(n=parseInt(o[1],10))}return{durationSeconds:t,pid:i,windowHandle:n}}async function W(e){let{durationSeconds:t,pid:i,windowHandle:n}=be(e),{preventDisplay:a,preventSystem:o}=(0,J.getPreferenceValues)();return{sessionId:await H({preventDisplay:a,preventSystem:o,durationSeconds:t,pid:i,windowHandle:n}),prevention:{display:a,system:o,systemOnAC:!1}}}var p=require("@raycast/api"),E=require("node:child_process"),z=require("node:crypto"),u=require("node:fs/promises"),h=require("node:path"),R=require("node:timers/promises");var G=require("node:child_process"),K=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,ve=`ObjC.import("Foundation");
${K}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Pe=`function activeAssertions(byPid) {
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
}`,Ie=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,$e=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${K}
${Pe}
${Ie}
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
}`,_e=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function B({pid:e,createdAt:t}){let i=n=>console.error("Cannot watch for the screen saver:",n);try{let n=(0,G.spawn)("/bin/sh",["-c",_e,"coffee-screen-saver",String(e),t],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:ve,COFFEE_DECISION:$e}});n.once("error",i),n.unref()}catch(n){i(n)}}var I="caffeinationSession",V="legacySessionCutoff",ke=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,$="/usr/bin/caffeinate",Ee=5e3,xe=5e3,De=50,Te=500,Ae=40,Y=40,Oe=25;function q(e){if(!e||typeof e!="object"||Array.isArray(e))return;let t=e;if(t.kind==="while"&&typeof t.appName=="string")return{kind:"while",appName:t.appName};if(t.kind==="for"&&typeof t.endsAt=="string"&&Number.isFinite(Date.parse(t.endsAt)))return{kind:"for",endsAt:t.endsAt};if(t.kind==="until"&&typeof t.until=="string"&&Number.isFinite(Date.parse(t.until)))return{kind:"until",until:t.until};if(t.kind==="schedule"&&typeof t.day=="string"&&typeof t.from=="string"&&typeof t.to=="string")return{kind:"schedule",day:t.day,from:t.from,to:t.to}}function X(e){if(!e||typeof e!="object")return;let{display:t,system:i,systemOnAC:n}=e;if(!(typeof t!="boolean"||typeof i!="boolean"||typeof n!="boolean"))return{display:t,system:i,systemOnAC:n}}function Re(e,t){let i=new Set(e.filter(n=>/^-[dimsu]+$/.test(n)).flatMap(n=>[...n.slice(1)]));return i.size===0&&i.add("i"),{display:i.has("d")||t&&i.has("u"),system:i.has("i"),systemOnAC:i.has("s")}}function Z(e,t,i){return new Promise((n,a)=>{(0,E.execFile)("/bin/ps",e,{encoding:"utf8",env:t,timeout:Ee,maxBuffer:8*1024*1024},(o,r,f)=>{o&&!(i&&o.code===1&&!r.trim()&&!f.trim())?a(o):!o&&!r.trim()?a(new Error(f.trim()||"Cannot read the macOS process table")):n(r)})})}async function Q(e){let t=e===void 0?["-axww"]:["-ww","-p",String(e)],i=await Z([...t,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},e!==void 0);if(!i.trim())return[];let n=[];for(let a of i.trim().split(`
`)){let o=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!o)throw new Error("Cannot read the macOS process table");n.push({pid:Number(o[1]),uid:Number(o[2]),createdAt:o[3].replace(/\s+/g," "),executable:o[4]})}return n}async function Ne(e){return(await Z(["-ww","-p",String(e),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function C(e){let t=await Q(e);if(t.some(i=>i.pid!==e))throw new Error("Unexpected process in macOS PID inspection");return t[0]}function ee(e){return JSON.stringify([e.pid,e.uid,e.createdAt,e.executable,e.startedAt])}function k(e,t){return!!(t&&e.pid===t.pid&&e.uid===t.uid&&e.createdAt===t.createdAt&&e.executable===t.executable)}function O(e){return e.code==="ENOENT"}async function Me(e){await(0,u.mkdir)(p.environment.supportPath,{recursive:!0});let t=(0,h.join)(p.environment.supportPath,"caffeination.lock"),i=await C(process.pid);if(!i)throw new Error("Cannot identify the Coffee command process");let n=(0,z.randomUUID)(),a=(0,h.join)(p.environment.supportPath,`caffeination-${n}.lock`),o=`owner-${n}.json`,r=!1,f,s=0;await(0,u.mkdir)(a,{mode:448});try{await(0,u.writeFile)((0,h.join)(a,o),JSON.stringify(i),{mode:384});let c=Date.now()+xe;for(;!r;){if(Date.now()>=c)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,u.rename)(a,t),r=!0}catch(b){if(!["EEXIST","ENOTEMPTY"].includes(b.code??""))throw b;try{let w=await(0,u.readdir)(t);if(w.length===0){await(0,u.rmdir)(t);continue}if(w.length!==1||!/^owner-[\w-]+\.json$/.test(w[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let T=(0,h.join)(t,w[0]),v=JSON.parse(await(0,u.readFile)(T,"utf8"));if(!v||!Number.isSafeInteger(v.pid)||v.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let M=`${w[0]}:${(await(0,u.stat)(T)).mtimeMs}`;if(s=M===f?s+1:0,f=M,s>=Ae||!k(v,await C(v.pid))){await(0,u.unlink)(T),await(0,u.rmdir)(t);continue}}catch(w){if(!O(w)&&w.code!=="ENOTEMPTY")throw w;continue}await(0,R.setTimeout)(De)}}let m=(0,h.join)(t,o),D=setInterval(()=>{let b=new Date;(0,u.utimes)(m,b,b).catch(()=>{})},Te);try{return await e()}finally{clearInterval(D)}}finally{r?(await(0,u.unlink)((0,h.join)(t,o)).catch(c=>{if(!O(c))throw c}),await(0,u.rmdir)(t).catch(c=>{if(!O(c)&&c.code!=="ENOTEMPTY")throw c})):await(0,u.rm)(a,{recursive:!0,force:!0})}}async function te(e){let t=await p.LocalStorage.getItem(I);if(!t)return;let i;try{let n=JSON.parse(t);n.version===1&&Number.isSafeInteger(n.pid)&&n.pid>0&&n.uid===process.getuid?.()&&n.executable===$&&typeof n.createdAt=="string"&&Number.isFinite(n.startedAt)&&(n.durationSeconds===null||Number.isSafeInteger(n.durationSeconds)&&n.durationSeconds>0)&&(i={...n,reason:q(n.reason),prevention:X(n.prevention)})}catch{}if(i){let n=i.pid,a=e?e.find(({pid:o})=>o===n):await C(n);k(i,a)||(i=void 0)}return i||await p.LocalStorage.removeItem(I),i}async function Le(){let e=Number(await p.LocalStorage.getItem(V));if(Number.isFinite(e)&&e>0)return e;let t=Date.now();return await p.LocalStorage.setItem(V,String(t)),t}async function Fe(e,t,{strict:i=!1}={}){let n=await Le(),a=[];for(let o of e){if(o.executable!==$||o.uid!==process.getuid?.()||o.pid===t?.pid)continue;let r=Date.parse(`${o.createdAt} UTC`);if(!Number.isFinite(r)||r>=n)continue;let f=await Ne(o.pid).catch(m=>{if(i)throw m;return null});if(f===null)return;let s=ke.exec(f??"");if(!s)continue;let c=s[1]==="t"?r+Number(s[2])*1e3:null;a.push({...o,endsAt:c})}return a.length===1?a[0]:void 0}function N(e,t,i){return{sessionId:e?ee(e):null,isRunning:!!e||!!t,isManaged:!!e,externalCount:t,totalSeconds:e?.durationSeconds??null,startTime:e?.startedAt??null,reason:e?.reason,prevention:e?.prevention,...i&&{legacySession:i}}}async function je(){let e=await Q(),t=await te(e),i=await Fe(e,t),n=e.filter(({executable:a,pid:o})=>(a===$||a==="caffeinate")&&o!==t?.pid).length;return N(t,n,i&&{pid:i.pid,createdAt:i.createdAt,endsAt:i.endsAt})}async function ne(e,t=N(void 0,null)){try{return await e()}catch(i){return console.error("Cannot read Coffee's state:",i),t}}async function Ue(e){let t=await te();if(!t||e!==void 0&&(ee(t)!==e||t.reason?.kind!=="schedule"))return!1;let i=!1;if(k(t,await C(t.pid))){try{process.kill(t.pid,"SIGTERM"),i=!0}catch(n){if(n.code!=="ESRCH")throw n}for(let n=0;n<Y&&k(t,await C(t.pid));n++){if(n===Y-1)throw new Error("Coffee's caffeinate process did not stop");await(0,R.setTimeout)(Oe)}}return await p.LocalStorage.removeItem(I),i}async function ie(e,t,i){let n=g(e);return Me(async()=>{await Ue();let a=Date.now(),o=(0,E.spawn)($,e,{detached:!0,stdio:"ignore"});await new Promise((f,s)=>{o.once("error",s),o.once("spawn",f)});let r;try{let f=o.pid===void 0?void 0:await C(o.pid);if(!f||f.executable!==$||f.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");r={...f,version:1,startedAt:a,durationSeconds:n,reason:t,prevention:Re(e,n!==null)},await p.LocalStorage.setItem(I,JSON.stringify(r)),o.unref()}catch(f){throw o.kill("SIGTERM"),await p.LocalStorage.removeItem(I),f}return i?.allowScreenSaver&&B(r),ne(je,N(r,null))})}var He="caffeinationReason";async function Je(e,t){await l.LocalStorage.setItem(He,JSON.stringify({sessionId:e,...t}))}async function oe(e,t,i,n){let a=i?.split(/\s+/).filter(Boolean)??[],o=g(a),r;if(process.platform==="win32"){let s=await W(i);await Je(s.sessionId,{reason:n,prevention:s.prevention}),r=s}else{let{preventDisplay:s,allowScreenSaver:c}=(0,l.getPreferenceValues)(),{sessionId:m,prevention:D}=await ie(Ge(o!==null,a),n,{allowScreenSaver:s&&c});r={sessionId:m,prevention:D}}let f=We(e);return t&&await(0,l.showHUD)(t),await f,r}async function We(e){let t=[];e.menubar&&t.push(ae("index",{})),e.status&&t.push(ae("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(t)}async function ae(e,t){try{await(0,l.launchCommand)({name:e,type:l.LaunchType.Background,context:t})}catch{}}function Ge(e,t){let i=(0,l.getPreferenceValues)(),n=[];i.preventDisplay&&n.push("d"),i.preventDisk&&n.push("m"),i.preventSystem&&n.push("i"),i.preventSleepOnAC&&n.push("s");let a=[];return(e?i.preventDisplay:n.length===0)&&a.push("-u"),n.length>0&&a.push(`-${n.join("")}`),a.push(...t),a}function re(){return process.platform==="win32"?"PC":"Mac"}var _=require("react/jsx-runtime");function se(e){let t=/^(\d{1,2})(?::(\d\d))? *(am|pm)?$/i;if(!t.test(e))return null;let[,i,n,a]=t.exec(e)??[],o=Number(i),r=o;a?.toLowerCase()=="pm"&&o<12&&(r+=12),a?.toLowerCase()=="am"&&o==12&&(r=0);let f=n?Number(n):0;if(r<0||r>24||f<0||f>59)return null;let s=new Date,c=new Date;c.setHours(r),c.setMinutes(f),c.setSeconds(0);let m=a||r>12||i.startsWith("0");for(;c<=s;)c.setHours(c.getHours()+(m?24:12));return c}async function ce(e){let t=new Date,i=Math.ceil((e.getTime()-t.getTime())/1e3);if(i<=0)return await(0,d.showToast)(d.Toast.Style.Failure,"Selected time is in the past"),!1;let n=e.toLocaleTimeString([],{timeStyle:"short"}),a=new Date(t);a.setDate(a.getDate()+1);let o=e.toDateString()===t.toDateString()?"":e.toDateString()===a.toDateString()?"tomorrow at ":`${e.toLocaleDateString([],{weekday:"short",month:"short",day:"numeric"})} at `;return await oe({menubar:!0,status:!0},`Caffeinating your ${re()} until ${o}${n}`,`-t ${i}`,{kind:"until",until:e.toISOString()}),!0}function Ke(){let e=new Date;return e.setHours(e.getHours()+1,0,0,0),e}function fe(e){let t=e.arguments.time,i=t?se(t)!==null:!1,[n,a]=(0,x.useState)(!1);return(0,x.useEffect)(()=>{if(!t||n)return;a(!0);let o=se(t);if(!o){(0,d.showToast)(d.Toast.Style.Failure,"Unrecognized time format");return}ce(o).then(()=>(0,d.popToRoot)())},[t,n]),i?null:(0,_.jsx)(d.Form,{actions:(0,_.jsx)(d.ActionPanel,{children:(0,_.jsx)(d.Action.SubmitForm,{title:"Caffeinate",onSubmit:async o=>{if(!o.target){(0,d.showToast)(d.Toast.Style.Failure,"Please select a time");return}await ce(o.target)&&(0,d.popToRoot)()}})}),children:(0,_.jsx)(d.Form.DatePicker,{id:"target",title:"Caffeinate Until",type:d.Form.DatePicker.Type.DateTime,defaultValue:Ke(),min:new Date(Date.now()+6e4)})})}
