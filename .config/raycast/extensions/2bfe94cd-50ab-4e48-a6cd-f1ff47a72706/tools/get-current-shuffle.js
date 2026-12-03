"use strict";var at=Object.create;var y=Object.defineProperty;var it=Object.getOwnPropertyDescriptor;var st=Object.getOwnPropertyNames;var nt=Object.getPrototypeOf,ct=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var r in e)y(t,r,{get:e[r],enumerable:!0})},T=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of st(e))!ct.call(t,i)&&i!==r&&y(t,i,{get:()=>e[i],enumerable:!(s=it(e,i))||s.enumerable});return t},g=(t,e,r)=>(T(t,e,"default"),r&&T(r,e,"default")),c=(t,e,r)=>(r=t!=null?at(nt(t)):{},T(e||!t||!t.__esModule?y(r,"default",{value:t,enumerable:!0}):r,t)),lt=t=>T(y({},"__esModule",{value:!0}),t);var zt={};$(zt,{default:()=>ot});module.exports=lt(zt);var et=require("fp-ts/lib/function"),rt=c(require("fp-ts/TaskEither"));var pt=require("fp-ts/lib/function"),mt=c(require("fp-ts/TaskEither"));var C=c(require("fp-ts/TaskEither")),_=require("@raycast/utils");var F=require("@raycast/api"),L=t=>(F.environment.isDevelopment&&console.debug(t),t);function ut(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>C.tryCatch(()=>(0,_.runAppleScript)(L(t),[],{timeout:e}),r=>ut(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),k=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,s],i)=>{let D=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${D}`:D},"");var oe=l(`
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
`);var P=c(require("fp-ts/Either")),n=require("fp-ts/function"),x=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),gt=require("ts-pattern");var N=require("fp-ts/lib/function"),h=c(require("fp-ts/Reader")),E=c(require("fp-ts/TaskEither"));var ie=o("Music","activate"),se=(0,N.pipe)(h.ask(),h.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),V=(0,N.pipe)(o("Music","get name of source 1"),E.orElse(t=>(console.error(t),E.right("Library"))));var K=require("node:child_process"),O=require("node:util"),dt=(0,O.promisify)(K.execFile);async function Q(t,...e){let{stdout:r}=await dt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var b;async function A(){if(b)return b;let t=await Q("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return b={major:e,minor:r,patch:s},b}var w=1e4,kt=250;var H=t=>t>=14,Tt=t=>t.trim().toLowerCase()==="true",yt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,ht=t=>H(t)?"favorited":"loved",Et=t=>`get ${ht(t)} of current track`,bt=(t,e)=>H(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,J=t=>o("Music",Et(t));var U=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,kt)}))),W=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${w/1e3} seconds${e?` (last check error: ${yt(e)})`:""}.`),xe=m({kind:'"not-running"'}),Se=m({kind:'"no-track"',playerState:"trackPlayerState"}),Me=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var I=(t,e,r,s)=>(0,n.pipe)(t(),a.map(Tt),a.orElseW(i=>Date.now()-r>=w?a.left(W(e,i)):(0,n.pipe)(U,a.chainW(()=>I(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=w?a.left(W(e,s)):(0,n.pipe)(U,a.chainW(()=>I(t,e,r,s))))),Y=t=>(0,n.pipe)(a.tryCatch(()=>A(),P.toError),a.chainW(e=>{let r=()=>J(e.major);return(0,n.pipe)(o("Music",bt(e.major,t)),a.chainW(s=>(0,n.pipe)(I(r,t,Date.now()),a.map(()=>s))))})),ve=o("Music","reveal current track"),$e=(0,n.pipe)(a.tryCatch(()=>A(),P.toError),a.chainW(t=>J(t.major)));var Re=Y(!0),Ne=Y(!1),Ae=o("Music","get disliked of current track"),we=o("Music","set disliked of current track to true"),Ie=o("Music","set disliked of current track to false"),Pe=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(V,a.chain(e=>o("Music",`duplicate current track to library playlist "${k(e)}"`)))))),De=(0,n.pipe)(x.ask(),x.map(t=>o("Music",`set rating of current track to ${t*20}`))),Fe=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Le=l(`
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
`);var v={};$(v,{getPlayerState:()=>Ot,next:()=>It,pause:()=>Nt,play:()=>At,position:()=>Kt,previous:()=>Pt,repeat:()=>Wt,shuffle:()=>Bt,stop:()=>wt,togglePlay:()=>Dt,volume:()=>Vt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),d=c(require("fp-ts/TaskEither"));var M=require("@raycast/api"),$t=require("@raycast/api"),Rt=require("fp-ts/lib/function");var f={};$(f,{tap:()=>G,tapLeft:()=>z});var S=c(require("fp-ts/TaskEither"));g(f,require("fp-ts/TaskEither"));var G=t=>e=>S.map(r=>(t?.(r),r))(e),z=t=>e=>S.mapLeft(r=>(t?.(r),r))(e);var St=require("@raycast/api");var vt=require("@raycast/api");var X=(t,e)=>r=>Math.max(Math.min(r,e),t);var Nt=o("Music","pause"),At=o("Music","play"),wt=o("Music","stop"),It=o("Music","next track"),Pt=o("Music","previous track"),Dt=o("Music","playpause"),Ft=(0,u.pipe)(p.ask(),p.map(X(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Lt=(0,u.pipe)(o("Music","get sound volume"),d.map(parseInt)),Z=t=>(0,u.pipe)(l(`tell application "Music"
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
      end tell`,5e3),d.map(Number)),Ct=(0,u.pipe)(o("Music","get shuffle enabled"),d.map(t=>t==="true")),_t=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),tt=(t,e,r)=>(0,u.pipe)(l(`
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
    `),d.map(s=>s.trim()==="true")),Bt={get:Ct,set:_t,toggle:tt("shuffle enabled","true","false")},Vt={set:Ft,get:Lt,decrease:(t=10)=>Z(-t),increase:(t=10)=>Z(t)},Kt={rewind:(t=15)=>q(-t),fastForward:(t=15)=>q(t)},Ot=(0,u.pipe)(o("Music","player state"),d.map(t=>t)),Qt=(0,u.pipe)(o("Music","get song repeat"),d.map(t=>t.trim()==="one"||t.trim()==="all")),Ut=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Wt={get:Qt,set:Ut,toggle:tt("song repeat","one","off")};var Ht=require("fp-ts/lib/function"),Jt=c(require("fp-ts/TaskEither"));var Ze=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function ot(){return await(0,et.pipe)(v.shuffle.get,rt.match(t=>`Could not get current shuffle: ${t}`,t=>`Current shuffle is ${t?"On":"Off"}`))()}
