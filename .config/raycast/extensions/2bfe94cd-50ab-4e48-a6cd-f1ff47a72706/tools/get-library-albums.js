"use strict";var mt=Object.create;var S=Object.defineProperty;var ft=Object.getOwnPropertyDescriptor;var dt=Object.getOwnPropertyNames;var gt=Object.getPrototypeOf,Tt=Object.prototype.hasOwnProperty;var M=(t,e)=>{for(var r in e)S(t,r,{get:e[r],enumerable:!0})},x=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of dt(e))!Tt.call(t,s)&&s!==r&&S(t,s,{get:()=>e[s],enumerable:!(i=ft(e,s))||i.enumerable});return t},k=(t,e,r)=>(x(t,e,"default"),r&&x(r,e,"default")),n=(t,e,r)=>(r=t!=null?mt(gt(t)):{},x(e||!t||!t.__esModule?S(r,"default",{value:t,enumerable:!0}):r,t)),yt=t=>x(S({},"__esModule",{value:!0}),t);var Gt={};M(Gt,{default:()=>pt});module.exports=yt(Gt);var b=require("fp-ts/lib/function"),y=n(require("fp-ts/TaskEither")),j=n(require("fp-ts/Option"));var $=require("fp-ts/function"),R=n(require("fp-ts/ReadonlyArray")),E=n(require("fp-ts/string"));var G=n(require("fp-ts/TaskEither")),z=require("@raycast/utils");var J=require("@raycast/api"),Y=t=>(J.environment.isDevelopment&&console.debug(t),t);function kt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>G.tryCatch(()=>(0,z.runAppleScript)(Y(t),[],{timeout:e}),r=>kt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),d=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),p=t=>Object.entries(t).reduce((e,[r,i],s)=>{let H=`"${s>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${H}`:H},""),F=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),v=7001;var X=()=>t=>(0,$.pipe)(t,E.trim,E.split(`
`),R.filter(e=>e.trim().length>0),R.map((0,$.flow)(E.trim,F())));var A=n(require("fp-ts/Option")),C=t=>typeof t=="string"&&t===""?A.none:A.fromNullable(t);var h={};M(h,{getAll:()=>Et,play:()=>bt,playMatching:()=>xt,search:()=>ht});var _=require("fp-ts/lib/function"),B=n(require("fp-ts/TaskEither"));var Et=l(`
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
				set output to output & ${p({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`),ht=t=>{let e=d(t),r=p({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"});return l(`
		set output to ""
		set albumList to {}
		tell application "Music"
			set results to (every track of library playlist 1 whose (album contains "${e}" or artist contains "${e}"))
			repeat with aTrack in results
				set albumName to the album of aTrack
				set trackCount to count (every track of library playlist 1 whose album is albumName)
				tell album of aTrack to if albumList does not contain it then
					set end of albumList to it
					set trackId to the id of aTrack
					set artistName to the artist of aTrack
					set output to output & ${r} & "
"
				end if
			end repeat
		end tell
		return output
	`)},bt=(t=!1)=>e=>(0,_.pipe)(g.setShuffle(t),B.chain(()=>l(`
			tell application "Music"
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				duplicate (every track of playlist 1 whose album contains "${e}") to playlist "Raycast DJ"
				play playlist "Raycast DJ"
			end tell
		`))),xt=(t=!1)=>({title:e,artist:r})=>{let i=d(e),s=d(r);return(0,_.pipe)(g.setShuffle(t),B.chain(()=>l(`
			tell application "Music"
				set albumTracks to (every track of library playlist 1 whose album is "${i}" and album artist is "${s}")
				if (count of albumTracks) = 0 then
					set albumTracks to (every track of library playlist 1 whose album is "${i}" and artist is "${s}")
				end if
				if (count of albumTracks) = 0 then error "Not found in library" number ${v}
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				-- Music accepts a direct (every track whose \u2026) query as the
				-- duplicate source, but not the same tracks held in a list
				-- variable, so copy them one at a time.
				repeat with aTrack in albumTracks
					duplicate aTrack to playlist "Raycast DJ"
				end repeat
				play playlist "Raycast DJ"
			end tell
		`)))};var W=n(require("fp-ts/Either")),c=require("fp-ts/function"),P=n(require("fp-ts/Reader")),a=n(require("fp-ts/TaskEither")),$t=require("ts-pattern");var g={};M(g,{activate:()=>St,getLibraryName:()=>V,setShuffle:()=>Mt});var O=require("fp-ts/lib/function"),N=n(require("fp-ts/Reader")),w=n(require("fp-ts/TaskEither"));var St=o("Music","activate"),Mt=(0,O.pipe)(N.ask(),N.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),V=(0,O.pipe)(o("Music","get name of source 1"),w.orElse(t=>(console.error(t),w.right("Library"))));var Z=require("node:child_process"),q=require("node:util"),vt=(0,q.promisify)(Z.execFile);async function tt(t,...e){let{stdout:r}=await vt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var I;async function K(){if(I)return I;let t=await tt("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return I={major:e,minor:r,patch:i},I}var Q=1e4,Rt=250;var at=t=>t>=14,At=t=>t.trim().toLowerCase()==="true",Nt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,wt=t=>at(t)?"favorited":"loved",It=t=>`get ${wt(t)} of current track`,Pt=(t,e)=>at(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,it=t=>o("Music",It(t));var et=(0,c.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Rt)}))),rt=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${Q/1e3} seconds${e?` (last check error: ${Nt(e)})`:""}.`),he=p({kind:'"not-running"'}),be=p({kind:'"no-track"',playerState:"trackPlayerState"}),xe=p({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var U=(t,e,r,i)=>(0,c.pipe)(t(),a.map(At),a.orElseW(s=>Date.now()-r>=Q?a.left(rt(e,s)):(0,c.pipe)(et,a.chainW(()=>U(t,e,r,s)))),a.chainW(s=>s===e?a.right(void 0):Date.now()-r>=Q?a.left(rt(e,i)):(0,c.pipe)(et,a.chainW(()=>U(t,e,r,i))))),st=t=>(0,c.pipe)(a.tryCatch(()=>K(),W.toError),a.chainW(e=>{let r=()=>it(e.major);return(0,c.pipe)(o("Music",Pt(e.major,t)),a.chainW(i=>(0,c.pipe)(U(r,t,Date.now()),a.map(()=>i))))})),Se=o("Music","reveal current track"),Me=(0,c.pipe)(a.tryCatch(()=>K(),W.toError),a.chainW(t=>it(t.major)));var ve=st(!0),$e=st(!1),Re=o("Music","get disliked of current track"),Ae=o("Music","set disliked of current track to true"),Ne=o("Music","set disliked of current track to false"),we=(0,c.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,c.pipe)(V,a.chain(e=>o("Music",`duplicate current track to library playlist "${d(e)}"`)))))),Ie=(0,c.pipe)(P.ask(),P.map(t=>o("Music",`set rating of current track to ${t*20}`))),Pe=(0,c.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var De=l(`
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
`);var f=require("fp-ts/function"),u=n(require("fp-ts/ReaderTaskEither")),T=n(require("fp-ts/TaskEither"));var L=require("@raycast/api"),_t=require("@raycast/api"),Bt=require("fp-ts/lib/function");var m={};M(m,{tap:()=>nt,tapLeft:()=>ct});var D=n(require("fp-ts/TaskEither"));k(m,require("fp-ts/TaskEither"));var nt=t=>e=>D.map(r=>(t?.(r),r))(e),ct=t=>e=>D.mapLeft(r=>(t?.(r),r))(e);var Lt=require("@raycast/api");var Ct=require("@raycast/api");var lt=(t,e)=>r=>Math.max(Math.min(r,e),t);var We=o("Music","pause"),je=o("Music","play"),He=o("Music","stop"),Je=o("Music","next track"),Ye=o("Music","previous track"),Ge=o("Music","playpause"),ze=(0,f.pipe)(u.ask(),u.map(lt(0,100)),u.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Xe=(0,f.pipe)(o("Music","get sound volume"),T.map(parseInt));var Ot=(0,f.pipe)(o("Music","get shuffle enabled"),T.map(t=>t==="true")),Vt=(0,f.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),ut=(t,e,r)=>(0,f.pipe)(l(`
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
    `),T.map(i=>i.trim()==="true")),Ze={get:Ot,set:Vt,toggle:ut("shuffle enabled","true","false")};var qe=(0,f.pipe)(o("Music","player state"),T.map(t=>t)),Kt=(0,f.pipe)(o("Music","get song repeat"),T.map(t=>t.trim()==="one"||t.trim()==="all")),Qt=(0,f.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),tr={get:Kt,set:Qt,toggle:ut("song repeat","one","off")};var jt=require("fp-ts/lib/function"),Ht=n(require("fp-ts/TaskEither"));var nr=p({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function pt(t){let e=t?.search?.trim(),r=e?(0,b.pipe)(e,h.search,y.map(i=>(0,b.pipe)(i,C,j.getOrElse(()=>"")))):h.getAll;return await(0,b.pipe)(r,y.map(X()),y.map(i=>(0,b.pipe)(i,C,j.getOrElse(()=>[]))),y.mapLeft(i=>{throw new Error(`Could not retrieve albums: ${i}`)}))()}
