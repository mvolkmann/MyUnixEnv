"use strict";var Te=Object.create;var U=Object.defineProperty;var Oe=Object.getOwnPropertyDescriptor;var Ue=Object.getOwnPropertyNames;var De=Object.getPrototypeOf,Me=Object.prototype.hasOwnProperty;var Le=(t,e)=>{for(var n in e)U(t,n,{get:e[n],enumerable:!0})},Y=(t,e,n,r)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of Ue(e))!Me.call(t,a)&&a!==n&&U(t,a,{get:()=>e[a],enumerable:!(r=Oe(e,a))||r.enumerable});return t};var W=(t,e,n)=>(n=t!=null?Te(De(t)):{},Y(e||!t||!t.__esModule?U(n,"default",{value:t,enumerable:!0}):n,t)),Ne=t=>Y(U({},"__esModule",{value:!0}),t);var vt={};Le(vt,{default:()=>_e});module.exports=Ne(vt);var m=require("@raycast/api");var $=W(require("react")),d=require("@raycast/api");var te=W(require("node:child_process")),ne=require("node:buffer"),x=W(require("node:stream")),re=require("node:util");var ae=require("react/jsx-runtime");var F=globalThis;var D=t=>!!t&&typeof t=="object"&&typeof t.removeListener=="function"&&typeof t.emit=="function"&&typeof t.reallyExit=="function"&&typeof t.listeners=="function"&&typeof t.kill=="function"&&typeof t.pid=="number"&&typeof t.on=="function",j=Symbol.for("signal-exit emitter"),V=class{constructor(){if(this.emitted={afterExit:!1,exit:!1},this.listeners={afterExit:[],exit:[]},this.count=0,this.id=Math.random(),F[j])return F[j];Object.defineProperty(F,j,{value:this,writable:!1,enumerable:!1,configurable:!1})}on(e,n){this.listeners[e].push(n)}removeListener(e,n){let r=this.listeners[e],a=r.indexOf(n);a!==-1&&(a===0&&r.length===1?r.length=0:r.splice(a,1))}emit(e,n,r){if(this.emitted[e])return!1;this.emitted[e]=!0;let a=!1;for(let s of this.listeners[e])a=s(n,r)===!0||a;return e==="exit"&&(a=this.emit("afterExit",n,r)||a),a}},K=class{onExit(){return()=>{}}load(){}unload(){}},B=class{#o;#t;#e;#s;#i;#a;#r;#n;constructor(e){this.#o=process.platform==="win32"?"SIGINT":"SIGHUP",this.#t=new V,this.#a={},this.#r=!1,this.#n=[],this.#n.push("SIGHUP","SIGINT","SIGTERM"),globalThis.process.platform!=="win32"&&this.#n.push("SIGALRM","SIGABRT","SIGVTALRM","SIGXCPU","SIGXFSZ","SIGUSR2","SIGTRAP","SIGSYS","SIGQUIT","SIGIOT"),globalThis.process.platform==="linux"&&this.#n.push("SIGIO","SIGPOLL","SIGPWR","SIGSTKFLT"),this.#e=e,this.#a={};for(let n of this.#n)this.#a[n]=()=>{let r=this.#e.listeners(n),{count:a}=this.#t,s=e;if(typeof s.__signal_exit_emitter__=="object"&&typeof s.__signal_exit_emitter__.count=="number"&&(a+=s.__signal_exit_emitter__.count),r.length===a){this.unload();let i=this.#t.emit("exit",null,n),c=n==="SIGHUP"?this.#o:n;i||e.kill(e.pid,c)}};this.#i=e.reallyExit,this.#s=e.emit}onExit(e,n){if(!D(this.#e))return()=>{};this.#r===!1&&this.load();let r=n?.alwaysLast?"afterExit":"exit";return this.#t.on(r,e),()=>{this.#t.removeListener(r,e),this.#t.listeners.exit.length===0&&this.#t.listeners.afterExit.length===0&&this.unload()}}load(){if(!this.#r){this.#r=!0,this.#t.count+=1;for(let e of this.#n)try{let n=this.#a[e];n&&this.#e.on(e,n)}catch{}this.#e.emit=(e,...n)=>this.#u(e,...n),this.#e.reallyExit=e=>this.#c(e)}}unload(){this.#r&&(this.#r=!1,this.#n.forEach(e=>{let n=this.#a[e];if(!n)throw new Error("Listener not defined for signal: "+e);try{this.#e.removeListener(e,n)}catch{}}),this.#e.emit=this.#s,this.#e.reallyExit=this.#i,this.#t.count-=1)}#c(e){return D(this.#e)?(this.#e.exitCode=e||0,this.#t.emit("exit",this.#e.exitCode,null),this.#i.call(this.#e,this.#e.exitCode)):0}#u(e,...n){let r=this.#s;if(e==="exit"&&D(this.#e)){typeof n[0]=="number"&&(this.#e.exitCode=n[0]);let a=r.call(this.#e,e,...n);return this.#t.emit("exit",this.#e.exitCode,null),a}else return r.call(this.#e,e,...n)}},z=null,We=(t,e)=>(z||(z=D(process)?new B(process):new K),z.onExit(t,e));function Fe(t,{timeout:e}={}){let n=new Promise((c,o)=>{t.on("exit",(u,f)=>{c({exitCode:u,signal:f,timedOut:!1})}),t.on("error",u=>{o(u)}),t.stdin&&t.stdin.on("error",u=>{o(u)})}),r=We(()=>{t.kill()});if(e===0||e===void 0)return n.finally(()=>r());let a,s=new Promise((c,o)=>{a=setTimeout(()=>{t.kill("SIGTERM"),o(Object.assign(new Error("Timed out"),{timedOut:!0,signal:"SIGTERM"}))},e)}),i=n.finally(()=>{clearTimeout(a)});return Promise.race([s,i]).finally(()=>r())}var G=class extends Error{constructor(){super("The output is too big"),this.name="MaxBufferError"}};function je(t){let{encoding:e}=t,n=e==="buffer",r=new x.default.PassThrough({objectMode:!1});e&&e!=="buffer"&&r.setEncoding(e);let a=0,s=[];return r.on("data",i=>{s.push(i),a+=i.length}),r.getBufferedValue=()=>n?Buffer.concat(s,a):s.join(""),r.getBufferedLength=()=>a,r}async function X(t,e){let n=je(e);return await new Promise((r,a)=>{let s=i=>{i&&n.getBufferedLength()<=ne.constants.MAX_LENGTH&&(i.bufferedData=n.getBufferedValue()),a(i)};(async()=>{try{await(0,re.promisify)(x.default.pipeline)(t,n),r()}catch(i){s(i)}})(),n.on("data",()=>{n.getBufferedLength()>8e7&&s(new G)})}),n.getBufferedValue()}async function Q(t,e){t.destroy();try{return await e}catch(n){return n.bufferedData}}async function ze({stdout:t,stderr:e},{encoding:n},r){let a=X(t,{encoding:n}),s=X(e,{encoding:n});try{return await Promise.all([r,a,s])}catch(i){return Promise.all([{error:i,exitCode:null,signal:i.signal,timedOut:i.timedOut||!1},Q(t,a),Q(e,s)])}}function Ve(t){let e=typeof t=="string"?`
`:10,n=typeof t=="string"?"\r":13;return t[t.length-1]===e&&(t=t.slice(0,-1)),t[t.length-1]===n&&(t=t.slice(0,-1)),t}function ee(t,e){return t.stripFinalNewline?Ve(e):e}function Ke({timedOut:t,timeout:e,signal:n,exitCode:r}){return t?`timed out after ${e} milliseconds`:n!=null?`was killed with ${n}`:r!=null?`failed with exit code ${r}`:"failed"}function Be({stdout:t,stderr:e,error:n,signal:r,exitCode:a,command:s,timedOut:i,options:c,parentError:o}){let f=`Command ${Ke({timedOut:i,timeout:c?.timeout,signal:r,exitCode:a})}: ${s}`,y=n?`${f}
${n.message}`:f,b=[y,e,t].filter(Boolean).join(`
`);return n?n.originalMessage=n.message:n=o,n.message=b,n.shortMessage=y,n.command=s,n.exitCode=a,n.signal=r,n.stdout=t,n.stderr=e,"bufferedData"in n&&delete n.bufferedData,n}function Ge({stdout:t,stderr:e,error:n,exitCode:r,signal:a,timedOut:s,command:i,options:c,parentError:o}){if(n||r!==0||a!==null)throw Be({error:n,exitCode:r,signal:a,stdout:t,stderr:e,command:i,timedOut:s,options:c,parentError:o});return t}var _t=!!process.env.RAYCASTX;async function M(t,e,n){if(process.platform!=="darwin")throw new Error("AppleScript is only supported on macOS");let{humanReadableOutput:r,language:a,parseOutput:s,timeout:i,...c}=Array.isArray(e)?n||{}:e||{},o=r!==!1?[]:["-ss"];a==="JavaScript"&&o.push("-l","JavaScript"),Array.isArray(e)&&o.push("-",...e);let u=te.default.spawn("osascript",o,{...c,env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"}}),f=i??1e4,y=Fe(u,{timeout:f});u.stdin.end(t);let[{error:b,exitCode:g,signal:_,timedOut:w},O,Ae]=await ze(u,{encoding:"utf8"},y),Re=ee({stripFinalNewline:!0},O),Ie=ee({stripFinalNewline:!0},Ae);return(s??Ge)({stdout:Re,stderr:Ie,error:b,exitCode:g,signal:_,timedOut:w,command:"osascript",options:{humanReadableOutput:r,language:a,...c,timeout:f},parentError:new Error})}var T=require("react");var se=require("@raycast/api"),ie=require("path"),oe=require("fs/promises"),ce=require("child_process");async function k(t,...e){if(process.platform!=="win32")return Promise.reject(new Error("Rust functions are not supported on macOS"));let n=(0,ie.join)(se.environment.assetsPath,"compiled_raycast_rust","coffee-rust.exe");return await(0,oe.chmod)(n,"755"),new Promise((r,a)=>{let s=(0,ce.spawn)(n,[t],{stdio:["pipe","pipe","pipe"]}),i=[],c=[];s.stdout?.on("data",o=>{i.push(o.toString())}),s.stderr?.on("data",o=>{c.push(o.toString())}),s.on("exit",o=>{if(o===0)try{let u=i.join("").trim();u.length!=0?r(JSON.parse(u)):r(null)}catch(u){let f=new A("Failed to deserialize result from JSON: "+u.message);f.stdout=i.join("").trim(),f.stderr=c.join("").trim(),a(f)}else{let u=new A(c.join("").trim()||i.join("").trim()||"Could not get any data");u.stdout=i.join("").trim(),u.stderr=c.join("").trim(),a(u)}}),s.on("error",o=>{a(o)});try{let o=JSON.stringify(e);s.stdin.write(o),s.stdin.end()}catch(o){a(new A("Failed to serialize input to JSON: "+o.message))}})}var S={start_caffeinate:async t=>await k("start_caffeinate",t),start_caffeinate_worker:async t=>await k("start_caffeinate_worker",t),stop_caffeinate:async()=>await k("stop_caffeinate"),stop_caffeinate_if_matches:async t=>await k("stop_caffeinate_if_matches",t),is_caffeinate_running:async()=>await k("is_caffeinate_running"),get_caffeinate_state:async()=>await k("get_caffeinate_state"),list_processes:async()=>await k("list_processes")},ue=S.start_caffeinate,Rt=S.start_caffeinate_worker,He=S.stop_caffeinate,Je=S.stop_caffeinate_if_matches,It=S.is_caffeinate_running,qe=S.get_caffeinate_state,H=S.list_processes;var A=class extends Error{constructor(e){super(e),this.name="RustError"}};var h=require("@raycast/api");var le=require("@raycast/api");function Ze(t,e=Date.now()){if(!Number.isSafeInteger(t)||t<=0)throw new Error("Please enter a duration greater than zero using whole seconds within the supported range");if(!Number.isFinite(new Date(e+t*1e3).getTime()))throw new Error("The duration is too large to represent an end date");return t}function C(t){let e=null;for(let n=0;n<t.length;n++){let r=t[n];if(!r.startsWith("-")||!r.includes("t"))continue;if(r!=="-t")throw new Error("Use a separate -t argument followed by whole seconds");if(e!==null)throw new Error("Specify the caffeination timeout only once");let a=t[++n];if(a===void 0||!/^\d+$/.test(a))throw new Error("The caffeination timeout must be a positive whole number of seconds");e=Ze(Number(a))}return e}function Ye(t){let e=C(t?.trim().split(/\s+/).filter(Boolean)??[]),n=null,r=null;if(t){let a=/-w\s+(\d+)/.exec(t);a&&(n=parseInt(a[1],10));let s=/-wh\s+(\d+)/.exec(t);s&&(r=parseInt(s[1],10))}return{durationSeconds:e,pid:n,windowHandle:r}}async function fe(t){let{durationSeconds:e,pid:n,windowHandle:r}=Ye(t),{preventDisplay:a,preventSystem:s}=(0,le.getPreferenceValues)();return{sessionId:await ue({preventDisplay:a,preventSystem:s,durationSeconds:e,pid:n,windowHandle:r}),prevention:{display:a,system:s,systemOnAC:!1}}}var p=require("@raycast/api"),N=require("node:child_process"),be=require("node:crypto"),l=require("node:fs/promises"),v=require("node:path"),q=require("node:timers/promises");var de=require("node:child_process"),he=`function lockScreenDelay(domain) {
  const valid = Ref();
  const seconds = $.CFPreferencesGetAppIntegerValue($("idleTime"), $(domain), valid);
  return valid[0] ? Math.max(seconds, 0) : 1200;
}`,Xe=`ObjC.import("Foundation");
${he}
function run(argv) {
  return String(lockScreenDelay(argv[0]));
}`,Qe=`function activeAssertions(byPid) {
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
}`,et=`function launchVerdict(pid, state) {
  const keepsDisplayOn = (type) => type === "PreventUserIdleDisplaySleep" || type === "NoDisplaySleepAssertion";
  if (!state.onConsole || state.locked || state.displays === 0) return "blocked";
  if (state.assertions.some((a) => a.pid !== pid && (keepsDisplayOn(a.type) || a.type === "DisplayWake"))) {
    return "blocked";
  }
  if (!state.assertions.some((a) => a.pid === pid && keepsDisplayOn(a.type))) return "unowned";
  return state.delay > 0 && state.idle >= state.delay ? "launch" : "active";
}`,tt=`ObjC.import("CoreGraphics");
ObjC.import("IOKit");
${he}
${Qe}
${et}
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
}`,nt=`pid=$1 started=$2 uid=$(id -u) armed=1 unknown=0 fresh=60 limit= last=0 slept=0 overran=0 blocked= blocked_for=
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
done`;function pe({pid:t,createdAt:e}){let n=r=>console.error("Cannot watch for the screen saver:",r);try{let r=(0,de.spawn)("/bin/sh",["-c",nt,"coffee-screen-saver",String(t),e],{detached:!0,stdio:"ignore",env:{...process.env,PATH:"/usr/bin:/bin:/usr/sbin:/sbin",LC_ALL:"C",TZ:"UTC",COFFEE_IDLE_TIME:Xe,COFFEE_DECISION:tt}});r.once("error",n),r.unref()}catch(r){n(r)}}var R="caffeinationSession",me="legacySessionCutoff",rt=/^\/usr\/bin\/caffeinate -u(?: -[dims]+)?(?: -(t|w) (\d+))?$/,I="/usr/bin/caffeinate",at=5e3,st=5e3,it=50,ot=500,ct=40,ge=40,ut=25;function ye(t){if(!t||typeof t!="object"||Array.isArray(t))return;let e=t;if(e.kind==="while"&&typeof e.appName=="string")return{kind:"while",appName:e.appName};if(e.kind==="for"&&typeof e.endsAt=="string"&&Number.isFinite(Date.parse(e.endsAt)))return{kind:"for",endsAt:e.endsAt};if(e.kind==="until"&&typeof e.until=="string"&&Number.isFinite(Date.parse(e.until)))return{kind:"until",until:e.until};if(e.kind==="schedule"&&typeof e.day=="string"&&typeof e.from=="string"&&typeof e.to=="string")return{kind:"schedule",day:e.day,from:e.from,to:e.to}}function we(t){if(!t||typeof t!="object")return;let{display:e,system:n,systemOnAC:r}=t;if(!(typeof e!="boolean"||typeof n!="boolean"||typeof r!="boolean"))return{display:e,system:n,systemOnAC:r}}function lt(t,e){let n=new Set(t.filter(r=>/^-[dimsu]+$/.test(r)).flatMap(r=>[...r.slice(1)]));return n.size===0&&n.add("i"),{display:n.has("d")||e&&n.has("u"),system:n.has("i"),systemOnAC:n.has("s")}}function $e(t,e,n){return new Promise((r,a)=>{(0,N.execFile)("/bin/ps",t,{encoding:"utf8",env:e,timeout:at,maxBuffer:8*1024*1024},(s,i,c)=>{s&&!(n&&s.code===1&&!i.trim()&&!c.trim())?a(s):!s&&!i.trim()?a(new Error(c.trim()||"Cannot read the macOS process table")):r(i)})})}async function ke(t){let e=t===void 0?["-axww"]:["-ww","-p",String(t)],n=await $e([...e,"-o","pid=,uid=,lstart=,comm="],{...process.env,LC_ALL:"C",TZ:"UTC"},t!==void 0);if(!n.trim())return[];let r=[];for(let a of n.trim().split(`
`)){let s=/^\s*(\d+)\s+(-?\d+)\s+(\w+\s+\w+\s+\d+\s+\d+:\d+:\d+\s+\d+)\s+(.+?)\s*$/.exec(a);if(!s)throw new Error("Cannot read the macOS process table");r.push({pid:Number(s[1]),uid:Number(s[2]),createdAt:s[3].replace(/\s+/g," "),executable:s[4]})}return r}async function ft(t){return(await $e(["-ww","-p",String(t),"-o","args="],{...process.env,LC_ALL:"C"},!0)).trim()||void 0}async function E(t){let e=await ke(t);if(e.some(n=>n.pid!==t))throw new Error("Unexpected process in macOS PID inspection");return e[0]}function Se(t){return JSON.stringify([t.pid,t.uid,t.createdAt,t.executable,t.startedAt])}function L(t,e){return!!(e&&t.pid===e.pid&&t.uid===e.uid&&t.createdAt===e.createdAt&&t.executable===e.executable)}function J(t){return t.code==="ENOENT"}async function dt(t){await(0,l.mkdir)(p.environment.supportPath,{recursive:!0});let e=(0,v.join)(p.environment.supportPath,"caffeination.lock"),n=await E(process.pid);if(!n)throw new Error("Cannot identify the Coffee command process");let r=(0,be.randomUUID)(),a=(0,v.join)(p.environment.supportPath,`caffeination-${r}.lock`),s=`owner-${r}.json`,i=!1,c,o=0;await(0,l.mkdir)(a,{mode:448});try{await(0,l.writeFile)((0,v.join)(a,s),JSON.stringify(n),{mode:384});let u=Date.now()+st;for(;!i;){if(Date.now()>=u)throw new Error("Another Coffee command is still updating caffeination; try again");try{await(0,l.rename)(a,e),i=!0}catch(b){if(!["EEXIST","ENOTEMPTY"].includes(b.code??""))throw b;try{let g=await(0,l.readdir)(e);if(g.length===0){await(0,l.rmdir)(e);continue}if(g.length!==1||!/^owner-[\w-]+\.json$/.test(g[0]))throw new Error("Cannot identify the owner of Coffee's session lock");let _=(0,v.join)(e,g[0]),w=JSON.parse(await(0,l.readFile)(_,"utf8"));if(!w||!Number.isSafeInteger(w.pid)||w.pid<=0)throw new Error("Cannot identify the owner of Coffee's session lock");let O=`${g[0]}:${(await(0,l.stat)(_)).mtimeMs}`;if(o=O===c?o+1:0,c=O,o>=ct||!L(w,await E(w.pid))){await(0,l.unlink)(_),await(0,l.rmdir)(e);continue}}catch(g){if(!J(g)&&g.code!=="ENOTEMPTY")throw g;continue}await(0,q.setTimeout)(it)}}let f=(0,v.join)(e,s),y=setInterval(()=>{let b=new Date;(0,l.utimes)(f,b,b).catch(()=>{})},ot);try{return await t()}finally{clearInterval(y)}}finally{i?(await(0,l.unlink)((0,v.join)(e,s)).catch(u=>{if(!J(u))throw u}),await(0,l.rmdir)(e).catch(u=>{if(!J(u)&&u.code!=="ENOTEMPTY")throw u})):await(0,l.rm)(a,{recursive:!0,force:!0})}}async function ve(t){let e=await p.LocalStorage.getItem(R);if(!e)return;let n;try{let r=JSON.parse(e);r.version===1&&Number.isSafeInteger(r.pid)&&r.pid>0&&r.uid===process.getuid?.()&&r.executable===I&&typeof r.createdAt=="string"&&Number.isFinite(r.startedAt)&&(r.durationSeconds===null||Number.isSafeInteger(r.durationSeconds)&&r.durationSeconds>0)&&(n={...r,reason:ye(r.reason),prevention:we(r.prevention)})}catch{}if(n){let r=n.pid,a=t?t.find(({pid:s})=>s===r):await E(r);L(n,a)||(n=void 0)}return n||await p.LocalStorage.removeItem(R),n}async function ht(){let t=Number(await p.LocalStorage.getItem(me));if(Number.isFinite(t)&&t>0)return t;let e=Date.now();return await p.LocalStorage.setItem(me,String(e)),e}async function pt(t,e,{strict:n=!1}={}){let r=await ht(),a=[];for(let s of t){if(s.executable!==I||s.uid!==process.getuid?.()||s.pid===e?.pid)continue;let i=Date.parse(`${s.createdAt} UTC`);if(!Number.isFinite(i)||i>=r)continue;let c=await ft(s.pid).catch(f=>{if(n)throw f;return null});if(c===null)return;let o=rt.exec(c??"");if(!o)continue;let u=o[1]==="t"?i+Number(o[2])*1e3:null;a.push({...s,endsAt:u})}return a.length===1?a[0]:void 0}function Z(t,e,n){return{sessionId:t?Se(t):null,isRunning:!!t||!!e,isManaged:!!t,externalCount:e,totalSeconds:t?.durationSeconds??null,startTime:t?.startedAt??null,reason:t?.reason,prevention:t?.prevention,...n&&{legacySession:n}}}async function mt(){let t=await ke(),e=await ve(t),n=await pt(t,e),r=t.filter(({executable:a,pid:s})=>(a===I||a==="caffeinate")&&s!==e?.pid).length;return Z(e,r,n&&{pid:n.pid,createdAt:n.createdAt,endsAt:n.endsAt})}async function xe(t,e=Z(void 0,null)){try{return await t()}catch(n){return console.error("Cannot read Coffee's state:",n),e}}async function gt(t){let e=await ve();if(!e||t!==void 0&&(Se(e)!==t||e.reason?.kind!=="schedule"))return!1;let n=!1;if(L(e,await E(e.pid))){try{process.kill(e.pid,"SIGTERM"),n=!0}catch(r){if(r.code!=="ESRCH")throw r}for(let r=0;r<ge&&L(e,await E(e.pid));r++){if(r===ge-1)throw new Error("Coffee's caffeinate process did not stop");await(0,q.setTimeout)(ut)}}return await p.LocalStorage.removeItem(R),n}async function Ce(t,e,n){let r=C(t);return dt(async()=>{await gt();let a=Date.now(),s=(0,N.spawn)(I,t,{detached:!0,stdio:"ignore"});await new Promise((c,o)=>{s.once("error",o),s.once("spawn",c)});let i;try{let c=s.pid===void 0?void 0:await E(s.pid);if(!c||c.executable!==I||c.uid!==process.getuid?.())throw new Error("Cannot identify Coffee's caffeinate process");i={...c,version:1,startedAt:a,durationSeconds:r,reason:e,prevention:lt(t,r!==null)},await p.LocalStorage.setItem(R,JSON.stringify(i)),s.unref()}catch(c){throw s.kill("SIGTERM"),await p.LocalStorage.removeItem(R),c}return n?.allowScreenSaver&&pe(i),xe(mt,Z(i,null))})}var bt="caffeinationReason";async function yt(t,e){await h.LocalStorage.setItem(bt,JSON.stringify({sessionId:t,...e}))}async function Pe(t,e,n,r){let a=n?.split(/\s+/).filter(Boolean)??[],s=C(a),i;if(process.platform==="win32"){let o=await fe(n);await yt(o.sessionId,{reason:r,prevention:o.prevention}),i=o}else{let{preventDisplay:o,allowScreenSaver:u}=(0,h.getPreferenceValues)(),{sessionId:f,prevention:y}=await Ce($t(s!==null,a),r,{allowScreenSaver:o&&u});i={sessionId:f,prevention:y}}let c=wt(t);return e&&await(0,h.showHUD)(e),await c,i}async function wt(t){let e=[];t.menubar&&e.push(Ee("index",{})),t.status&&e.push(Ee("status",{skipScheduleMonitorHeartbeat:!0})),await Promise.all(e)}async function Ee(t,e){try{await(0,h.launchCommand)({name:t,type:h.LaunchType.Background,context:e})}catch{}}function $t(t,e){let n=(0,h.getPreferenceValues)(),r=[];n.preventDisplay&&r.push("d"),n.preventDisk&&r.push("m"),n.preventSystem&&r.push("i"),n.preventSleepOnAC&&r.push("s");let a=[];return(t?n.preventDisplay:r.length===0)&&a.push("-u"),r.length>0&&a.push(`-${r.join("")}`),a.push(...e),a}var P=require("react/jsx-runtime");async function kt(){if(process.platform==="win32")return(await H()).map(a=>({name:a.name,pid:String(a.pid),windowHandle:a.windowHandle,iconPath:a.path??void 0}));let t=(await M('tell application "System Events" to get the unix id of every process whose background only is false')).split(", "),e=(await M('tell application "System Events" to get the name of every process whose background only is false')).split(", "),n;try{let r=(await M('tell application "System Events" to get the file of every process whose background only is false')).split(", ").map(St);r.every(a=>a===void 0)&&(r.length=0),n=r.some(a=>a!==void 0)?r:void 0}catch{n=void 0}return e.map((r,a)=>({name:r,pid:t[a],iconPath:n?.[a]}))}function St(t){let e=decodeURIComponent(t.replace(/^file:\/\/(localhost)?/,"")),r=e.indexOf("/Contents/MacOS/"),a=r>0?e.slice(0,r):e;return a.endsWith(".app")?a:void 0}function _e(){let[t,e]=(0,T.useState)(!0),[n,r]=(0,T.useState)([]);return(0,T.useEffect)(()=>{let a=!0;return(async()=>{let s=await kt();a&&(r(s),e(!1))})(),()=>{a=!1}},[]),(0,P.jsx)(m.Form,{isLoading:t,actions:(0,P.jsx)(m.ActionPanel,{children:(0,P.jsx)(m.Action.SubmitForm,{title:"Caffeinate",onSubmit:async a=>{let s=n.find(c=>c.pid===a.process),i=s?.windowHandle?` -wh ${s.windowHandle}`:"";await Pe({menubar:!0,status:!0},"Caffeinate process started",`-w ${a.process}${i}`,s?{kind:"while",appName:s.name}:void 0),(0,m.popToRoot)()}})}),children:(0,P.jsx)(m.Form.Dropdown,{id:"process",title:"Application",children:n.map(a=>(0,P.jsx)(m.Form.Dropdown.Item,{value:a.pid,title:a.name,icon:a.iconPath?{fileIcon:a.iconPath}:m.Icon.AppWindow},a.pid))})})}
