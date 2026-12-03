"use strict";var xt=Object.create;var P=Object.defineProperty;var Mt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var vt=Object.getPrototypeOf,Rt=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var r in e)P(t,r,{get:e[r],enumerable:!0})},R=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of At(e))!Rt.call(t,s)&&s!==r&&P(t,s,{get:()=>e[s],enumerable:!(i=Mt(e,s))||i.enumerable});return t},A=(t,e,r)=>(R(t,e,"default"),r&&R(r,e,"default")),c=(t,e,r)=>(r=t!=null?xt(vt(t)):{},R(e||!t||!t.__esModule?P(r,"default",{value:t,enumerable:!0}):r,t)),Pt=t=>R(P({},"__esModule",{value:!0}),t);var pe={};$(pe,{default:()=>St});module.exports=Pt(pe);var n=require("@raycast/api"),Et=require("fp-ts/lib/function"),O=c(require("fp-ts/TaskEither")),bt=require("react");var u=require("@raycast/api"),Tt=require("@raycast/utils"),ht=c(require("fp-ts/ReadonlyNonEmptyArray"));var w=require("fp-ts/function"),I=c(require("fp-ts/ReadonlyArray")),v=c(require("fp-ts/string"));var q=c(require("fp-ts/TaskEither")),tt=require("@raycast/utils");var X=require("@raycast/api"),Z=t=>(X.environment.isDevelopment&&console.debug(t),t);function $t(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var m=(t,e=1e4)=>q.tryCatch(()=>(0,tt.runAppleScript)(Z(t),[],{timeout:e}),r=>$t(r,t)),o=(t,e)=>m(`tell application "${t}" to ${e}`),d=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),g=t=>Object.entries(t).reduce((e,[r,i],s)=>{let k=`"${s>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${k}`:k},""),Q=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),N=7001;var et=()=>t=>(0,w.pipe)(t,v.trim,v.split(`
`),I.filter(e=>e.trim().length>0),I.map((0,w.flow)(v.trim,Q())));var K={};$(K,{getPlaylistId:()=>se,getPlaylists:()=>z,play:()=>ae,playById:()=>ie,playMatching:()=>ne});var U=require("fp-ts/lib/function"),V=c(require("fp-ts/TaskEither"));var Nt=require("fp-ts/lib/function"),wt=c(require("fp-ts/TaskEither"));var be=m(`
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
				set output to output & ${g({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var G=c(require("fp-ts/Either")),p=require("fp-ts/function"),C=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),Ct=require("ts-pattern");var E={};$(E,{activate:()=>Lt,getLibraryName:()=>j,setShuffle:()=>Dt});var W=require("fp-ts/lib/function"),L=c(require("fp-ts/Reader")),D=c(require("fp-ts/TaskEither"));var Lt=o("Music","activate"),Dt=(0,W.pipe)(L.ask(),L.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),j=(0,W.pipe)(o("Music","get name of source 1"),D.orElse(t=>(console.error(t),D.right("Library"))));var rt=require("node:child_process"),ot=require("node:util"),Ft=(0,ot.promisify)(rt.execFile);async function at(t,...e){let{stdout:r}=await Ft(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var F;async function H(){if(F)return F;let t=await at("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return F={major:e,minor:r,patch:i},F}var J=1e4,_t=250;var lt=t=>t>=14,Bt=t=>t.trim().toLowerCase()==="true",Kt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,Ut=t=>lt(t)?"favorited":"loved",Vt=t=>`get ${Ut(t)} of current track`,Ot=(t,e)=>lt(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,ct=t=>o("Music",Vt(t));var it=(0,p.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,_t)}))),st=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${J/1e3} seconds${e?` (last check error: ${Kt(e)})`:""}.`),Ce=g({kind:'"not-running"'}),_e=g({kind:'"no-track"',playerState:"trackPlayerState"}),Be=g({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var Y=(t,e,r,i)=>(0,p.pipe)(t(),a.map(Bt),a.orElseW(s=>Date.now()-r>=J?a.left(st(e,s)):(0,p.pipe)(it,a.chainW(()=>Y(t,e,r,s)))),a.chainW(s=>s===e?a.right(void 0):Date.now()-r>=J?a.left(st(e,i)):(0,p.pipe)(it,a.chainW(()=>Y(t,e,r,i))))),ut=t=>(0,p.pipe)(a.tryCatch(()=>H(),G.toError),a.chainW(e=>{let r=()=>ct(e.major);return(0,p.pipe)(o("Music",Ot(e.major,t)),a.chainW(i=>(0,p.pipe)(Y(r,t,Date.now()),a.map(()=>i))))})),Ke=o("Music","reveal current track"),Ue=(0,p.pipe)(a.tryCatch(()=>H(),G.toError),a.chainW(t=>ct(t.major)));var Ve=ut(!0),Oe=ut(!1),Qe=o("Music","get disliked of current track"),We=o("Music","set disliked of current track to true"),je=o("Music","set disliked of current track to false"),He=(0,p.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,p.pipe)(j,a.chain(e=>o("Music",`duplicate current track to library playlist "${d(e)}"`)))))),Je=(0,p.pipe)(C.ask(),C.map(t=>o("Music",`set rating of current track to ${t*20}`))),Ye=(0,p.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ge=m(`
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
`);var T=require("fp-ts/function"),f=c(require("fp-ts/ReaderTaskEither")),x=c(require("fp-ts/TaskEither"));var B=require("@raycast/api"),Jt=require("@raycast/api"),Yt=require("fp-ts/lib/function");var y={};$(y,{tap:()=>pt,tapLeft:()=>mt});var _=c(require("fp-ts/TaskEither"));A(y,require("fp-ts/TaskEither"));var pt=t=>e=>_.map(r=>(t?.(r),r))(e),mt=t=>e=>_.mapLeft(r=>(t?.(r),r))(e);var Wt=require("@raycast/api");var Ht=require("@raycast/api");var ft=(t,e)=>r=>Math.max(Math.min(r,e),t);var sr=o("Music","pause"),nr=o("Music","play"),lr=o("Music","stop"),cr=o("Music","next track"),ur=o("Music","previous track"),pr=o("Music","playpause"),mr=(0,T.pipe)(f.ask(),f.map(ft(0,100)),f.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),fr=(0,T.pipe)(o("Music","get sound volume"),x.map(parseInt));var Gt=(0,T.pipe)(o("Music","get shuffle enabled"),x.map(t=>t==="true")),zt=(0,T.pipe)(f.ask(),f.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),dt=(t,e,r)=>(0,T.pipe)(m(`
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
    `),x.map(i=>i.trim()==="true")),dr={get:Gt,set:zt,toggle:dt("shuffle enabled","true","false")};var gr=(0,T.pipe)(o("Music","player state"),x.map(t=>t)),Xt=(0,T.pipe)(o("Music","get song repeat"),x.map(t=>t.trim()==="one"||t.trim()==="all")),Zt=(0,T.pipe)(f.ask(),f.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),yr={get:Xt,set:Zt,toggle:dt("song repeat","one","off")};var re=g({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"}),oe=t=>t==="all"?"":t,gt=t=>{let e=`every ${oe(t)} playlist`;return`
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
		set output to output & ${re} & "
"
    end repeat
`},ae=(t=!1)=>e=>(0,U.pipe)(E.setShuffle(t),V.chain(()=>o("Music",`play playlist "${d(e.trim())}"`))),ie=(t=!1)=>e=>(0,U.pipe)(E.setShuffle(t),V.chain(()=>o("Music",`play (every playlist whose id is "${d(e)}")`))),se=t=>o("Music",`get id of playlist "${d(t)}"`),z=t=>m(`
	set output to ""
        tell application "Music"
			${t==="all"?gt("all"):gt(t)}
        end tell
	return output
`),ne=(t=!1)=>({name:e,own:r})=>{let i=r?"user playlist":"subscription playlist";return(0,U.pipe)(E.setShuffle(t),V.chain(()=>m(`
	tell application "Music"
		set matches to (every ${i} whose name is "${d(e)}")
		if (count of matches) = 0 then error "Not found in library" number ${N}
		play (item 1 of matches)
	end tell
`)))};var h=require("react/jsx-runtime"),le=t=>t==="user"?"Your Library":t==="subscription"?"Apple Music":t,ce=t=>[{icon:u.Icon.Music,text:t.count},{icon:u.Icon.Clock,text:`${Math.floor(Number(t.duration)/60)} min`}];function kt({kind:t,onKindChange:e,renderActions:r,getAccessories:i=ce}){let{data:s={},isLoading:k}=(0,Tt.useCachedPromise)(async l=>{let M=await z(l)();if(M._tag==="Left")throw M.left;return ht.groupBy(S=>S.kind?.split(" ")[0]??"Other")(et()(M.right))},[t],{onError:async l=>{console.error(l),await(0,u.showToast)(u.Toast.Style.Failure,"Could not get your playlists")}});return(0,h.jsx)(u.List,{isLoading:k,searchBarPlaceholder:"Search A Playlist",searchBarAccessory:e?(0,h.jsxs)(u.List.Dropdown,{tooltip:"Playlist Kind",value:t,onChange:l=>{(l==="all"||l==="user"||l==="subscription")&&e(l)},children:[(0,h.jsx)(u.List.Dropdown.Item,{title:"All",value:"all"}),(0,h.jsx)(u.List.Dropdown.Item,{title:"User",value:"user"}),(0,h.jsx)(u.List.Dropdown.Item,{title:"Apple Music",value:"subscription"})]}):void 0,children:Object.entries(s).filter(([l])=>l!=="library").map(([l,M])=>(0,h.jsx)(u.List.Section,{title:le(l),children:M.map(S=>(0,h.jsx)(u.List.Item,{title:S.name||"Unknown Playlist",accessories:i(S),icon:{source:{light:"icon.png",dark:"icon@dark.png"}},actions:r(S)},S.id))},l))})}var b=require("react/jsx-runtime");function St(){let[t,e]=(0,bt.useState)("all"),{pop:r}=(0,n.useNavigation)();return(0,b.jsx)(kt,{kind:t,onKindChange:e,getAccessories:i=>[{text:`${i.count} songs \xB7 ${Math.floor(Number(i.duration)/60)} min`}],renderActions:i=>(0,b.jsx)(ue,{playlist:i,pop:r})})}function ue({playlist:{name:t,id:e},pop:r}){let i=`Start Playlist "${t}"`,s=`Shuffle Playlist "${t}"`,k=l=>async()=>{await(0,Et.pipe)(e,K.playById(l),O.map(()=>(0,n.closeMainWindow)()),O.mapLeft(()=>(0,n.showToast)(n.Toast.Style.Failure,"Could not play this playlist")))(),r()};return(0,b.jsxs)(n.ActionPanel,{title:i,children:[(0,b.jsx)(n.Action,{title:i,onAction:k(!1),icon:n.Icon.Play}),(0,b.jsx)(n.Action,{title:s,onAction:k(!0),icon:n.Icon.Shuffle})]})}
