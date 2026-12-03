"use strict";var ct=Object.create;var h=Object.defineProperty;var lt=Object.getOwnPropertyDescriptor;var ut=Object.getOwnPropertyNames;var pt=Object.getPrototypeOf,mt=Object.prototype.hasOwnProperty;var A=(t,e)=>{for(var r in e)h(t,r,{get:e[r],enumerable:!0})},E=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ut(e))!mt.call(t,i)&&i!==r&&h(t,i,{get:()=>e[i],enumerable:!(s=lt(e,i))||s.enumerable});return t},y=(t,e,r)=>(E(t,e,"default"),r&&E(r,e,"default")),l=(t,e,r)=>(r=t!=null?ct(pt(t)):{},E(e||!t||!t.__esModule?h(r,"default",{value:t,enumerable:!0}):r,t)),ft=t=>E(h({},"__esModule",{value:!0}),t);var Ot={};A(Ot,{default:()=>nt});module.exports=ft(Ot);var st=require("fp-ts/lib/function");var gt=require("fp-ts/lib/function"),kt=l(require("fp-ts/TaskEither"));var U=l(require("fp-ts/TaskEither")),W=require("@raycast/utils");var V=require("@raycast/api"),K=t=>(V.environment.isDevelopment&&console.debug(t),t);function dt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var n=(t,e=1e4)=>U.tryCatch(()=>(0,W.runAppleScript)(K(t),[],{timeout:e}),r=>dt(r,t)),o=(t,e)=>n(`tell application "${t}" to ${e}`),u=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,s],i)=>{let T=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${T}`:T},"");var b=7001;var Zt=n(`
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
`);var L=l(require("fp-ts/Either")),c=require("fp-ts/function"),v=l(require("fp-ts/Reader")),a=l(require("fp-ts/TaskEither")),Et=require("ts-pattern");var w=require("fp-ts/lib/function"),x=l(require("fp-ts/Reader")),S=l(require("fp-ts/TaskEither"));var te=o("Music","activate"),ee=(0,w.pipe)(x.ask(),x.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),Q=(0,w.pipe)(o("Music","get name of source 1"),S.orElse(t=>(console.error(t),S.right("Library"))));var j=require("node:child_process"),O=require("node:util"),Tt=(0,O.promisify)(j.execFile);async function H(t,...e){let{stdout:r}=await Tt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var M;async function P(){if(M)return M;let t=await H("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return M={major:e,minor:r,patch:s},M}var D=1e4,ht=250;var z=t=>t>=14,bt=t=>t.trim().toLowerCase()==="true",xt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,St=t=>z(t)?"favorited":"loved",Mt=t=>`get ${St(t)} of current track`,vt=(t,e)=>z(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,X=t=>o("Music",Mt(t));var J=(0,c.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,ht)}))),Y=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${xt(e)})`:""}.`),ye=m({kind:'"not-running"'}),Te=m({kind:'"no-track"',playerState:"trackPlayerState"}),Ee=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var F=(t,e,r,s)=>(0,c.pipe)(t(),a.map(bt),a.orElseW(i=>Date.now()-r>=D?a.left(Y(e,i)):(0,c.pipe)(J,a.chainW(()=>F(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=D?a.left(Y(e,s)):(0,c.pipe)(J,a.chainW(()=>F(t,e,r,s))))),Z=t=>(0,c.pipe)(a.tryCatch(()=>P(),L.toError),a.chainW(e=>{let r=()=>X(e.major);return(0,c.pipe)(o("Music",vt(e.major,t)),a.chainW(s=>(0,c.pipe)(F(r,t,Date.now()),a.map(()=>s))))})),he=o("Music","reveal current track"),be=(0,c.pipe)(a.tryCatch(()=>P(),L.toError),a.chainW(t=>X(t.major)));var xe=Z(!0),Se=Z(!1),Me=o("Music","get disliked of current track"),ve=o("Music","set disliked of current track to true"),$e=o("Music","set disliked of current track to false"),Re=(0,c.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,c.pipe)(Q,a.chain(e=>o("Music",`duplicate current track to library playlist "${u(e)}"`)))))),Ne=(0,c.pipe)(v.ask(),v.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ae=(0,c.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ie=n(`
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
`);var d=require("fp-ts/function"),p=l(require("fp-ts/ReaderTaskEither")),k=l(require("fp-ts/TaskEither"));var g=require("@raycast/api"),et=require("@raycast/api"),rt=require("fp-ts/lib/function");var f={};A(f,{tap:()=>C,tapLeft:()=>R});var $=l(require("fp-ts/TaskEither"));y(f,require("fp-ts/TaskEither"));var C=t=>e=>$.map(r=>(t?.(r),r))(e),R=t=>e=>$.mapLeft(r=>(t?.(r),r))(e);var q=require("@raycast/api"),Rt=()=>(0,q.getPreferenceValues)();function _(){let{disableHUD:t=!1}=Rt();return t}var tt=require("@raycast/api");var B=t=>_()?Promise.resolve():(0,tt.showHUD)(t);var Nt=()=>et.environment.commandMode=="menu-bar",At={is:t=>"shortMessage"in t};function It(t){let e=At.is(t)?t.shortMessage:t.message;if(Nt()){B(`Error: ${e}`);return}(0,g.showToast)({title:"Error",message:e,style:g.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>g.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,g.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await B("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function ot(t,e){let r=typeof e=="string"?()=>{}:e,s=typeof t=="string"?()=>{}:t;return i=>(0,rt.pipe)(i,C(r),R(s),R(console.error),f.mapLeft(It))}var at=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ke=o("Music","pause"),Ue=o("Music","play"),We=o("Music","stop"),Qe=o("Music","next track"),je=o("Music","previous track"),Oe=o("Music","playpause"),He=(0,d.pipe)(p.ask(),p.map(at(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Je=(0,d.pipe)(o("Music","get sound volume"),k.map(parseInt));var wt=(0,d.pipe)(o("Music","get shuffle enabled"),k.map(t=>t==="true")),Pt=(0,d.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),it=(t,e,r)=>(0,d.pipe)(n(`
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
    `),k.map(s=>s.trim()==="true")),Ye={get:wt,set:Pt,toggle:it("shuffle enabled","true","false")};var Ge=(0,d.pipe)(o("Music","player state"),k.map(t=>t)),Dt=(0,d.pipe)(o("Music","get song repeat"),k.map(t=>t.trim()==="one"||t.trim()==="all")),Ft=(0,d.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),ze={get:Dt,set:Ft,toggle:it("song repeat","one","off")};var N={};A(N,{getAll:()=>_t,play:()=>Bt,playById:()=>Vt,playMatching:()=>Kt,search:()=>Ct});var Ct=t=>{let e=m({id:"trackId",name:"trackName",artist:"artistName",album:"albumName",duration:"trackDuration"});return n(`
		set output to ""
			tell application "Music"
				set results to (search (library playlist 1) for "${u(t)}")
				repeat with selectedTrack in results
					set trackId to the id of selectedTrack
					set trackName to the name of selectedTrack
					set albumName to the album of selectedTrack
					set artistName to the artist of selectedTrack
					set trackDuration to the duration of selectedTrack
					set output to output & ${e} & "
