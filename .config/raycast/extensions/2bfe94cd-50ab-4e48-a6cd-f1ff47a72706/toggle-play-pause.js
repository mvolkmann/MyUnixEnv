"use strict";var ft=Object.create;var E=Object.defineProperty;var dt=Object.getOwnPropertyDescriptor;var gt=Object.getOwnPropertyNames;var Tt=Object.getPrototypeOf,yt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)E(t,r,{get:e[r],enumerable:!0})},k=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of gt(e))!yt.call(t,i)&&i!==r&&E(t,i,{get:()=>e[i],enumerable:!(s=dt(e,i))||s.enumerable});return t},T=(t,e,r)=>(k(t,e,"default"),r&&k(r,e,"default")),c=(t,e,r)=>(r=t!=null?ft(Tt(t)):{},k(e||!t||!t.__esModule?E(r,"default",{value:t,enumerable:!0}):r,t)),kt=t=>k(E({},"__esModule",{value:!0}),t);var ne={};w(ne,{default:()=>se});module.exports=kt(ne);var mt=require("fp-ts/lib/function");var ht=require("fp-ts/lib/function"),bt=c(require("fp-ts/TaskEither"));var Q=c(require("fp-ts/TaskEither")),U=require("@raycast/utils");var K=require("@raycast/api"),V=t=>(K.environment.isDevelopment&&console.debug(t),t);function Et(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>Q.tryCatch(()=>(0,U.runAppleScript)(V(t),[],{timeout:e}),r=>Et(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),y=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,s],i)=>{let B=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${B}`:B},"");var de=l(`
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
`);var C=c(require("fp-ts/Either")),n=require("fp-ts/function"),S=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),Mt=require("ts-pattern");var P=require("fp-ts/lib/function"),h=c(require("fp-ts/Reader")),b=c(require("fp-ts/TaskEither"));var Te=o("Music","activate"),ye=(0,P.pipe)(h.ask(),h.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),j=(0,P.pipe)(o("Music","get name of source 1"),b.orElse(t=>(console.error(t),b.right("Library"))));var O=require("node:child_process"),H=require("node:util"),St=(0,H.promisify)(O.execFile);async function J(t,...e){let{stdout:r}=await St(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var x;async function F(){if(x)return x;let t=await J("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return x={major:e,minor:r,patch:s},x}var D=1e4,vt=250;var X=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Rt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,At=t=>X(t)?"favorited":"loved",Nt=t=>`get ${At(t)} of current track`,wt=(t,e)=>X(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,Z=t=>o("Music",Nt(t));var Y=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,vt)}))),G=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${Rt(e)})`:""}.`),Fe=f({kind:'"not-running"'}),De=f({kind:'"no-track"',playerState:"trackPlayerState"}),Le=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var L=(t,e,r,s)=>(0,n.pipe)(t(),a.map($t),a.orElseW(i=>Date.now()-r>=D?a.left(G(e,i)):(0,n.pipe)(Y,a.chainW(()=>L(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=D?a.left(G(e,s)):(0,n.pipe)(Y,a.chainW(()=>L(t,e,r,s))))),q=t=>(0,n.pipe)(a.tryCatch(()=>F(),C.toError),a.chainW(e=>{let r=()=>Z(e.major);return(0,n.pipe)(o("Music",wt(e.major,t)),a.chainW(s=>(0,n.pipe)(L(r,t,Date.now()),a.map(()=>s))))})),Ce=o("Music","reveal current track"),_e=(0,n.pipe)(a.tryCatch(()=>F(),C.toError),a.chainW(t=>Z(t.major)));var Be=q(!0),Ke=q(!1),Ve=o("Music","get disliked of current track"),Qe=o("Music","set disliked of current track to true"),Ue=o("Music","set disliked of current track to false"),We=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(j,a.chain(e=>o("Music",`duplicate current track to library playlist "${y(e)}"`)))))),je=(0,n.pipe)(S.ask(),S.map(t=>o("Music",`set rating of current track to ${t*20}`))),Oe=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var He=l(`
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
`);var A={};w(A,{getPlayerState:()=>Gt,next:()=>Kt,pause:()=>Ct,play:()=>_t,position:()=>Yt,previous:()=>Vt,repeat:()=>Zt,shuffle:()=>Ht,stop:()=>Bt,togglePlay:()=>Qt,volume:()=>Jt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),g=c(require("fp-ts/TaskEither"));var d=require("@raycast/api"),rt=require("@raycast/api"),ot=require("fp-ts/lib/function");var m={};w(m,{tap:()=>_,tapLeft:()=>v});var M=c(require("fp-ts/TaskEither"));T(m,require("fp-ts/TaskEither"));var _=t=>e=>M.map(r=>(t?.(r),r))(e),v=t=>e=>M.mapLeft(r=>(t?.(r),r))(e);var tt=require("@raycast/api"),Pt=()=>(0,tt.getPreferenceValues)();function $(){let{disableHUD:t=!1}=Pt();return t}var et=require("@raycast/api");var R=t=>$()?Promise.resolve():(0,et.showHUD)(t);var Ft=()=>rt.environment.commandMode=="menu-bar",Dt={is:t=>"shortMessage"in t};function Lt(t){let e=Dt.is(t)?t.shortMessage:t.message;if(Ft()){R(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await R("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function at(t,e){let r=typeof e=="string"?()=>R(e):e,s=typeof t=="string"?()=>{}:t;return $()&&(r=()=>null),i=>(0,ot.pipe)(i,_(r),v(s),v(console.error),m.mapLeft(Lt))}var it=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ct=o("Music","pause"),_t=o("Music","play"),Bt=o("Music","stop"),Kt=o("Music","next track"),Vt=o("Music","previous track"),Qt=o("Music","playpause"),Ut=(0,u.pipe)(p.ask(),p.map(it(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Wt=(0,u.pipe)(o("Music","get sound volume"),g.map(parseInt)),st=t=>(0,u.pipe)(l(`tell application "Music"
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
      end tell`,5e3),g.map(Number)),jt=(0,u.pipe)(o("Music","get shuffle enabled"),g.map(t=>t==="true")),Ot=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),ct=(t,e,r)=>(0,u.pipe)(l(`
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
    `),g.map(s=>s.trim()==="true")),Ht={get:jt,set:Ot,toggle:ct("shuffle enabled","true","false")},Jt={set:Ut,get:Wt,decrease:(t=10)=>st(-t),increase:(t=10)=>st(t)},Yt={rewind:(t=15)=>nt(-t),fastForward:(t=15)=>nt(t)},Gt=(0,u.pipe)(o("Music","player state"),g.map(t=>t)),zt=(0,u.pipe)(o("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),Xt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Zt={get:zt,set:Xt,toggle:ct("song repeat","one","off")};var te=require("fp-ts/lib/function"),ee=c(require("fp-ts/TaskEither"));var cr=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var N=require("@raycast/api"),lt=require("fp-ts/lib/function"),ut=c(require("fp-ts/TaskEither")),ae=500,ie=async()=>{await new Promise(t=>setTimeout(t,ae)),await(0,N.launchCommand)({name:"currently-playing-menu-bar",type:N.LaunchType.Background}).catch(()=>{})},pt=t=>(0,lt.pipe)(t,ut.chainFirstTaskK(()=>ie));var se=(0,mt.pipe)(A.togglePlay,at("Failed to toggle play/pause","Successfully played/paused"),pt);
