"use strict";var ut=Object.create;var E=Object.defineProperty;var pt=Object.getOwnPropertyDescriptor;var mt=Object.getOwnPropertyNames;var ft=Object.getPrototypeOf,dt=Object.prototype.hasOwnProperty;var R=(t,e)=>{for(var r in e)E(t,r,{get:e[r],enumerable:!0})},y=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of mt(e))!dt.call(t,i)&&i!==r&&E(t,i,{get:()=>e[i],enumerable:!(s=pt(e,i))||s.enumerable});return t},k=(t,e,r)=>(y(t,e,"default"),r&&y(r,e,"default")),c=(t,e,r)=>(r=t!=null?ut(ft(t)):{},y(e||!t||!t.__esModule?E(r,"default",{value:t,enumerable:!0}):r,t)),gt=t=>y(E({},"__esModule",{value:!0}),t);var ee={};R(ee,{default:()=>lt});module.exports=gt(ee);var ct=require("fp-ts/lib/function");var Tt=require("fp-ts/lib/function"),yt=c(require("fp-ts/TaskEither"));var K=c(require("fp-ts/TaskEither")),U=require("@raycast/utils");var B=require("@raycast/api"),V=t=>(B.environment.isDevelopment&&console.debug(t),t);function kt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>K.tryCatch(()=>(0,U.runAppleScript)(V(t),[],{timeout:e}),r=>kt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),T=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,s],i)=>{let _=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${_}`:_},"");var ce=l(`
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
				set output to output & ${f({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var D=c(require("fp-ts/Either")),n=require("fp-ts/function"),S=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),bt=require("ts-pattern");var A=require("fp-ts/lib/function"),h=c(require("fp-ts/Reader")),b=c(require("fp-ts/TaskEither"));var ue=o("Music","activate"),pe=(0,A.pipe)(h.ask(),h.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),Q=(0,A.pipe)(o("Music","get name of source 1"),b.orElse(t=>(console.error(t),b.right("Library"))));var j=require("node:child_process"),O=require("node:util"),ht=(0,O.promisify)(j.execFile);async function H(t,...e){let{stdout:r}=await ht(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var x;async function w(){if(x)return x;let t=await H("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return x={major:e,minor:r,patch:s},x}var I=1e4,xt=250;var z=t=>t>=14,St=t=>t.trim().toLowerCase()==="true",Mt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,vt=t=>z(t)?"favorited":"loved",$t=t=>`get ${vt(t)} of current track`,Rt=(t,e)=>z(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,X=t=>o("Music",$t(t));var J=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,xt)}))),Y=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${I/1e3} seconds${e?` (last check error: ${Mt(e)})`:""}.`),Re=f({kind:'"not-running"'}),Ne=f({kind:'"no-track"',playerState:"trackPlayerState"}),Ae=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var P=(t,e,r,s)=>(0,n.pipe)(t(),a.map(St),a.orElseW(i=>Date.now()-r>=I?a.left(Y(e,i)):(0,n.pipe)(J,a.chainW(()=>P(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=I?a.left(Y(e,s)):(0,n.pipe)(J,a.chainW(()=>P(t,e,r,s))))),Z=t=>(0,n.pipe)(a.tryCatch(()=>w(),D.toError),a.chainW(e=>{let r=()=>X(e.major);return(0,n.pipe)(o("Music",Rt(e.major,t)),a.chainW(s=>(0,n.pipe)(P(r,t,Date.now()),a.map(()=>s))))})),we=o("Music","reveal current track"),Ie=(0,n.pipe)(a.tryCatch(()=>w(),D.toError),a.chainW(t=>X(t.major)));var Pe=Z(!0),De=Z(!1),Fe=o("Music","get disliked of current track"),Le=o("Music","set disliked of current track to true"),Ce=o("Music","set disliked of current track to false"),_e=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(Q,a.chain(e=>o("Music",`duplicate current track to library playlist "${T(e)}"`)))))),Be=(0,n.pipe)(S.ask(),S.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ve=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ke=l(`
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
`);var $={};R($,{getPlayerState:()=>Ht,next:()=>Ct,pause:()=>Dt,play:()=>Ft,position:()=>Ot,previous:()=>_t,repeat:()=>Gt,shuffle:()=>Qt,stop:()=>Lt,togglePlay:()=>Bt,volume:()=>jt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),g=c(require("fp-ts/TaskEither"));var d=require("@raycast/api"),et=require("@raycast/api"),rt=require("fp-ts/lib/function");var m={};R(m,{tap:()=>F,tapLeft:()=>v});var M=c(require("fp-ts/TaskEither"));k(m,require("fp-ts/TaskEither"));var F=t=>e=>M.map(r=>(t?.(r),r))(e),v=t=>e=>M.mapLeft(r=>(t?.(r),r))(e);var q=require("@raycast/api"),At=()=>(0,q.getPreferenceValues)();function L(){let{disableHUD:t=!1}=At();return t}var tt=require("@raycast/api");var C=t=>L()?Promise.resolve():(0,tt.showHUD)(t);var wt=()=>et.environment.commandMode=="menu-bar",It={is:t=>"shortMessage"in t};function Pt(t){let e=It.is(t)?t.shortMessage:t.message;if(wt()){C(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await C("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function ot(t,e){let r=typeof e=="string"?()=>{}:e,s=typeof t=="string"?()=>{}:t;return i=>(0,rt.pipe)(i,F(r),v(s),v(console.error),m.mapLeft(Pt))}var at=(t,e)=>r=>Math.max(Math.min(r,e),t);var Dt=o("Music","pause"),Ft=o("Music","play"),Lt=o("Music","stop"),Ct=o("Music","next track"),_t=o("Music","previous track"),Bt=o("Music","playpause"),Vt=(0,u.pipe)(p.ask(),p.map(at(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Kt=(0,u.pipe)(o("Music","get sound volume"),g.map(parseInt)),it=t=>(0,u.pipe)(l(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),g.map(Number)),st=t=>(0,u.pipe)(l(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),g.map(Number)),Ut=(0,u.pipe)(o("Music","get shuffle enabled"),g.map(t=>t==="true")),Wt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),nt=(t,e,r)=>(0,u.pipe)(l(`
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
    `),g.map(s=>s.trim()==="true")),Qt={get:Ut,set:Wt,toggle:nt("shuffle enabled","true","false")},jt={set:Vt,get:Kt,decrease:(t=10)=>it(-t),increase:(t=10)=>it(t)},Ot={rewind:(t=15)=>st(-t),fastForward:(t=15)=>st(t)},Ht=(0,u.pipe)(o("Music","player state"),g.map(t=>t)),Jt=(0,u.pipe)(o("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),Yt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Gt={get:Jt,set:Yt,toggle:nt("song repeat","one","off")};var Xt=require("fp-ts/lib/function"),Zt=c(require("fp-ts/TaskEither"));var rr=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function lt(t){return await(0,ct.pipe)($.previous,ot(`Failed to rewind track ${t.track}`,`Track rewinded ${t.track}`))()}
