"use strict";var ut=Object.create;var h=Object.defineProperty;var pt=Object.getOwnPropertyDescriptor;var mt=Object.getOwnPropertyNames;var ft=Object.getPrototypeOf,dt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)h(t,r,{get:e[r],enumerable:!0})},y=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of mt(e))!dt.call(t,i)&&i!==r&&h(t,i,{get:()=>e[i],enumerable:!(s=pt(e,i))||s.enumerable});return t},k=(t,e,r)=>(y(t,e,"default"),r&&y(r,e,"default")),c=(t,e,r)=>(r=t!=null?ut(ft(t)):{},y(e||!t||!t.__esModule?h(r,"default",{value:t,enumerable:!0}):r,t)),gt=t=>y(h({},"__esModule",{value:!0}),t);var re={};w(re,{default:()=>ee});module.exports=gt(re);var A=require("@raycast/api"),lt=require("fp-ts/lib/function");var Tt=require("fp-ts/lib/function"),yt=c(require("fp-ts/TaskEither"));var O=c(require("fp-ts/TaskEither")),Q=require("@raycast/utils");var V=require("@raycast/api"),K=t=>(V.environment.isDevelopment&&console.debug(t),t);function kt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>O.tryCatch(()=>(0,Q.runAppleScript)(K(t),[],{timeout:e}),r=>kt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),T=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,s],i)=>{let B=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${B}`:B},"");var le=l(`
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
`);var C=c(require("fp-ts/Either")),n=require("fp-ts/function"),S=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),bt=require("ts-pattern");var P=require("fp-ts/lib/function"),E=c(require("fp-ts/Reader")),b=c(require("fp-ts/TaskEither"));var pe=o("Music","activate"),me=(0,P.pipe)(E.ask(),E.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),W=(0,P.pipe)(o("Music","get name of source 1"),b.orElse(t=>(console.error(t),b.right("Library"))));var j=require("node:child_process"),H=require("node:util"),Et=(0,H.promisify)(j.execFile);async function J(t,...e){let{stdout:r}=await Et(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var x;async function D(){if(x)return x;let t=await J("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return x={major:e,minor:r,patch:s},x}var F=1e4,xt=250;var X=t=>t>=14,St=t=>t.trim().toLowerCase()==="true",Mt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,vt=t=>X(t)?"favorited":"loved",$t=t=>`get ${vt(t)} of current track`,Rt=(t,e)=>X(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,Z=t=>o("Music",$t(t));var Y=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,xt)}))),G=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${F/1e3} seconds${e?` (last check error: ${Mt(e)})`:""}.`),Ne=f({kind:'"not-running"'}),Ae=f({kind:'"no-track"',playerState:"trackPlayerState"}),we=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var L=(t,e,r,s)=>(0,n.pipe)(t(),a.map(St),a.orElseW(i=>Date.now()-r>=F?a.left(G(e,i)):(0,n.pipe)(Y,a.chainW(()=>L(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=F?a.left(G(e,s)):(0,n.pipe)(Y,a.chainW(()=>L(t,e,r,s))))),q=t=>(0,n.pipe)(a.tryCatch(()=>D(),C.toError),a.chainW(e=>{let r=()=>Z(e.major);return(0,n.pipe)(o("Music",Rt(e.major,t)),a.chainW(s=>(0,n.pipe)(L(r,t,Date.now()),a.map(()=>s))))})),Ie=o("Music","reveal current track"),Pe=(0,n.pipe)(a.tryCatch(()=>D(),C.toError),a.chainW(t=>Z(t.major)));var De=q(!0),Fe=q(!1),Le=o("Music","get disliked of current track"),Ce=o("Music","set disliked of current track to true"),_e=o("Music","set disliked of current track to false"),Be=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(W,a.chain(e=>o("Music",`duplicate current track to library playlist "${T(e)}"`)))))),Ve=(0,n.pipe)(S.ask(),S.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ke=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Oe=l(`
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
`);var N={};w(N,{getPlayerState:()=>Ht,next:()=>Ct,pause:()=>Dt,play:()=>Ft,position:()=>jt,previous:()=>_t,repeat:()=>Gt,shuffle:()=>Ut,stop:()=>Lt,togglePlay:()=>Bt,volume:()=>Wt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),g=c(require("fp-ts/TaskEither"));var d=require("@raycast/api"),rt=require("@raycast/api"),ot=require("fp-ts/lib/function");var m={};w(m,{tap:()=>_,tapLeft:()=>v});var M=c(require("fp-ts/TaskEither"));k(m,require("fp-ts/TaskEither"));var _=t=>e=>M.map(r=>(t?.(r),r))(e),v=t=>e=>M.mapLeft(r=>(t?.(r),r))(e);var tt=require("@raycast/api"),At=()=>(0,tt.getPreferenceValues)();function $(){let{disableHUD:t=!1}=At();return t}var et=require("@raycast/api");var R=t=>$()?Promise.resolve():(0,et.showHUD)(t);var wt=()=>rt.environment.commandMode=="menu-bar",It={is:t=>"shortMessage"in t};function Pt(t){let e=It.is(t)?t.shortMessage:t.message;if(wt()){R(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await R("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function at(t,e){let r=typeof e=="string"?()=>R(e):e,s=typeof t=="string"?()=>{}:t;return $()&&(r=()=>null),i=>(0,ot.pipe)(i,_(r),v(s),v(console.error),m.mapLeft(Pt))}var it=(t,e)=>r=>Math.max(Math.min(r,e),t);var Dt=o("Music","pause"),Ft=o("Music","play"),Lt=o("Music","stop"),Ct=o("Music","next track"),_t=o("Music","previous track"),Bt=o("Music","playpause"),Vt=(0,u.pipe)(p.ask(),p.map(it(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Kt=(0,u.pipe)(o("Music","get sound volume"),g.map(parseInt)),st=t=>(0,u.pipe)(l(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),g.map(Number)),nt=t=>(0,u.pipe)(l(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),g.map(Number)),Ot=(0,u.pipe)(o("Music","get shuffle enabled"),g.map(t=>t==="true")),Qt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),ct=(t,e,r)=>(0,u.pipe)(l(`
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
    `),g.map(s=>s.trim()==="true")),Ut={get:Ot,set:Qt,toggle:ct("shuffle enabled","true","false")},Wt={set:Vt,get:Kt,decrease:(t=10)=>st(-t),increase:(t=10)=>st(t)},jt={rewind:(t=15)=>nt(-t),fastForward:(t=15)=>nt(t)},Ht=(0,u.pipe)(o("Music","player state"),g.map(t=>t)),Jt=(0,u.pipe)(o("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),Yt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Gt={get:Jt,set:Yt,toggle:ct("song repeat","one","off")};var Xt=require("fp-ts/lib/function"),Zt=c(require("fp-ts/TaskEither"));var or=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var ee=(0,lt.pipe)(N.shuffle.toggle,at("Failed to toggle shuffle",t=>(0,A.showToast)(A.Toast.Style.Success,`Shuffle ${t?"On":"Off"}`)));