"
				end repeat
			end tell
		return output
	`)},_t=()=>n(`
    set output to ""
    tell application "Music"
      set results to (every track of (library playlist 1))
      repeat with selectedTrack in results
        set trackId to the id of selectedTrack
        set trackName to the name of selectedTrack
        set albumName to the album of selectedTrack
        set artistName to the artist of selectedTrack
        set trackDuration to the duration of selectedTrack
        set output to output & "id=" & trackId & "$BREAKname=" & trackName & "$BREAKartist=" & artistName & "$BREAKalbum=" & albumName & "$BREAKduration=" & trackDuration & "
"
      end repeat
    end tell
    return output
  `),Bt=t=>o("Music",`play track "${u(t)}" of playlist 1`),Vt=t=>n(`
	tell application "Music"
		play (every track whose id is "${u(t)}")
	end tell
`),Kt=({title:t,artist:e,album:r})=>{let s=u(t),i=u(e),T=u(r);return n(`
	tell application "Music"
		set matches to (every track of library playlist 1 whose name is "${s}" and artist is "${i}" and album is "${T}")
		if (count of matches) = 0 then
			set matches to (every track of library playlist 1 whose name is "${s}" and artist is "${i}")
		end if
		if (count of matches) = 0 then error "Not found in library" number ${b}
		play (item 1 of matches)
	end tell
`)};var Ut=require("fp-ts/lib/function"),Wt=l(require("fp-ts/TaskEither"));var or=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function nt(t){let{trackId:e,trackName:r}=t;return await(0,st.pipe)(e,N.playById,ot(`Could not play this track ${r}`,`Now playing track "${r}"`))()}
