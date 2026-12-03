"use strict";var rt=Object.create;var T=Object.defineProperty;var ot=Object.getOwnPropertyDescriptor;var at=Object.getOwnPropertyNames;var it=Object.getPrototypeOf,st=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var r in e)T(t,r,{get:e[r],enumerable:!0})},y=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of at(e))!st.call(t,i)&&i!==r&&T(t,i,{get:()=>e[i],enumerable:!(s=ot(e,i))||s.enumerable});return t},g=(t,e,r)=>(y(t,e,"default"),r&&y(r,e,"default")),c=(t,e,r)=>(r=t!=null?rt(it(t)):{},y(e||!t||!t.__esModule?T(r,"default",{value:t,enumerable:!0}):r,t)),nt=t=>y(T({},"__esModule",{value:!0}),t);var Jt={};$(Jt,{default:()=>et});module.exports=nt(Jt);var lt=require("fp-ts/lib/function"),ut=c(require("fp-ts/TaskEither"));var C=c(require("fp-ts/TaskEither")),_=require("@raycast/utils");var F=require("@raycast/api"),L=t=>(F.environment.isDevelopment&&console.debug(t),t);function ct(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>C.tryCatch(()=>(0,_.runAppleScript)(L(t),[],{timeout:e}),r=>ct(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),k=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,s],i)=>{let D=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${D}`:D},"");var te=l(`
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
				set output to output & ${m({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var P=c(require("fp-ts/Either")),n=require("fp-ts/function"),x=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),ft=require("ts-pattern");var N=require("fp-ts/lib/function"),E=c(require("fp-ts/Reader")),h=c(require("fp-ts/TaskEither"));var re=o("Music","activate"),oe=(0,N.pipe)(E.ask(),E.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),V=(0,N.pipe)(o("Music","get name of source 1"),h.orElse(t=>(console.error(t),h.right("Library"))));var K=require("node:child_process"),Q=require("node:util"),mt=(0,Q.promisify)(K.execFile);async function U(t,...e){let{stdout:r}=await mt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var b;async function A(){if(b)return b;let t=await U("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return b={major:e,minor:r,patch:s},b}var w=1e4,dt=250;var H=t=>t>=14,gt=t=>t.trim().toLowerCase()==="true",kt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,yt=t=>H(t)?"favorited":"loved",Tt=t=>`get ${yt(t)} of current track`,Et=(t,e)=>H(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,J=t=>o("Music",Tt(t));var W=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,dt)}))),j=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${w/1e3} seconds${e?` (last check error: ${kt(e)})`:""}.`),Ee=m({kind:'"not-running"'}),he=m({kind:'"no-track"',playerState:"trackPlayerState"}),be=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var I=(t,e,r,s)=>(0,n.pipe)(t(),a.map(gt),a.orElseW(i=>Date.now()-r>=w?a.left(j(e,i)):(0,n.pipe)(W,a.chainW(()=>I(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=w?a.left(j(e,s)):(0,n.pipe)(W,a.chainW(()=>I(t,e,r,s))))),Y=t=>(0,n.pipe)(a.tryCatch(()=>A(),P.toError),a.chainW(e=>{let r=()=>J(e.major);return(0,n.pipe)(o("Music",Et(e.major,t)),a.chainW(s=>(0,n.pipe)(I(r,t,Date.now()),a.map(()=>s))))})),xe=o("Music","reveal current track"),Se=(0,n.pipe)(a.tryCatch(()=>A(),P.toError),a.chainW(t=>J(t.major)));var Me=Y(!0),ve=Y(!1),$e=o("Music","get disliked of current track"),Re=o("Music","set disliked of current track to true"),Ne=o("Music","set disliked of current track to false"),Ae=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(V,a.chain(e=>o("Music",`duplicate current track to library playlist "${k(e)}"`)))))),we=(0,n.pipe)(x.ask(),x.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ie=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Pe=l(`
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
`);var v={};$(v,{getPlayerState:()=>Vt,next:()=>At,pause:()=>$t,play:()=>Rt,position:()=>Bt,previous:()=>wt,repeat:()=>Ut,shuffle:()=>Ct,stop:()=>Nt,togglePlay:()=>It,volume:()=>_t});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),d=c(require("fp-ts/TaskEither"));var M=require("@raycast/api"),Mt=require("@raycast/api"),vt=require("fp-ts/lib/function");var f={};$(f,{tap:()=>G,tapLeft:()=>z});var S=c(require("fp-ts/TaskEither"));g(f,require("fp-ts/TaskEither"));var G=t=>e=>S.map(r=>(t?.(r),r))(e),z=t=>e=>S.mapLeft(r=>(t?.(r),r))(e);var bt=require("@raycast/api");var St=require("@raycast/api");var X=(t,e)=>r=>Math.max(Math.min(r,e),t);var $t=o("Music","pause"),Rt=o("Music","play"),Nt=o("Music","stop"),At=o("Music","next track"),wt=o("Music","previous track"),It=o("Music","playpause"),Pt=(0,u.pipe)(p.ask(),p.map(X(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Dt=(0,u.pipe)(o("Music","get sound volume"),d.map(parseInt)),Z=t=>(0,u.pipe)(l(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),d.map(Number)),q=t=>(0,u.pipe)(l(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),d.map(Number)),Ft=(0,u.pipe)(o("Music","get shuffle enabled"),d.map(t=>t==="true")),Lt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),tt=(t,e,r)=>(0,u.pipe)(l(`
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
    `),d.map(s=>s.trim()==="true")),Ct={get:Ft,set:Lt,toggle:tt("shuffle enabled","true","false")},_t={set:Pt,get:Dt,decrease:(t=10)=>Z(-t),increase:(t=10)=>Z(t)},Bt={rewind:(t=15)=>q(-t),fastForward:(t=15)=>q(t)},Vt=(0,u.pipe)(o("Music","player state"),d.map(t=>t)),Kt=(0,u.pipe)(o("Music","get song repeat"),d.map(t=>t.trim()==="one"||t.trim()==="all")),Qt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Ut={get:Kt,set:Qt,toggle:tt("song repeat","one","off")};var jt=require("fp-ts/lib/function"),Ot=c(require("fp-ts/TaskEither"));var Ge=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function et(){return{volume:await v.volume.get()}}
