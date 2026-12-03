"use strict";var dt=Object.create;var S=Object.defineProperty;var gt=Object.getOwnPropertyDescriptor;var Tt=Object.getOwnPropertyNames;var kt=Object.getPrototypeOf,yt=Object.prototype.hasOwnProperty;var F=(t,e)=>{for(var r in e)S(t,r,{get:e[r],enumerable:!0})},x=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Tt(e))!yt.call(t,s)&&s!==r&&S(t,s,{get:()=>e[s],enumerable:!(o=gt(e,s))||o.enumerable});return t},y=(t,e,r)=>(x(t,e,"default"),r&&x(r,e,"default")),n=(t,e,r)=>(r=t!=null?dt(kt(t)):{},x(e||!t||!t.__esModule?S(r,"default",{value:t,enumerable:!0}):r,t)),Et=t=>x(S({},"__esModule",{value:!0}),t);var Zt={};F(Zt,{default:()=>mt});module.exports=Et(Zt);var b=require("fp-ts/lib/function"),k=n(require("fp-ts/TaskEither")),j=n(require("fp-ts/Option"));var v=require("fp-ts/function"),R=n(require("fp-ts/ReadonlyArray")),E=n(require("fp-ts/string"));var Y=n(require("fp-ts/TaskEither")),G=require("@raycast/utils");var H=require("@raycast/api"),J=t=>(H.environment.isDevelopment&&console.debug(t),t);function ht(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>Y.tryCatch(()=>(0,G.runAppleScript)(J(t),[],{timeout:e}),r=>ht(r,t)),a=(t,e)=>l(`tell application "${t}" to ${e}`),p=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,o],s)=>{let c=`"${s>0?"$BREAK":""}${r}=" & ${o}`;return e?`${e} & ${c}`:c},""),C=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),M=7001;var $=()=>t=>(0,v.pipe)(t,E.trim,E.split(`
`),R.filter(e=>e.trim().length>0),R.map((0,v.flow)(E.trim,C())));var z=t=>t.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().trim();function _(t,e){let r=z(t);return r===e?4:r.startsWith(e)?3:r.includes(e)?2:e.split(/\s+/).every(o=>r.includes(o))?1:0}function X(t,e){let r=$()(t),o=z(e);if(!o)return r;let s=c=>_(c.name,o)*100+_(c.artist,o)*10+_(c.album,o);return r.map(c=>({track:c,score:s(c)})).sort((c,ft)=>ft.score-c.score).map(({track:c})=>c)}var N=n(require("fp-ts/Option")),B=t=>typeof t=="string"&&t===""?N.none:N.fromNullable(t);var bt=require("fp-ts/lib/function"),xt=n(require("fp-ts/TaskEither"));var ue=l(`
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
`);var U=n(require("fp-ts/Either")),u=require("fp-ts/function"),P=n(require("fp-ts/Reader")),i=n(require("fp-ts/TaskEither")),vt=require("ts-pattern");var V=require("fp-ts/lib/function"),A=n(require("fp-ts/Reader")),w=n(require("fp-ts/TaskEither"));var me=a("Music","activate"),fe=(0,V.pipe)(A.ask(),A.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),Z=(0,V.pipe)(a("Music","get name of source 1"),w.orElse(t=>(console.error(t),w.right("Library"))));var q=require("node:child_process"),tt=require("node:util"),Mt=(0,tt.promisify)(q.execFile);async function et(t,...e){let{stdout:r}=await Mt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var I;async function K(){if(I)return I;let t=await et("sw_vers","-productVersion"),[e=0,r=0,o=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return I={major:e,minor:r,patch:o},I}var Q=1e4,Rt=250;var it=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Nt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,At=t=>it(t)?"favorited":"loved",wt=t=>`get ${At(t)} of current track`,It=(t,e)=>it(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,st=t=>a("Music",wt(t));var rt=(0,u.pipe)(i.right(void 0),i.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Rt)}))),ot=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${Q/1e3} seconds${e?` (last check error: ${Nt(e)})`:""}.`),Ne=f({kind:'"not-running"'}),Ae=f({kind:'"no-track"',playerState:"trackPlayerState"}),we=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var W=(t,e,r,o)=>(0,u.pipe)(t(),i.map($t),i.orElseW(s=>Date.now()-r>=Q?i.left(ot(e,s)):(0,u.pipe)(rt,i.chainW(()=>W(t,e,r,s)))),i.chainW(s=>s===e?i.right(void 0):Date.now()-r>=Q?i.left(ot(e,o)):(0,u.pipe)(rt,i.chainW(()=>W(t,e,r,o))))),nt=t=>(0,u.pipe)(i.tryCatch(()=>K(),U.toError),i.chainW(e=>{let r=()=>st(e.major);return(0,u.pipe)(a("Music",It(e.major,t)),i.chainW(o=>(0,u.pipe)(W(r,t,Date.now()),i.map(()=>o))))})),Ie=a("Music","reveal current track"),Pe=(0,u.pipe)(i.tryCatch(()=>K(),U.toError),i.chainW(t=>st(t.major)));var De=nt(!0),Le=nt(!1),Fe=a("Music","get disliked of current track"),Ce=a("Music","set disliked of current track to true"),_e=a("Music","set disliked of current track to false"),Be=(0,u.pipe)(a("Music","duplicate current track to source 1"),i.orElse(t=>(console.error(t),(0,u.pipe)(Z,i.chain(e=>a("Music",`duplicate current track to library playlist "${p(e)}"`)))))),Oe=(0,u.pipe)(P.ask(),P.map(t=>a("Music",`set rating of current track to ${t*20}`))),Ve=(0,u.pipe)(a("Music","get rating of current track"),i.map(t=>parseInt(t)),i.map(t=>Math.round(t/20)));var Ke=l(`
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
`);var g=require("fp-ts/function"),m=n(require("fp-ts/ReaderTaskEither")),T=n(require("fp-ts/TaskEither"));var L=require("@raycast/api"),Ct=require("@raycast/api"),_t=require("fp-ts/lib/function");var d={};F(d,{tap:()=>ct,tapLeft:()=>lt});var D=n(require("fp-ts/TaskEither"));y(d,require("fp-ts/TaskEither"));var ct=t=>e=>D.map(r=>(t?.(r),r))(e),lt=t=>e=>D.mapLeft(r=>(t?.(r),r))(e);var Dt=require("@raycast/api");var Ft=require("@raycast/api");var ut=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ze=a("Music","pause"),qe=a("Music","play"),tr=a("Music","stop"),er=a("Music","next track"),rr=a("Music","previous track"),or=a("Music","playpause"),ar=(0,g.pipe)(m.ask(),m.map(ut(0,100)),m.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),ir=(0,g.pipe)(a("Music","get sound volume"),T.map(parseInt));var Bt=(0,g.pipe)(a("Music","get shuffle enabled"),T.map(t=>t==="true")),Ot=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),pt=(t,e,r)=>(0,g.pipe)(l(`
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
    `),T.map(o=>o.trim()==="true")),sr={get:Bt,set:Ot,toggle:pt("shuffle enabled","true","false")};var nr=(0,g.pipe)(a("Music","player state"),T.map(t=>t)),Vt=(0,g.pipe)(a("Music","get song repeat"),T.map(t=>t.trim()==="one"||t.trim()==="all")),Kt=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),cr={get:Vt,set:Kt,toggle:pt("song repeat","one","off")};var h={};F(h,{getAll:()=>Ut,play:()=>jt,playById:()=>Ht,playMatching:()=>Jt,search:()=>Wt});var Wt=t=>{let e=f({id:"trackId",name:"trackName",artist:"artistName",album:"albumName",duration:"trackDuration"});return l(`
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
  `),jt=t=>a("Music",`play track "${p(t)}" of playlist 1`),Ht=t=>l(`
	tell application "Music"
		play (every track whose id is "${p(t)}")
	end tell
`),Jt=({title:t,artist:e,album:r})=>{let o=p(t),s=p(e),c=p(r);return l(`
	tell application "Music"
		set matches to (every track of library playlist 1 whose name is "${o}" and artist is "${s}" and album is "${c}")
		if (count of matches) = 0 then
			set matches to (every track of library playlist 1 whose name is "${o}" and artist is "${s}")
		end if
		if (count of matches) = 0 then error "Not found in library" number ${M}
		play (item 1 of matches)
	end tell
`)};var Yt=require("fp-ts/lib/function"),Gt=n(require("fp-ts/TaskEither"));var gr=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function mt(t){let e=t?.search?.trim(),r=e&&e.length>0?(0,b.pipe)(e,h.search,k.map(o=>(0,b.pipe)(o,B,j.getOrElse(()=>"")))):h.getAll();return await(0,b.pipe)(r,k.map(o=>e?X(o,e):$()(o)),k.map(o=>(0,b.pipe)(o,B,j.getOrElse(()=>[]))),k.mapLeft(o=>{throw new Error(`Could not retrieve tracks: ${o}`)}))()}
