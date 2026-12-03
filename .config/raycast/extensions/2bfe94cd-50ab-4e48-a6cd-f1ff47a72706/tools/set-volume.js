"use strict";var at=Object.create;var y=Object.defineProperty;var it=Object.getOwnPropertyDescriptor;var st=Object.getOwnPropertyNames;var nt=Object.getPrototypeOf,ct=Object.prototype.hasOwnProperty;var R=(t,e)=>{for(var r in e)y(t,r,{get:e[r],enumerable:!0})},k=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of st(e))!ct.call(t,i)&&i!==r&&y(t,i,{get:()=>e[i],enumerable:!(s=it(e,i))||s.enumerable});return t},g=(t,e,r)=>(k(t,e,"default"),r&&k(r,e,"default")),c=(t,e,r)=>(r=t!=null?at(nt(t)):{},k(e||!t||!t.__esModule?y(r,"default",{value:t,enumerable:!0}):r,t)),lt=t=>k(y({},"__esModule",{value:!0}),t);var Gt={};R(Gt,{default:()=>ot});module.exports=lt(Gt);var pt=require("fp-ts/lib/function"),mt=c(require("fp-ts/TaskEither"));var _=c(require("fp-ts/TaskEither")),B=require("@raycast/utils");var L=require("@raycast/api"),C=t=>(L.environment.isDevelopment&&console.debug(t),t);function ut(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>_.tryCatch(()=>(0,B.runAppleScript)(C(t),[],{timeout:e}),r=>ut(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),T=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,s],i)=>{let F=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${F}`:F},"");var re=l(`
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
`);var D=c(require("fp-ts/Either")),n=require("fp-ts/function"),x=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),gt=require("ts-pattern");var A=require("fp-ts/lib/function"),E=c(require("fp-ts/Reader")),h=c(require("fp-ts/TaskEither"));var ae=o("Music","activate"),ie=(0,A.pipe)(E.ask(),E.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),K=(0,A.pipe)(o("Music","get name of source 1"),h.orElse(t=>(console.error(t),h.right("Library"))));var Q=require("node:child_process"),U=require("node:util"),dt=(0,U.promisify)(Q.execFile);async function W(t,...e){let{stdout:r}=await dt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var b;async function w(){if(b)return b;let t=await W("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return b={major:e,minor:r,patch:s},b}var I=1e4,Tt=250;var J=t=>t>=14,kt=t=>t.trim().toLowerCase()==="true",yt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,Et=t=>J(t)?"favorited":"loved",ht=t=>`get ${Et(t)} of current track`,bt=(t,e)=>J(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,Y=t=>o("Music",ht(t));var j=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Tt)}))),O=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${I/1e3} seconds${e?` (last check error: ${yt(e)})`:""}.`),be=m({kind:'"not-running"'}),xe=m({kind:'"no-track"',playerState:"trackPlayerState"}),Se=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var P=(t,e,r,s)=>(0,n.pipe)(t(),a.map(kt),a.orElseW(i=>Date.now()-r>=I?a.left(O(e,i)):(0,n.pipe)(j,a.chainW(()=>P(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=I?a.left(O(e,s)):(0,n.pipe)(j,a.chainW(()=>P(t,e,r,s))))),G=t=>(0,n.pipe)(a.tryCatch(()=>w(),D.toError),a.chainW(e=>{let r=()=>Y(e.major);return(0,n.pipe)(o("Music",bt(e.major,t)),a.chainW(s=>(0,n.pipe)(P(r,t,Date.now()),a.map(()=>s))))})),ve=o("Music","reveal current track"),Me=(0,n.pipe)(a.tryCatch(()=>w(),D.toError),a.chainW(t=>Y(t.major)));var $e=G(!0),Re=G(!1),Ne=o("Music","get disliked of current track"),Ae=o("Music","set disliked of current track to true"),we=o("Music","set disliked of current track to false"),Ie=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(K,a.chain(e=>o("Music",`duplicate current track to library playlist "${T(e)}"`)))))),Pe=(0,n.pipe)(x.ask(),x.map(t=>o("Music",`set rating of current track to ${t*20}`))),De=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Fe=l(`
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
`);var M={};R(M,{getPlayerState:()=>Qt,next:()=>It,pause:()=>Nt,play:()=>At,position:()=>Kt,previous:()=>Pt,repeat:()=>jt,shuffle:()=>Bt,stop:()=>wt,togglePlay:()=>Dt,volume:()=>Vt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),d=c(require("fp-ts/TaskEither"));var v=require("@raycast/api"),$t=require("@raycast/api"),Rt=require("fp-ts/lib/function");var f={};R(f,{tap:()=>z,tapLeft:()=>X});var S=c(require("fp-ts/TaskEither"));g(f,require("fp-ts/TaskEither"));var z=t=>e=>S.map(r=>(t?.(r),r))(e),X=t=>e=>S.mapLeft(r=>(t?.(r),r))(e);var St=require("@raycast/api");var Mt=require("@raycast/api");var Z=(t,e)=>r=>Math.max(Math.min(r,e),t);var Nt=o("Music","pause"),At=o("Music","play"),wt=o("Music","stop"),It=o("Music","next track"),Pt=o("Music","previous track"),Dt=o("Music","playpause"),Ft=(0,u.pipe)(p.ask(),p.map(Z(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Lt=(0,u.pipe)(o("Music","get sound volume"),d.map(parseInt)),q=t=>(0,u.pipe)(l(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),d.map(Number)),tt=t=>(0,u.pipe)(l(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),d.map(Number)),Ct=(0,u.pipe)(o("Music","get shuffle enabled"),d.map(t=>t==="true")),_t=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),et=(t,e,r)=>(0,u.pipe)(l(`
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
    `),d.map(s=>s.trim()==="true")),Bt={get:Ct,set:_t,toggle:et("shuffle enabled","true","false")},Vt={set:Ft,get:Lt,decrease:(t=10)=>q(-t),increase:(t=10)=>q(t)},Kt={rewind:(t=15)=>tt(-t),fastForward:(t=15)=>tt(t)},Qt=(0,u.pipe)(o("Music","player state"),d.map(t=>t)),Ut=(0,u.pipe)(o("Music","get song repeat"),d.map(t=>t.trim()==="one"||t.trim()==="all")),Wt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),jt={get:Ut,set:Wt,toggle:et("song repeat","one","off")};var Ht=require("fp-ts/lib/function"),Jt=c(require("fp-ts/TaskEither"));var Xe=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var rt=require("fp-ts/lib/function"),$=c(require("fp-ts/TaskEither"));async function ot(t){let{volume:e}=t;if(e<0||e>100)throw new Error("Volume must be between 0 and 100.");return await(0,rt.pipe)(M.volume.set(e),$.map(()=>({message:`Volume set to ${e}`})),$.mapLeft(r=>({message:`Could not set volume: ${r}`})))()}
