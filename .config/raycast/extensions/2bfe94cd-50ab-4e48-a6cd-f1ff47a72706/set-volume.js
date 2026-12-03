"use strict";var Et=Object.create;var R=Object.defineProperty;var bt=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var xt=Object.getPrototypeOf,vt=Object.prototype.hasOwnProperty;var C=(t,e)=>{for(var r in e)R(t,r,{get:e[r],enumerable:!0})},M=(t,e,r,a)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of St(e))!vt.call(t,s)&&s!==r&&R(t,s,{get:()=>e[s],enumerable:!(a=bt(e,s))||a.enumerable});return t},S=(t,e,r)=>(M(t,e,"default"),r&&M(r,e,"default")),c=(t,e,r)=>(r=t!=null?Et(xt(t)):{},M(e||!t||!t.__esModule?R(r,"default",{value:t,enumerable:!0}):r,t)),Mt=t=>M(R({},"__esModule",{value:!0}),t);var fe={};C(fe,{default:()=>yt});module.exports=Mt(fe);var n=require("@raycast/api"),D=require("fp-ts/lib/function"),F=c(require("fp-ts/TaskEither")),v=require("react");var G=require("fp-ts/function"),z=c(require("fp-ts/ReadonlyArray")),X=c(require("fp-ts/string"));var J=c(require("fp-ts/TaskEither")),Y=require("@raycast/utils");var j=require("@raycast/api"),H=t=>(j.environment.isDevelopment&&console.debug(t),t);function Rt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var u=(t,e=1e4)=>J.tryCatch(()=>(0,Y.runAppleScript)(H(t),[],{timeout:e}),r=>Rt(r,t)),o=(t,e)=>u(`tell application "${t}" to ${e}`),x=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),d=t=>Object.entries(t).reduce((e,[r,a],s)=>{let b=`"${s>0?"$BREAK":""}${r}=" & ${a}`;return e?`${e} & ${b}`:b},"");var Z=(t,e)=>{let r=[];for(let a=0;a<=t;a+=e)r.push(a);return r};var At=require("fp-ts/lib/function"),Nt=c(require("fp-ts/TaskEither"));var Se=u(`
	set output to ""
	set albumList to {}
	tell application "Music"
		set results to (every track of playlist 1)
		repeat with aTrack in results
			set albumName to the album of aTrack
			set trackCount to count (every track of playlist 1 whose album contains albumName)
			tell album of aTrack to if albumList does not contain it then
				set end of albumList to it
				set trackId to the id of aTrack
				set artistName to the artist of aTrack
				set output to output & ${d({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var W=c(require("fp-ts/Either")),l=require("fp-ts/function"),I=c(require("fp-ts/Reader")),i=c(require("fp-ts/TaskEither")),Pt=require("ts-pattern");var B=require("fp-ts/lib/function"),$=c(require("fp-ts/Reader")),A=c(require("fp-ts/TaskEither"));var ve=o("Music","activate"),Me=(0,B.pipe)($.ask(),$.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),tt=(0,B.pipe)(o("Music","get name of source 1"),A.orElse(t=>(console.error(t),A.right("Library"))));var et=require("node:child_process"),rt=require("node:util"),wt=(0,rt.promisify)(et.execFile);async function ot(t,...e){let{stdout:r}=await wt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var N;async function V(){if(N)return N;let t=await ot("sw_vers","-productVersion"),[e=0,r=0,a=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return N={major:e,minor:r,patch:a},N}var K=1e4,Lt=250;var st=t=>t>=14,Dt=t=>t.trim().toLowerCase()==="true",Ft=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,Ct=t=>st(t)?"favorited":"loved",_t=t=>`get ${Ct(t)} of current track`,Bt=(t,e)=>st(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,ct=t=>o("Music",_t(t));var at=(0,l.pipe)(i.right(void 0),i.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Lt)}))),it=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${K/1e3} seconds${e?` (last check error: ${Ft(e)})`:""}.`),Ke=d({kind:'"not-running"'}),Qe=d({kind:'"no-track"',playerState:"trackPlayerState"}),We=d({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var Q=(t,e,r,a)=>(0,l.pipe)(t(),i.map(Dt),i.orElseW(s=>Date.now()-r>=K?i.left(it(e,s)):(0,l.pipe)(at,i.chainW(()=>Q(t,e,r,s)))),i.chainW(s=>s===e?i.right(void 0):Date.now()-r>=K?i.left(it(e,a)):(0,l.pipe)(at,i.chainW(()=>Q(t,e,r,a))))),lt=t=>(0,l.pipe)(i.tryCatch(()=>V(),W.toError),i.chainW(e=>{let r=()=>ct(e.major);return(0,l.pipe)(o("Music",Bt(e.major,t)),i.chainW(a=>(0,l.pipe)(Q(r,t,Date.now()),i.map(()=>a))))})),Oe=o("Music","reveal current track"),Ue=(0,l.pipe)(i.tryCatch(()=>V(),W.toError),i.chainW(t=>ct(t.major)));var je=lt(!0),He=lt(!1),Je=o("Music","get disliked of current track"),Ye=o("Music","set disliked of current track to true"),Ge=o("Music","set disliked of current track to false"),ze=(0,l.pipe)(o("Music","duplicate current track to source 1"),i.orElse(t=>(console.error(t),(0,l.pipe)(tt,i.chain(e=>o("Music",`duplicate current track to library playlist "${x(e)}"`)))))),Xe=(0,l.pipe)(I.ask(),I.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ze=(0,l.pipe)(o("Music","get rating of current track"),i.map(t=>parseInt(t)),i.map(t=>Math.round(t/20)));var qe=u(`
  tell application "Music" to activate
  delay 0.1
  tell application "System Events"
    tell process "Music"
      if exists (menu item "Delete from Library" of menu "Song" of menu bar item "Song" of menu bar 1) then
        click menu item "Delete from Library" of menu "Song" of menu bar item "Song" of menu bar 1
      end if
      if exists (button "Delete Song" of window 1) then
        click button "Delete Song" of window 1
      end if
    end tell
  end tell
`);var h={};C(h,{getPlayerState:()=>oe,next:()=>Jt,pause:()=>Ut,play:()=>jt,position:()=>re,previous:()=>Yt,repeat:()=>ne,shuffle:()=>te,stop:()=>Ht,togglePlay:()=>Gt,volume:()=>ee});var p=require("fp-ts/function"),m=c(require("fp-ts/ReaderTaskEither")),T=c(require("fp-ts/TaskEither"));var g=require("@raycast/api"),mt=require("@raycast/api"),ft=require("fp-ts/lib/function");var f={};C(f,{tap:()=>O,tapLeft:()=>P});var w=c(require("fp-ts/TaskEither"));S(f,require("fp-ts/TaskEither"));var O=t=>e=>w.map(r=>(t?.(r),r))(e),P=t=>e=>w.mapLeft(r=>(t?.(r),r))(e);var ut=require("@raycast/api"),Kt=()=>(0,ut.getPreferenceValues)();function L(){let{disableHUD:t=!1}=Kt();return t}var pt=require("@raycast/api");var k=t=>L()?Promise.resolve():(0,pt.showHUD)(t);var Qt=()=>mt.environment.commandMode=="menu-bar",Wt={is:t=>"shortMessage"in t};function Ot(t){let e=Wt.is(t)?t.shortMessage:t.message;if(Qt()){k(`Error: ${e}`);return}(0,g.showToast)({title:"Error",message:e,style:g.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>g.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,g.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await k("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function U(t,e){let r=typeof e=="string"?()=>k(e):e,a=typeof t=="string"?()=>{}:t;return L()&&(r=()=>null),s=>(0,ft.pipe)(s,O(r),P(a),P(console.error),f.mapLeft(Ot))}var dt=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ut=o("Music","pause"),jt=o("Music","play"),Ht=o("Music","stop"),Jt=o("Music","next track"),Yt=o("Music","previous track"),Gt=o("Music","playpause"),zt=(0,p.pipe)(m.ask(),m.map(dt(0,100)),m.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Xt=(0,p.pipe)(o("Music","get sound volume"),T.map(parseInt)),gt=t=>(0,p.pipe)(u(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),T.map(Number)),Tt=t=>(0,p.pipe)(u(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),T.map(Number)),Zt=(0,p.pipe)(o("Music","get shuffle enabled"),T.map(t=>t==="true")),qt=(0,p.pipe)(m.ask(),m.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),kt=(t,e,r)=>(0,p.pipe)(u(`
      tell application "Music"
        set targetState to ${r}
        if ${t} is ${r} then set targetState to ${e}
        set ${t} to targetState
        repeat 20 times
          if ${t} is targetState then return (targetState is ${e}) as text
          delay 0.1
        end repeat
        error "Music did not confirm the ${t} change. Try again."
      end tell
    `),T.map(a=>a.trim()==="true")),te={get:Zt,set:qt,toggle:kt("shuffle enabled","true","false")},ee={set:zt,get:Xt,decrease:(t=10)=>gt(-t),increase:(t=10)=>gt(t)},re={rewind:(t=15)=>Tt(-t),fastForward:(t=15)=>Tt(t)},oe=(0,p.pipe)(o("Music","player state"),T.map(t=>t)),ae=(0,p.pipe)(o("Music","get song repeat"),T.map(t=>t.trim()==="one"||t.trim()==="all")),ie=(0,p.pipe)(m.ask(),m.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),ne={get:ae,set:ie,toggle:kt("song repeat","one","off")};var ce=require("fp-ts/lib/function"),le=c(require("fp-ts/TaskEither"));var gr=d({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var E=require("react/jsx-runtime");function yt(t){let{volumeSteps:e="10"}=(0,n.getPreferenceValues)(),r=parseInt(e),a=t.arguments?.volumeArg,s=Z(100,r),[b,ht]=(0,v.useState)(null);return(0,v.useEffect)(()=>{(0,D.pipe)(h.volume.get,U(y=>y,ht))()},[]),(0,v.useEffect)(()=>{!a||isNaN(parseInt(a))||(0,D.pipe)(h.volume.set(parseInt(a)),U("Could not update volume",()=>{k(`Volume set to ${a}`),(0,n.popToRoot)(),(0,n.closeMainWindow)()}))()},[a]),(0,E.jsx)(n.List,{isLoading:!b||a&&!isNaN(parseInt(a)),children:!a&&s.map(y=>(0,E.jsx)(n.List.Item,{title:y.toString(),icon:b===y?n.Icon.CheckCircle:n.Icon.SpeakerOn,actions:(0,E.jsx)(me,{value:y})},y))})}function me({value:t}){let{pop:e}=(0,n.useNavigation)();return(0,E.jsx)(n.ActionPanel,{children:(0,E.jsx)(n.Action,{title:"Set Volume",onAction:async()=>{await(0,D.pipe)(h.volume.set(t),F.mapLeft(s=>{console.error(s),(0,n.showToast)(n.Toast.Style.Failure,"Could not update volume")}),F.map(()=>{k(`Volume set to ${t}`),(0,n.closeMainWindow)()}))(),e()},icon:n.Icon.SpeakerOn})})}
