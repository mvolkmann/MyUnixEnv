"use strict";var it=Object.create;var E=Object.defineProperty;var st=Object.getOwnPropertyDescriptor;var nt=Object.getOwnPropertyNames;var ct=Object.getPrototypeOf,lt=Object.prototype.hasOwnProperty;var h=(t,e)=>{for(var r in e)E(t,r,{get:e[r],enumerable:!0})},T=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of nt(e))!lt.call(t,s)&&s!==r&&E(t,s,{get:()=>e[s],enumerable:!(i=st(e,s))||i.enumerable});return t},k=(t,e,r)=>(T(t,e,"default"),r&&T(r,e,"default")),c=(t,e,r)=>(r=t!=null?it(ct(t)):{},T(e||!t||!t.__esModule?E(r,"default",{value:t,enumerable:!0}):r,t)),ut=t=>T(E({},"__esModule",{value:!0}),t);var Ot={};h(Ot,{default:()=>at});module.exports=ut(Ot);var rt=require("fp-ts/lib/function"),ot=c(require("fp-ts/TaskEither"));var mt=require("fp-ts/lib/function"),ft=c(require("fp-ts/TaskEither"));var K=c(require("fp-ts/TaskEither")),Q=require("@raycast/utils");var B=require("@raycast/api"),V=t=>(B.environment.isDevelopment&&console.debug(t),t);function pt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>K.tryCatch(()=>(0,Q.runAppleScript)(V(t),[],{timeout:e}),r=>pt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),p=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,i],s)=>{let _=`"${s>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${_}`:_},"");var b=7001;var Zt=l(`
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
`);var C=c(require("fp-ts/Either")),n=require("fp-ts/function"),v=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),Tt=require("ts-pattern");var g={};h(g,{activate:()=>gt,getLibraryName:()=>P,setShuffle:()=>yt});var w=require("fp-ts/lib/function"),x=c(require("fp-ts/Reader")),S=c(require("fp-ts/TaskEither"));var gt=o("Music","activate"),yt=(0,w.pipe)(x.ask(),x.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),P=(0,w.pipe)(o("Music","get name of source 1"),S.orElse(t=>(console.error(t),S.right("Library"))));var U=require("node:child_process"),W=require("node:util"),kt=(0,W.promisify)(U.execFile);async function j(t,...e){let{stdout:r}=await kt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var M;async function D(){if(M)return M;let t=await j("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return M={major:e,minor:r,patch:i},M}var F=1e4,Et=250;var Y=t=>t>=14,ht=t=>t.trim().toLowerCase()==="true",bt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,xt=t=>Y(t)?"favorited":"loved",St=t=>`get ${xt(t)} of current track`,Mt=(t,e)=>Y(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,G=t=>o("Music",St(t));var O=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Et)}))),H=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${F/1e3} seconds${e?` (last check error: ${bt(e)})`:""}.`),ge=m({kind:'"not-running"'}),ye=m({kind:'"no-track"',playerState:"trackPlayerState"}),ke=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var L=(t,e,r,i)=>(0,n.pipe)(t(),a.map(ht),a.orElseW(s=>Date.now()-r>=F?a.left(H(e,s)):(0,n.pipe)(O,a.chainW(()=>L(t,e,r,s)))),a.chainW(s=>s===e?a.right(void 0):Date.now()-r>=F?a.left(H(e,i)):(0,n.pipe)(O,a.chainW(()=>L(t,e,r,i))))),z=t=>(0,n.pipe)(a.tryCatch(()=>D(),C.toError),a.chainW(e=>{let r=()=>G(e.major);return(0,n.pipe)(o("Music",Mt(e.major,t)),a.chainW(i=>(0,n.pipe)(L(r,t,Date.now()),a.map(()=>i))))})),Te=o("Music","reveal current track"),Ee=(0,n.pipe)(a.tryCatch(()=>D(),C.toError),a.chainW(t=>G(t.major)));var he=z(!0),be=z(!1),xe=o("Music","get disliked of current track"),Se=o("Music","set disliked of current track to true"),Me=o("Music","set disliked of current track to false"),ve=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(P,a.chain(e=>o("Music",`duplicate current track to library playlist "${p(e)}"`)))))),$e=(0,n.pipe)(v.ask(),v.map(t=>o("Music",`set rating of current track to ${t*20}`))),Re=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ne=l(`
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
`);var d=require("fp-ts/function"),u=c(require("fp-ts/ReaderTaskEither")),y=c(require("fp-ts/TaskEither"));var R=require("@raycast/api"),At=require("@raycast/api"),It=require("fp-ts/lib/function");var f={};h(f,{tap:()=>X,tapLeft:()=>Z});var $=c(require("fp-ts/TaskEither"));k(f,require("fp-ts/TaskEither"));var X=t=>e=>$.map(r=>(t?.(r),r))(e),Z=t=>e=>$.mapLeft(r=>(t?.(r),r))(e);var $t=require("@raycast/api");var Nt=require("@raycast/api");var q=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ve=o("Music","pause"),Ke=o("Music","play"),Qe=o("Music","stop"),Ue=o("Music","next track"),We=o("Music","previous track"),je=o("Music","playpause"),Oe=(0,d.pipe)(u.ask(),u.map(q(0,100)),u.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),He=(0,d.pipe)(o("Music","get sound volume"),y.map(parseInt));var wt=(0,d.pipe)(o("Music","get shuffle enabled"),y.map(t=>t==="true")),Pt=(0,d.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),tt=(t,e,r)=>(0,d.pipe)(l(`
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
    `),y.map(i=>i.trim()==="true")),Je={get:wt,set:Pt,toggle:tt("shuffle enabled","true","false")};var Ye=(0,d.pipe)(o("Music","player state"),y.map(t=>t)),Dt=(0,d.pipe)(o("Music","get song repeat"),y.map(t=>t.trim()==="one"||t.trim()==="all")),Ft=(0,d.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Ge={get:Dt,set:Ft,toggle:tt("song repeat","one","off")};var I={};h(I,{getPlaylistId:()=>Qt,getPlaylists:()=>Ut,play:()=>Vt,playById:()=>Kt,playMatching:()=>Wt});var N=require("fp-ts/lib/function"),A=c(require("fp-ts/TaskEither"));var _t=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"}),Bt=t=>t==="all"?"":t,et=t=>{let e=`every ${Bt(t)} playlist`;return`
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
		set output to output & ${_t} & "
"
    end repeat
`},Vt=(t=!1)=>e=>(0,N.pipe)(g.setShuffle(t),A.chain(()=>o("Music",`play playlist "${p(e.trim())}"`))),Kt=(t=!1)=>e=>(0,N.pipe)(g.setShuffle(t),A.chain(()=>o("Music",`play (every playlist whose id is "${p(e)}")`))),Qt=t=>o("Music",`get id of playlist "${p(t)}"`),Ut=t=>l(`
	set output to ""
        tell application "Music"
			${t==="all"?et("all"):et(t)}
        end tell
	return output
`),Wt=(t=!1)=>({name:e,own:r})=>{let i=r?"user playlist":"subscription playlist";return(0,N.pipe)(g.setShuffle(t),A.chain(()=>l(`
	tell application "Music"
		set matches to (every ${i} whose name is "${p(e)}")
		if (count of matches) = 0 then error "Not found in library" number ${b}
		play (item 1 of matches)
	end tell
`)))};async function at(t){return await(0,rt.pipe)(I.playById(t.shuffle??!1)(t.playlistId),ot.match(e=>`Could not play the playlist: ${e}`,()=>"Playlist started successfully"))()}
