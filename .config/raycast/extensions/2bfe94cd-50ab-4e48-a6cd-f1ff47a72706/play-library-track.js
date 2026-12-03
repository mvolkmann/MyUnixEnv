"use strict";var $t=Object.create;var N=Object.defineProperty;var Rt=Object.getOwnPropertyDescriptor;var At=Object.getOwnPropertyNames;var Nt=Object.getPrototypeOf,wt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)N(t,r,{get:e[r],enumerable:!0})},A=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of At(e))!wt.call(t,n)&&n!==r&&N(t,n,{get:()=>e[n],enumerable:!(i=Rt(e,n))||i.enumerable});return t},v=(t,e,r)=>(A(t,e,"default"),r&&A(r,e,"default")),p=(t,e,r)=>(r=t!=null?$t(Nt(t)):{},A(e||!t||!t.__esModule?N(r,"default",{value:t,enumerable:!0}):r,t)),It=t=>A(N({},"__esModule",{value:!0}),t);var we={};w(we,{default:()=>xt});module.exports=It(we);var c=require("@raycast/api"),X=require("@raycast/utils"),Z=require("fp-ts/lib/function"),M=p(require("fp-ts/TaskEither")),St=require("react");var P=require("fp-ts/function"),L=p(require("fp-ts/ReadonlyArray")),$=p(require("fp-ts/string"));var et=p(require("fp-ts/TaskEither")),rt=require("@raycast/utils");var q=require("@raycast/api"),tt=t=>(q.environment.isDevelopment&&console.debug(t),t);function Pt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>et.tryCatch(()=>(0,rt.runAppleScript)(tt(t),[],{timeout:e}),r=>Pt(r,t)),a=(t,e)=>l(`tell application "${t}" to ${e}`),m=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,i],n)=>{let u=`"${n>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${u}`:u},""),k=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),I=7001;var ot=()=>t=>(0,P.pipe)(t,$.trim,$.split(`
`),L.filter(e=>e.trim().length>0),L.map((0,P.flow)($.trim,k())));var at=t=>t.normalize("NFD").replace(new RegExp("\\p{M}","gu"),"").toLowerCase().trim();function Q(t,e){let r=at(t);return r===e?4:r.startsWith(e)?3:r.includes(e)?2:e.split(/\s+/).every(i=>r.includes(i))?1:0}function it(t,e){let r=ot()(t),i=at(e);if(!i)return r;let n=u=>Q(u.name,i)*100+Q(u.artist,i)*10+Q(u.album,i);return r.map(u=>({track:u,score:n(u)})).sort((u,W)=>W.score-u.score).map(({track:u})=>u)}var Lt=require("fp-ts/lib/function"),Ft=p(require("fp-ts/TaskEither"));var We=l(`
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
`);var B={};w(B,{addToLibrary:()=>te,addToPlaylist:()=>ae,dislike:()=>Zt,favorite:()=>kt,getCurrentTrack:()=>ie,getCurrentTrackInfo:()=>le,getCurrentTrackRating:()=>re,getDislike:()=>Xt,getFavorite:()=>Yt,getFavoriteForCurrentTrackId:()=>Gt,getMenuBarSnapshot:()=>ne,removeCurrentTrackFromCurrentPlaylist:()=>se,removeFromLibrary:()=>ce,reveal:()=>Jt,setCurrentTrackRating:()=>ee,undislike:()=>qt,unfavorite:()=>zt});var S=p(require("fp-ts/Either")),s=require("fp-ts/function"),_=p(require("fp-ts/Reader")),o=p(require("fp-ts/TaskEither")),J=require("ts-pattern");var U=require("fp-ts/lib/function"),F=p(require("fp-ts/Reader")),D=p(require("fp-ts/TaskEither"));var Oe=a("Music","activate"),Ue=(0,U.pipe)(F.ask(),F.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),nt=(0,U.pipe)(a("Music","get name of source 1"),D.orElse(t=>(console.error(t),D.right("Library"))));var st=require("node:child_process"),ct=require("node:util"),Ct=(0,ct.promisify)(st.execFile);async function lt(t,...e){let{stdout:r}=await Ct(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var C;async function b(){if(C)return C;let t=await lt("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return C={major:e,minor:r,patch:i},C}var j=1e4,_t=250,dt="__TRACK_ID_MISMATCH__",Y=t=>t>=14,Bt=t=>t.trim().toLowerCase()==="true",Vt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,G=t=>Y(t)?"favorited":"loved",Kt=t=>`get ${G(t)} of current track`,Wt=(t,e)=>Y(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,gt=t=>a("Music",Kt(t)),Qt=(t,e)=>l(`
    tell application "Music"
      set expectedTrackId to "${m(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${dt}"
      end if

      return (${G(t)} of current track) as text
    end tell
  `),ut=(0,s.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,_t)}))),pt=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${j/1e3} seconds${e?` (last check error: ${Vt(e)})`:""}.`),Ot=f({kind:'"not-running"'}),Ut=f({kind:'"no-track"',playerState:"trackPlayerState"}),jt=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),mt=t=>(0,J.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Ht=t=>(0,J.match)(t.kind).with("ok",()=>({kind:"ok",playerState:mt(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:mt(t.playerState)})).otherwise(()=>({kind:"not-running"})),H=(t,e,r,i)=>(0,s.pipe)(t(),o.map(Bt),o.orElseW(n=>Date.now()-r>=j?o.left(pt(e,n)):(0,s.pipe)(ut,o.chainW(()=>H(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=j?o.left(pt(e,i)):(0,s.pipe)(ut,o.chainW(()=>H(t,e,r,i))))),Tt=t=>(0,s.pipe)(o.tryCatch(()=>b(),S.toError),o.chainW(e=>{let r=()=>gt(e.major);return(0,s.pipe)(a("Music",Wt(e.major,t)),o.chainW(i=>(0,s.pipe)(H(r,t,Date.now()),o.map(()=>i))))})),Jt=a("Music","reveal current track"),Yt=(0,s.pipe)(o.tryCatch(()=>b(),S.toError),o.chainW(t=>gt(t.major))),Gt=t=>(0,s.pipe)(o.tryCatch(()=>b(),S.toError),o.chainW(e=>Qt(e.major,t)),o.map(e=>e===dt?void 0:e)),kt=Tt(!0),zt=Tt(!1),Xt=a("Music","get disliked of current track"),Zt=a("Music","set disliked of current track to true"),qt=a("Music","set disliked of current track to false"),te=(0,s.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,s.pipe)(nt,o.chain(e=>a("Music",`duplicate current track to library playlist "${m(e)}"`)))))),ee=(0,s.pipe)(_.ask(),_.map(t=>a("Music",`set rating of current track to ${t*20}`))),re=(0,s.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),oe=t=>/^(favorite|favourite) songs$/i.test(t.trim()),ae=t=>{let e=m(t),r=l(`
    tell application "Music"
      set targetPlaylist to playlist "${e}"
      if smart of targetPlaylist then
        error "Music manages this playlist automatically. Use Favorite Track for Favorite Songs."
      end if

      try
        set playingTrack to current track
        set theName to name of playingTrack
        set theArtist to artist of playingTrack
        set theAlbum to album of playingTrack
      on error number -1728
        error "Music cannot access the current track. For station tracks, add the song in Music first."
      end try

      set existingTracks to (get tracks of library playlist 1 whose name is theName and artist is theArtist and album is theAlbum)
      if (count of existingTracks) = 0 then
        try
          duplicate playingTrack to library playlist 1
        on error number -10006
          duplicate playingTrack to source 1
        end try
        repeat 20 times
          set existingTracks to (get tracks of library playlist 1 whose name is theName and artist is theArtist and album is theAlbum)
          if (count of existingTracks) > 0 then exit repeat
          delay 0.25
        end repeat
      end if

      if (count of existingTracks) = 0 then
        error "The track has not appeared in your library yet. Wait for Music to sync, then try again."
      end if

      try
        duplicate (item 1 of existingTracks) to targetPlaylist
      on error number -54
        error "Music does not allow adding to this playlist. For Favorite Songs, use Favorite Track."
      end try
    end tell
  `);return oe(t)?(0,s.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(i=>i.trim()==="true"?kt:r)):r},ie=()=>(0,s.pipe)(o.tryCatch(()=>b(),S.toError),o.chainW(t=>{let e=Y(t.major)?"favorited":"loved",r=f({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,s.pipe)(l(`
          set output to ""
          tell application "System Events"
            set isNotRunning to (count of (every process whose name is "Music")) = 0
          end tell

          if isNotRunning then
            error
          else
            tell application "Music"
              set t to (get current track)
              set trackId to id of t
              set trackName to name of t
              set trackArtist to artist of t
              set trackAlbum to album of t
              set trackDuration to duration of t
              set trackRating to rating of t
              set trackFavorited to ${e} of t

              set output to ${r}
            end tell
          end if

          return output
        `),o.map(k()))})),ne=()=>(0,s.pipe)(o.tryCatch(()=>b(),S.toError),o.chainW(t=>{let e=G(t.major);return(0,s.pipe)(l(`
          if application "Music" is running then
            tell application "Music"
              set trackPlayerState to (player state as text)

              try
                set t to (get current track)
                set trackId to (id of t) as text
                set trackName to name of t
                set trackArtist to artist of t
                set trackAlbum to album of t
                set trackDuration to (duration of t) as text
                set trackRating to (rating of t) as text
                set trackFavorited to (${e} of t) as text

                return ${jt}
              on error
                return ${Ut}
              end try
            end tell
          else
            return ${Ot}
          end if
        `),o.map(k()),o.map(Ht))})),se=()=>{let t=f({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,s.pipe)(l(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t

          set tPlaylist to name of current playlist

          next track
          delete t

          set output to ${t}
        end tell
      return output
    `),o.map(k()))},ce=l(`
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
`),le=()=>{let t=f({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,s.pipe)(l(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(k()))};var T=require("fp-ts/function"),d=p(require("fp-ts/ReaderTaskEither")),x=p(require("fp-ts/TaskEither"));var K=require("@raycast/api"),fe=require("@raycast/api"),de=require("fp-ts/lib/function");var g={};w(g,{tap:()=>yt,tapLeft:()=>ht});var V=p(require("fp-ts/TaskEither"));v(g,require("fp-ts/TaskEither"));var yt=t=>e=>V.map(r=>(t?.(r),r))(e),ht=t=>e=>V.mapLeft(r=>(t?.(r),r))(e);var ue=require("@raycast/api");var me=require("@raycast/api");var Et=(t,e)=>r=>Math.max(Math.min(r,e),t);var gr=a("Music","pause"),Tr=a("Music","play"),kr=a("Music","stop"),yr=a("Music","next track"),hr=a("Music","previous track"),Er=a("Music","playpause"),br=(0,T.pipe)(d.ask(),d.map(Et(0,100)),d.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),Sr=(0,T.pipe)(a("Music","get sound volume"),x.map(parseInt));var ge=(0,T.pipe)(a("Music","get shuffle enabled"),x.map(t=>t==="true")),Te=(0,T.pipe)(d.ask(),d.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),bt=(t,e,r)=>(0,T.pipe)(l(`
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
    `),x.map(i=>i.trim()==="true")),xr={get:ge,set:Te,toggle:bt("shuffle enabled","true","false")};var Mr=(0,T.pipe)(a("Music","player state"),x.map(t=>t)),ke=(0,T.pipe)(a("Music","get song repeat"),x.map(t=>t.trim()==="one"||t.trim()==="all")),ye=(0,T.pipe)(d.ask(),d.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),vr={get:ke,set:ye,toggle:bt("song repeat","one","off")};var R={};w(R,{getAll:()=>be,play:()=>Se,playById:()=>xe,playMatching:()=>Me,search:()=>Ee});var Ee=t=>{let e=f({id:"trackId",name:"trackName",artist:"artistName",album:"albumName",duration:"trackDuration"});return l(`
		set output to ""
			tell application "Music"
				set results to (search (library playlist 1) for "${m(t)}")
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
	`)},be=()=>l(`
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
  `),Se=t=>a("Music",`play track "${m(t)}" of playlist 1`),xe=t=>l(`
	tell application "Music"
		play (every track whose id is "${m(t)}")
	end tell
`),Me=({title:t,artist:e,album:r})=>{let i=m(t),n=m(e),u=m(r);return l(`
	tell application "Music"
		set matches to (every track of library playlist 1 whose name is "${i}" and artist is "${n}" and album is "${u}")
		if (count of matches) = 0 then
			set matches to (every track of library playlist 1 whose name is "${i}" and artist is "${n}")
		end if
		if (count of matches) = 0 then error "Not found in library" number ${I}
		play (item 1 of matches)
	end tell
`)};var ve=require("fp-ts/lib/function"),$e=p(require("fp-ts/TaskEither"));var Pr=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var y=require("react/jsx-runtime"),z=" ";function xt(){let[t,e]=(0,St.useState)(""),{pop:r}=(0,c.useNavigation)(),{data:i,isLoading:n}=(0,X.useCachedPromise)(()=>(0,Z.pipe)(B.getCurrentTrack(),M.getOrElseW(()=>async()=>null))()),{data:u=[],isLoading:W}=(0,X.useCachedPromise)(async h=>{if(!h)return[];let E=await R.search(h)();if(E._tag==="Left")throw E.left;return it(E.right,h)},[t.trim()],{onError:async()=>{await(0,c.showToast)(c.Toast.Style.Failure,"Could not get tracks")}});return(0,y.jsx)(c.List,{isLoading:W||n,filtering:!1,searchBarPlaceholder:"Search A Song By Title Or Artist",onSearchTextChange:e,throttle:!0,children:u.length>0?u.map(({id:h,name:E,artist:Mt,album:vt})=>(0,y.jsx)(c.List.Item,{title:E,subtitle:`${Mt}`,accessories:[{text:`${vt}`}],icon:{source:{light:"icon.png",dark:"icon@dark.png"}},actions:(0,y.jsx)(Ne,{name:E,id:h??"",pop:r})},h)):(0,y.jsx)(c.List.EmptyView,{title:`${i?.name??z}`,description:`${i?.album??z}
${i?.artist??z}`,icon:c.Icon.Music})})}function Ne({name:t,pop:e,id:r}){let i=`Start Track "${t}"`;return(0,y.jsx)(c.ActionPanel,{children:(0,y.jsx)(c.Action,{title:i,onAction:async()=>{await(0,Z.pipe)(r,R.playById,M.map(()=>(0,c.closeMainWindow)()),M.mapLeft(()=>(0,c.showToast)(c.Toast.Style.Failure,"Could not play this track")))(),e()},icon:c.Icon.Play})})}
