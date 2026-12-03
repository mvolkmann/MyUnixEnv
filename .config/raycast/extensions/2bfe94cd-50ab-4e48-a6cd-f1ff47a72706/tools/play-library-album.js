"use strict";var ut=Object.create;var E=Object.defineProperty;var pt=Object.getOwnPropertyDescriptor;var mt=Object.getOwnPropertyNames;var ft=Object.getPrototypeOf,dt=Object.prototype.hasOwnProperty;var b=(t,e)=>{for(var r in e)E(t,r,{get:e[r],enumerable:!0})},h=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of mt(e))!dt.call(t,i)&&i!==r&&E(t,i,{get:()=>e[i],enumerable:!(s=pt(e,i))||s.enumerable});return t},T=(t,e,r)=>(h(t,e,"default"),r&&h(r,e,"default")),l=(t,e,r)=>(r=t!=null?ut(ft(t)):{},h(e||!t||!t.__esModule?E(r,"default",{value:t,enumerable:!0}):r,t)),gt=t=>h(E({},"__esModule",{value:!0}),t);var Ht={};b(Ht,{default:()=>lt});module.exports=gt(Ht);var ct=require("fp-ts/lib/function");var S={};b(S,{getAll:()=>kt,play:()=>ht,playMatching:()=>Et,search:()=>Tt});var w=require("fp-ts/lib/function"),I=l(require("fp-ts/TaskEither"));var O=l(require("fp-ts/TaskEither")),j=require("@raycast/utils");var W=require("@raycast/api"),Q=t=>(W.environment.isDevelopment&&console.debug(t),t);function yt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var c=(t,e=1e4)=>O.tryCatch(()=>(0,j.runAppleScript)(Q(t),[],{timeout:e}),r=>yt(r,t)),o=(t,e)=>c(`tell application "${t}" to ${e}`),d=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),p=t=>Object.entries(t).reduce((e,[r,s],i)=>{let U=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${U}`:U},"");var x=7001;var kt=c(`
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
`),Tt=t=>{let e=d(t),r=p({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"});return c(`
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
	`)},ht=(t=!1)=>e=>(0,w.pipe)(y.setShuffle(t),I.chain(()=>c(`
			tell application "Music"
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				duplicate (every track of playlist 1 whose album contains "${e}") to playlist "Raycast DJ"
				play playlist "Raycast DJ"
			end tell
		`))),Et=(t=!1)=>({title:e,artist:r})=>{let s=d(e),i=d(r);return(0,w.pipe)(y.setShuffle(t),I.chain(()=>c(`
			tell application "Music"
				set albumTracks to (every track of library playlist 1 whose album is "${s}" and album artist is "${i}")
				if (count of albumTracks) = 0 then
					set albumTracks to (every track of library playlist 1 whose album is "${s}" and artist is "${i}")
				end if
				if (count of albumTracks) = 0 then error "Not found in library" number ${x}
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
		`)))};var _=l(require("fp-ts/Either")),n=require("fp-ts/function"),R=l(require("fp-ts/Reader")),a=l(require("fp-ts/TaskEither")),Mt=require("ts-pattern");var y={};b(y,{activate:()=>bt,getLibraryName:()=>D,setShuffle:()=>xt});var P=require("fp-ts/lib/function"),M=l(require("fp-ts/Reader")),v=l(require("fp-ts/TaskEither"));var bt=o("Music","activate"),xt=(0,P.pipe)(M.ask(),M.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),D=(0,P.pipe)(o("Music","get name of source 1"),v.orElse(t=>(console.error(t),v.right("Library"))));var H=require("node:child_process"),J=require("node:util"),St=(0,J.promisify)(H.execFile);async function Y(t,...e){let{stdout:r}=await St(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var $;async function F(){if($)return $;let t=await Y("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return $={major:e,minor:r,patch:s},$}var L=1e4,vt=250;var Z=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Rt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,Nt=t=>Z(t)?"favorited":"loved",At=t=>`get ${Nt(t)} of current track`,wt=(t,e)=>Z(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,q=t=>o("Music",At(t));var G=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,vt)}))),z=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${L/1e3} seconds${e?` (last check error: ${Rt(e)})`:""}.`),ge=p({kind:'"not-running"'}),ye=p({kind:'"no-track"',playerState:"trackPlayerState"}),ke=p({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var C=(t,e,r,s)=>(0,n.pipe)(t(),a.map($t),a.orElseW(i=>Date.now()-r>=L?a.left(z(e,i)):(0,n.pipe)(G,a.chainW(()=>C(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=L?a.left(z(e,s)):(0,n.pipe)(G,a.chainW(()=>C(t,e,r,s))))),tt=t=>(0,n.pipe)(a.tryCatch(()=>F(),_.toError),a.chainW(e=>{let r=()=>q(e.major);return(0,n.pipe)(o("Music",wt(e.major,t)),a.chainW(s=>(0,n.pipe)(C(r,t,Date.now()),a.map(()=>s))))})),Te=o("Music","reveal current track"),he=(0,n.pipe)(a.tryCatch(()=>F(),_.toError),a.chainW(t=>q(t.major)));var Ee=tt(!0),be=tt(!1),xe=o("Music","get disliked of current track"),Se=o("Music","set disliked of current track to true"),Me=o("Music","set disliked of current track to false"),ve=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(D,a.chain(e=>o("Music",`duplicate current track to library playlist "${d(e)}"`)))))),$e=(0,n.pipe)(R.ask(),R.map(t=>o("Music",`set rating of current track to ${t*20}`))),Re=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ne=c(`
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
`);var f=require("fp-ts/function"),u=l(require("fp-ts/ReaderTaskEither")),k=l(require("fp-ts/TaskEither"));var g=require("@raycast/api"),ot=require("@raycast/api"),at=require("fp-ts/lib/function");var m={};b(m,{tap:()=>B,tapLeft:()=>A});var N=l(require("fp-ts/TaskEither"));T(m,require("fp-ts/TaskEither"));var B=t=>e=>N.map(r=>(t?.(r),r))(e),A=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var et=require("@raycast/api"),Pt=()=>(0,et.getPreferenceValues)();function V(){let{disableHUD:t=!1}=Pt();return t}var rt=require("@raycast/api");var K=t=>V()?Promise.resolve():(0,rt.showHUD)(t);var Dt=()=>ot.environment.commandMode=="menu-bar",Ft={is:t=>"shortMessage"in t};function Lt(t){let e=Ft.is(t)?t.shortMessage:t.message;if(Dt()){K(`Error: ${e}`);return}(0,g.showToast)({title:"Error",message:e,style:g.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>g.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,g.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await K("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function it(t,e){let r=typeof e=="string"?()=>{}:e,s=typeof t=="string"?()=>{}:t;return i=>(0,at.pipe)(i,B(r),A(s),A(console.error),m.mapLeft(Lt))}var st=(t,e)=>r=>Math.max(Math.min(r,e),t);var Be=o("Music","pause"),Ve=o("Music","play"),Ke=o("Music","stop"),Ue=o("Music","next track"),We=o("Music","previous track"),Qe=o("Music","playpause"),Oe=(0,f.pipe)(u.ask(),u.map(st(0,100)),u.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),je=(0,f.pipe)(o("Music","get sound volume"),k.map(parseInt));var Ct=(0,f.pipe)(o("Music","get shuffle enabled"),k.map(t=>t==="true")),_t=(0,f.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),nt=(t,e,r)=>(0,f.pipe)(c(`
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
    `),k.map(s=>s.trim()==="true")),He={get:Ct,set:_t,toggle:nt("shuffle enabled","true","false")};var Je=(0,f.pipe)(o("Music","player state"),k.map(t=>t)),Bt=(0,f.pipe)(o("Music","get song repeat"),k.map(t=>t.trim()==="one"||t.trim()==="all")),Vt=(0,f.pipe)(u.ask(),u.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Ye={get:Bt,set:Vt,toggle:nt("song repeat","one","off")};var Wt=require("fp-ts/lib/function"),Qt=l(require("fp-ts/TaskEither"));var er=p({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function lt(t){let{album:e,shuffle:r=!1}=t;return await(0,ct.pipe)(e,S.play(r),it("Operation failed",`Now playing album "${e}"${r?" in shuffle mode":""}`))()}
