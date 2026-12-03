"use strict";var pt=Object.create;var R=Object.defineProperty;var mt=Object.getOwnPropertyDescriptor;var ft=Object.getOwnPropertyNames;var dt=Object.getPrototypeOf,gt=Object.prototype.hasOwnProperty;var x=(t,e)=>{for(var r in e)R(t,r,{get:e[r],enumerable:!0})},$=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of ft(e))!gt.call(t,c)&&c!==r&&R(t,c,{get:()=>e[c],enumerable:!(n=mt(e,c))||n.enumerable});return t},S=(t,e,r)=>($(t,e,"default"),r&&$(r,e,"default")),u=(t,e,r)=>(r=t!=null?pt(dt(t)):{},$(e||!t||!t.__esModule?R(r,"default",{value:t,enumerable:!0}):r,t)),Tt=t=>$(R({},"__esModule",{value:!0}),t);var $e={};x($e,{default:()=>Me});module.exports=Tt($e);var T=require("@raycast/api"),M=require("fp-ts/lib/function"),l=u(require("fp-ts/TaskEither"));var yt=require("fp-ts/lib/function"),Et=u(require("fp-ts/TaskEither"));var O=u(require("fp-ts/TaskEither")),H=require("@raycast/utils");var U=require("@raycast/api"),j=t=>(U.environment.isDevelopment&&console.debug(t),t);function kt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var s=(t,e=1e4)=>O.tryCatch(()=>(0,H.runAppleScript)(j(t),[],{timeout:e}),r=>kt(r,t)),a=(t,e)=>s(`tell application "${t}" to ${e}`),k=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),p=t=>Object.entries(t).reduce((e,[r,n],c)=>{let Q=`"${c>0?"$BREAK":""}${r}=" & ${n}`;return e?`${e} & ${Q}`:Q},""),v=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var Fe=s(`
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
`);var b={};x(b,{addToLibrary:()=>Wt,addToPlaylist:()=>Ot,dislike:()=>Kt,favorite:()=>at,getCurrentTrack:()=>Ht,getCurrentTrackInfo:()=>zt,getCurrentTrackRating:()=>Ut,getDislike:()=>Bt,getFavorite:()=>Dt,getFavoriteForCurrentTrackId:()=>Ct,getMenuBarSnapshot:()=>Jt,removeCurrentTrackFromCurrentPlaylist:()=>Yt,removeFromLibrary:()=>Gt,reveal:()=>Lt,setCurrentTrackRating:()=>Qt,undislike:()=>Vt,unfavorite:()=>_t});var h=u(require("fp-ts/Either")),i=require("fp-ts/function"),I=u(require("fp-ts/Reader")),o=u(require("fp-ts/TaskEither")),K=require("ts-pattern");var y={};x(y,{activate:()=>bt,getLibraryName:()=>C,setShuffle:()=>xt});var D=require("fp-ts/lib/function"),A=u(require("fp-ts/Reader")),N=u(require("fp-ts/TaskEither"));var bt=a("Music","activate"),xt=(0,D.pipe)(A.ask(),A.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),C=(0,D.pipe)(a("Music","get name of source 1"),N.orElse(t=>(console.error(t),N.right("Library"))));var Y=require("node:child_process"),G=require("node:util"),St=(0,G.promisify)(Y.execFile);async function z(t,...e){let{stdout:r}=await St(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var w;async function E(){if(w)return w;let t=await z("sw_vers","-productVersion"),[e=0,r=0,n=0]=t.trim().split(".").map(c=>Number.parseInt(c,10));return w={major:e,minor:r,patch:n},w}var _=1e4,vt=250,et="__TRACK_ID_MISMATCH__",V=t=>t>=14,Mt=t=>t.trim().toLowerCase()==="true",$t=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,W=t=>V(t)?"favorited":"loved",Rt=t=>`get ${W(t)} of current track`,At=(t,e)=>V(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,rt=t=>a("Music",Rt(t)),Nt=(t,e)=>s(`
    tell application "Music"
      set expectedTrackId to "${k(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${et}"
      end if

      return (${W(t)} of current track) as text
    end tell
  `),X=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,vt)}))),Z=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${_/1e3} seconds${e?` (last check error: ${$t(e)})`:""}.`),wt=p({kind:'"not-running"'}),It=p({kind:'"no-track"',playerState:"trackPlayerState"}),Pt=p({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),q=t=>(0,K.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Ft=t=>(0,K.match)(t.kind).with("ok",()=>({kind:"ok",playerState:q(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:q(t.playerState)})).otherwise(()=>({kind:"not-running"})),B=(t,e,r,n)=>(0,i.pipe)(t(),o.map(Mt),o.orElseW(c=>Date.now()-r>=_?o.left(Z(e,c)):(0,i.pipe)(X,o.chainW(()=>B(t,e,r,c)))),o.chainW(c=>c===e?o.right(void 0):Date.now()-r>=_?o.left(Z(e,n)):(0,i.pipe)(X,o.chainW(()=>B(t,e,r,n))))),ot=t=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(e=>{let r=()=>rt(e.major);return(0,i.pipe)(a("Music",At(e.major,t)),o.chainW(n=>(0,i.pipe)(B(r,t,Date.now()),o.map(()=>n))))})),Lt=a("Music","reveal current track"),Dt=(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>rt(t.major))),Ct=t=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(e=>Nt(e.major,t)),o.map(e=>e===et?void 0:e)),at=ot(!0),_t=ot(!1),Bt=a("Music","get disliked of current track"),Kt=a("Music","set disliked of current track to true"),Vt=a("Music","set disliked of current track to false"),Wt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(C,o.chain(e=>a("Music",`duplicate current track to library playlist "${k(e)}"`)))))),Qt=(0,i.pipe)(I.ask(),I.map(t=>a("Music",`set rating of current track to ${t*20}`))),Ut=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),jt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Ot=t=>{let e=k(t),r=s(`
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
  `);return jt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(n=>n.trim()==="true"?at:r)):r},Ht=()=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>{let e=V(t.major)?"favorited":"loved",r=p({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(s(`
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
        `),o.map(v()))})),Jt=()=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>{let e=W(t.major);return(0,i.pipe)(s(`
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

                return ${Pt}
              on error
                return ${It}
              end try
            end tell
          else
            return ${wt}
          end if
        `),o.map(v()),o.map(Ft))})),Yt=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(s(`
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
    `),o.map(v()))},Gt=s(`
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
`),zt=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(s(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(v()))};var L={};x(L,{getPlayerState:()=>ge,next:()=>ie,pause:()=>re,play:()=>oe,position:()=>de,previous:()=>se,repeat:()=>ye,shuffle:()=>me,stop:()=>ae,togglePlay:()=>ne,volume:()=>fe});var m=require("fp-ts/function"),f=u(require("fp-ts/ReaderTaskEither")),g=u(require("fp-ts/TaskEither"));var F=require("@raycast/api"),te=require("@raycast/api"),ee=require("fp-ts/lib/function");var d={};x(d,{tap:()=>it,tapLeft:()=>st});var P=u(require("fp-ts/TaskEither"));S(d,require("fp-ts/TaskEither"));var it=t=>e=>P.map(r=>(t?.(r),r))(e),st=t=>e=>P.mapLeft(r=>(t?.(r),r))(e);var Xt=require("@raycast/api");var qt=require("@raycast/api");var nt=(t,e)=>r=>Math.max(Math.min(r,e),t);var re=a("Music","pause"),oe=a("Music","play"),ae=a("Music","stop"),ie=a("Music","next track"),se=a("Music","previous track"),ne=a("Music","playpause"),ce=(0,m.pipe)(f.ask(),f.map(nt(0,100)),f.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),le=(0,m.pipe)(a("Music","get sound volume"),g.map(parseInt)),ct=t=>(0,m.pipe)(s(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),g.map(Number)),lt=t=>(0,m.pipe)(s(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),g.map(Number)),ue=(0,m.pipe)(a("Music","get shuffle enabled"),g.map(t=>t==="true")),pe=(0,m.pipe)(f.ask(),f.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),ut=(t,e,r)=>(0,m.pipe)(s(`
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
    `),g.map(n=>n.trim()==="true")),me={get:ue,set:pe,toggle:ut("shuffle enabled","true","false")},fe={set:ce,get:le,decrease:(t=10)=>ct(-t),increase:(t=10)=>ct(t)},de={rewind:(t=15)=>lt(-t),fastForward:(t=15)=>lt(t)},ge=(0,m.pipe)(a("Music","player state"),g.map(t=>t)),Te=(0,m.pipe)(a("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),ke=(0,m.pipe)(f.ask(),f.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),ye={get:Te,set:ke,toggle:ut("song repeat","one","off")};var he=require("fp-ts/lib/function"),be=u(require("fp-ts/TaskEither"));var pr=p({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var ve=async t=>{let e=await(0,T.showToast)({style:T.Toast.Style.Animated,title:`Track ${t.artist} - ${t.name} removed from Library and Downloads`});await new Promise(r=>setTimeout(r,1e4)),await e.hide()},Me=async()=>{(0,T.closeMainWindow)(),await(0,M.pipe)(b.getCurrentTrackInfo(),l.chainFirst(()=>(0,M.pipe)(b.reveal,l.apFirst(y.activate))),l.chainFirst(()=>(0,M.pipe)(L.next)),l.chainW(t=>(0,M.pipe)(b.removeFromLibrary,l.map(()=>t))),l.chainFirstTaskK(t=>()=>ve(t)),l.mapLeft(()=>(0,T.showToast)({style:T.Toast.Style.Failure,title:"Error while removing track from Library."})))()};
