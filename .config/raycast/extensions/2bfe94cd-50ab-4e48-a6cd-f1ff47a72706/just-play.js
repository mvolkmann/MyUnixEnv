"use strict";var gt=Object.create;var x=Object.defineProperty;var Tt=Object.getOwnPropertyDescriptor;var kt=Object.getOwnPropertyNames;var yt=Object.getPrototypeOf,ht=Object.prototype.hasOwnProperty;var D=(t,e)=>{for(var r in e)x(t,r,{get:e[r],enumerable:!0})},b=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kt(e))!ht.call(t,s)&&s!==r&&x(t,s,{get:()=>e[s],enumerable:!(i=Tt(e,s))||i.enumerable});return t},y=(t,e,r)=>(b(t,e,"default"),r&&b(r,e,"default")),c=(t,e,r)=>(r=t!=null?gt(yt(t)):{},b(e||!t||!t.__esModule?x(r,"default",{value:t,enumerable:!0}):r,t)),Et=t=>b(x({},"__esModule",{value:!0}),t);var Zt={};D(Zt,{default:()=>Xt});module.exports=Et(Zt);var ft=require("@raycast/api"),U=require("fp-ts/lib/function"),T=c(require("fp-ts/TaskEither"));var M=require("fp-ts/function"),v=c(require("fp-ts/ReadonlyArray")),h=c(require("fp-ts/string"));var J=c(require("fp-ts/TaskEither")),H=require("@raycast/utils");var j=require("@raycast/api"),O=t=>(j.environment.isDevelopment&&console.debug(t),t);function bt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>J.tryCatch(()=>(0,H.runAppleScript)(O(t),[],{timeout:e}),r=>bt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),p=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,i],s)=>{let n=`"${s>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${n}`:n},""),L=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),S=7001;var Y=()=>t=>(0,M.pipe)(t,h.trim,h.split(`
`),v.filter(e=>e.trim().length>0),v.map((0,M.flow)(h.trim,L())));var G=t=>t.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().trim();function F(t,e){let r=G(t);return r===e?4:r.startsWith(e)?3:r.includes(e)?2:e.split(/\s+/).every(i=>r.includes(i))?1:0}function z(t,e){let r=Y()(t),i=G(e);if(!i)return r;let s=n=>F(n.name,i)*100+F(n.artist,i)*10+F(n.album,i);return r.map(n=>({track:n,score:s(n)})).sort((n,dt)=>dt.score-n.score).map(({track:n})=>n)}var xt=require("fp-ts/lib/function"),St=c(require("fp-ts/TaskEither"));var le=l(`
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
`);var W=c(require("fp-ts/Either")),u=require("fp-ts/function"),N=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),$t=require("ts-pattern");var _=require("fp-ts/lib/function"),$=c(require("fp-ts/Reader")),R=c(require("fp-ts/TaskEither"));var pe=o("Music","activate"),me=(0,_.pipe)($.ask(),$.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),X=(0,_.pipe)(o("Music","get name of source 1"),R.orElse(t=>(console.error(t),R.right("Library"))));var Z=require("node:child_process"),q=require("node:util"),vt=(0,q.promisify)(Z.execFile);async function tt(t,...e){let{stdout:r}=await vt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var A;async function B(){if(A)return A;let t=await tt("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return A={major:e,minor:r,patch:i},A}var V=1e4,Rt=250;var at=t=>t>=14,At=t=>t.trim().toLowerCase()==="true",Nt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,wt=t=>at(t)?"favorited":"loved",It=t=>`get ${wt(t)} of current track`,Pt=(t,e)=>at(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,it=t=>o("Music",It(t));var et=(0,u.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Rt)}))),rt=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${V/1e3} seconds${e?` (last check error: ${Nt(e)})`:""}.`),Re=f({kind:'"not-running"'}),Ae=f({kind:'"no-track"',playerState:"trackPlayerState"}),Ne=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var K=(t,e,r,i)=>(0,u.pipe)(t(),a.map(At),a.orElseW(s=>Date.now()-r>=V?a.left(rt(e,s)):(0,u.pipe)(et,a.chainW(()=>K(t,e,r,s)))),a.chainW(s=>s===e?a.right(void 0):Date.now()-r>=V?a.left(rt(e,i)):(0,u.pipe)(et,a.chainW(()=>K(t,e,r,i))))),st=t=>(0,u.pipe)(a.tryCatch(()=>B(),W.toError),a.chainW(e=>{let r=()=>it(e.major);return(0,u.pipe)(o("Music",Pt(e.major,t)),a.chainW(i=>(0,u.pipe)(K(r,t,Date.now()),a.map(()=>i))))})),we=o("Music","reveal current track"),Ie=(0,u.pipe)(a.tryCatch(()=>B(),W.toError),a.chainW(t=>it(t.major)));var Pe=st(!0),De=st(!1),Le=o("Music","get disliked of current track"),Fe=o("Music","set disliked of current track to true"),Ce=o("Music","set disliked of current track to false"),_e=(0,u.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,u.pipe)(X,a.chain(e=>o("Music",`duplicate current track to library playlist "${p(e)}"`)))))),Be=(0,u.pipe)(N.ask(),N.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ve=(0,u.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ke=l(`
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
`);var g=require("fp-ts/function"),m=c(require("fp-ts/ReaderTaskEither")),k=c(require("fp-ts/TaskEither"));var P=require("@raycast/api"),Ft=require("@raycast/api"),Ct=require("fp-ts/lib/function");var d={};D(d,{tap:()=>nt,tapLeft:()=>ct});var w=c(require("fp-ts/TaskEither"));y(d,require("fp-ts/TaskEither"));var nt=t=>e=>w.map(r=>(t?.(r),r))(e),ct=t=>e=>w.mapLeft(r=>(t?.(r),r))(e);var lt=require("@raycast/api"),Lt=()=>(0,lt.getPreferenceValues)();function Q(){let{disableHUD:t=!1}=Lt();return t}var ut=require("@raycast/api");var I=t=>Q()?Promise.resolve():(0,ut.showHUD)(t);var pt=(t,e)=>r=>Math.max(Math.min(r,e),t);var ze=o("Music","pause"),Xe=o("Music","play"),Ze=o("Music","stop"),qe=o("Music","next track"),tr=o("Music","previous track"),er=o("Music","playpause"),rr=(0,g.pipe)(m.ask(),m.map(pt(0,100)),m.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),or=(0,g.pipe)(o("Music","get sound volume"),k.map(parseInt));var _t=(0,g.pipe)(o("Music","get shuffle enabled"),k.map(t=>t==="true")),Bt=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),mt=(t,e,r)=>(0,g.pipe)(l(`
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
    `),k.map(i=>i.trim()==="true")),ar={get:_t,set:Bt,toggle:mt("shuffle enabled","true","false")};var ir=(0,g.pipe)(o("Music","player state"),k.map(t=>t)),Vt=(0,g.pipe)(o("Music","get song repeat"),k.map(t=>t.trim()==="one"||t.trim()==="all")),Kt=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),sr={get:Vt,set:Kt,toggle:mt("song repeat","one","off")};var E={};D(E,{getAll:()=>Ut,play:()=>jt,playById:()=>Ot,playMatching:()=>Jt,search:()=>Qt});var Qt=t=>{let e=f({id:"trackId",name:"trackName",artist:"artistName",album:"albumName",duration:"trackDuration"});return l(`
		set output to ""
			tell application "Music"
				set results to (search (library playlist 1) for "${p(t)}")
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
	`)},Ut=()=>l(`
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
  `),jt=t=>o("Music",`play track "${p(t)}" of playlist 1`),Ot=t=>l(`
	tell application "Music"
		play (every track whose id is "${p(t)}")
	end tell
`),Jt=({title:t,artist:e,album:r})=>{let i=p(t),s=p(e),n=p(r);return l(`
	tell application "Music"
		set matches to (every track of library playlist 1 whose name is "${i}" and artist is "${s}" and album is "${n}")
		if (count of matches) = 0 then
			set matches to (every track of library playlist 1 whose name is "${i}" and artist is "${s}")
		end if
		if (count of matches) = 0 then error "Not found in library" number ${S}
		play (item 1 of matches)
	end tell
`)};var Ht=require("fp-ts/lib/function"),Yt=c(require("fp-ts/TaskEither"));var fr=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var Xt=async t=>{let{query:e}=t.arguments;await(0,ft.closeMainWindow)(),await(0,U.pipe)(E.search(e),T.chainW(r=>{let s=z(r,e)[0];return s?.id?(0,U.pipe)(E.playById(s.id),T.map(()=>s)):T.left(new Error(`No results for "${e}"`))}),T.match(r=>I(r.message),r=>I(`Playing ${r.name} by ${r.artist}`)))()};
