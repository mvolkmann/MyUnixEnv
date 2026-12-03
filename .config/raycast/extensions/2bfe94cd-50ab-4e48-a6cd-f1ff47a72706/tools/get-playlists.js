"use strict";var pt=Object.create;var h=Object.defineProperty;var mt=Object.getOwnPropertyDescriptor;var ft=Object.getOwnPropertyNames;var dt=Object.getPrototypeOf,gt=Object.prototype.hasOwnProperty;var b=(t,e)=>{for(var r in e)h(t,r,{get:e[r],enumerable:!0})},E=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of ft(e))!gt.call(t,n)&&n!==r&&h(t,n,{get:()=>e[n],enumerable:!(i=mt(e,n))||i.enumerable});return t},k=(t,e,r)=>(E(t,e,"default"),r&&E(r,e,"default")),s=(t,e,r)=>(r=t!=null?pt(dt(t)):{},E(e||!t||!t.__esModule?h(r,"default",{value:t,enumerable:!0}):r,t)),yt=t=>E(h({},"__esModule",{value:!0}),t);var Zt={};b(Zt,{default:()=>ut});module.exports=yt(Zt);var D=require("fp-ts/lib/function"),F=s(require("fp-ts/TaskEither")),lt=s(require("fp-ts/ReadonlyNonEmptyArray"));var S=require("fp-ts/function"),M=s(require("fp-ts/ReadonlyArray")),T=s(require("fp-ts/string"));var H=s(require("fp-ts/TaskEither")),J=require("@raycast/utils");var j=require("@raycast/api"),O=t=>(j.environment.isDevelopment&&console.debug(t),t);function kt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>H.tryCatch(()=>(0,J.runAppleScript)(O(t),[],{timeout:e}),r=>kt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),p=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,i],n)=>{let W=`"${n>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${W}`:W},""),C=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),x=7001;var Y=()=>t=>(0,S.pipe)(t,T.trim,T.split(`
`),M.filter(e=>e.trim().length>0),M.map((0,S.flow)(T.trim,C())));var Tt=require("fp-ts/lib/function"),Et=s(require("fp-ts/TaskEither"));var ne=l(`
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
`);var U=s(require("fp-ts/Either")),c=require("fp-ts/function"),A=s(require("fp-ts/Reader")),a=s(require("fp-ts/TaskEither")),Mt=require("ts-pattern");var g={};b(g,{activate:()=>bt,getLibraryName:()=>B,setShuffle:()=>xt});var _=require("fp-ts/lib/function"),v=s(require("fp-ts/Reader")),$=s(require("fp-ts/TaskEither"));var bt=o("Music","activate"),xt=(0,_.pipe)(v.ask(),v.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),B=(0,_.pipe)(o("Music","get name of source 1"),$.orElse(t=>(console.error(t),$.right("Library"))));var G=require("node:child_process"),z=require("node:util"),St=(0,z.promisify)(G.execFile);async function X(t,...e){let{stdout:r}=await St(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var R;async function K(){if(R)return R;let t=await X("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return R={major:e,minor:r,patch:i},R}var V=1e4,vt=250;var et=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Rt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,At=t=>et(t)?"favorited":"loved",Nt=t=>`get ${At(t)} of current track`,wt=(t,e)=>et(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,rt=t=>o("Music",Nt(t));var Z=(0,c.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,vt)}))),q=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${V/1e3} seconds${e?` (last check error: ${Rt(e)})`:""}.`),Se=m({kind:'"not-running"'}),Me=m({kind:'"no-track"',playerState:"trackPlayerState"}),ve=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var Q=(t,e,r,i)=>(0,c.pipe)(t(),a.map($t),a.orElseW(n=>Date.now()-r>=V?a.left(q(e,n)):(0,c.pipe)(Z,a.chainW(()=>Q(t,e,r,n)))),a.chainW(n=>n===e?a.right(void 0):Date.now()-r>=V?a.left(q(e,i)):(0,c.pipe)(Z,a.chainW(()=>Q(t,e,r,i))))),ot=t=>(0,c.pipe)(a.tryCatch(()=>K(),U.toError),a.chainW(e=>{let r=()=>rt(e.major);return(0,c.pipe)(o("Music",wt(e.major,t)),a.chainW(i=>(0,c.pipe)(Q(r,t,Date.now()),a.map(()=>i))))})),$e=o("Music","reveal current track"),Re=(0,c.pipe)(a.tryCatch(()=>K(),U.toError),a.chainW(t=>rt(t.major)));var Ae=ot(!0),Ne=ot(!1),we=o("Music","get disliked of current track"),Pe=o("Music","set disliked of current track to true"),Ie=o("Music","set disliked of current track to false"),Le=(0,c.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,c.pipe)(B,a.chain(e=>o("Music",`duplicate current track to library playlist "${p(e)}"`)))))),De=(0,c.pipe)(A.ask(),A.map(t=>o("Music",`set rating of current track to ${t*20}`))),Fe=(0,c.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ce=l(`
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
`);var d=require("fp-ts/function"),u=s(require("fp-ts/ReaderTaskEither")),y=s(require("fp-ts/TaskEither"));var w=require("@raycast/api"),Ft=require("@raycast/api"),Ct=require("fp-ts/lib/function");var f={};b(f,{tap:()=>at,tapLeft:()=>it});var N=s(require("fp-ts/TaskEither"));k(f,require("fp-ts/TaskEither"));var at=t=>e=>N.map(r=>(t?.(r),r))(e),it=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var It=require("@raycast/api");var Dt=require("@raycast/api");var st=(t,e)=>r=>Math.max(Math.min(r,e),t);var Je=o("Music","pause"),Ye=o("Music","play"),Ge=o("Music","stop"),ze=o("Music","next track"),Xe=o("Music","previous track"),Ze=o("Music","playpause"),qe=(0,d.pipe)(u.ask(),u.map(st(0,100)),u.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),tr=(0,d.pipe)(o("Music","get sound volume"),y.map(parseInt));var _t=(0,d.pipe)(o("Music","get shuffle enabled"),y.map(t=>t==="true")),Bt=(0,d.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),nt=(t,e,r)=>(0,d.pipe)(l(`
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
    `),y.map(i=>i.trim()==="true")),er={get:_t,set:Bt,toggle:nt("shuffle enabled","true","false")};var rr=(0,d.pipe)(o("Music","player state"),y.map(t=>t)),Kt=(0,d.pipe)(o("Music","get song repeat"),y.map(t=>t.trim()==="one"||t.trim()==="all")),Vt=(0,d.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),or={get:Kt,set:Vt,toggle:nt("song repeat","one","off")};var L={};b(L,{getPlaylistId:()=>Yt,getPlaylists:()=>Gt,play:()=>Ht,playById:()=>Jt,playMatching:()=>zt});var P=require("fp-ts/lib/function"),I=s(require("fp-ts/TaskEither"));var jt=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"}),Ot=t=>t==="all"?"":t,ct=t=>{let e=`every ${Ot(t)} playlist`;return`
	set pPlaylists to ${e}
	set pIds to the id of ${e}
	set pNames to the name of ${e}
	set pDurations to the duration of ${e}
	set pTimes to the time of ${e}
	set pKinds to the class of ${e}
	repeat with i from 1 to count of pIds
		set pId to item i of pIds
		set pName to item i of pNames
		set pDuration to item i of pDurations
		set pCount to count (tracks of item i of pPlaylists)
		set pTime to item i of pTimes
		set pKind to item i of pKinds
		set output to output & ${jt} & "
"
    end repeat
`},Ht=(t=!1)=>e=>(0,P.pipe)(g.setShuffle(t),I.chain(()=>o("Music",`play playlist "${p(e.trim())}"`))),Jt=(t=!1)=>e=>(0,P.pipe)(g.setShuffle(t),I.chain(()=>o("Music",`play (every playlist whose id is "${p(e)}")`))),Yt=t=>o("Music",`get id of playlist "${p(t)}"`),Gt=t=>l(`
	set output to ""
        tell application "Music"
			${t==="all"?ct("all"):ct(t)}
        end tell
	return output
`),zt=(t=!1)=>({name:e,own:r})=>{let i=r?"user playlist":"subscription playlist";return(0,P.pipe)(g.setShuffle(t),I.chain(()=>l(`
	tell application "Music"
		set matches to (every ${i} whose name is "${p(e)}")
		if (count of matches) = 0 then error "Not found in library" number ${x}
		play (item 1 of matches)
	end tell
`)))};async function ut(t){let e=t.kind??"all";return await(0,D.pipe)(L.getPlaylists(e),F.mapLeft(r=>{throw new Error(`Failed to get playlists: ${r}`)}),F.map((0,D.flow)(Y(),r=>lt.groupBy(i=>i.kind?.split(" ")?.[0]??"Other")(r))))()}
