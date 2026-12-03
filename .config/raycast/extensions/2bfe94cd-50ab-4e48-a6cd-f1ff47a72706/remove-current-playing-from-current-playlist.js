"use strict";var ct=Object.create;var x=Object.defineProperty;var lt=Object.getOwnPropertyDescriptor;var ut=Object.getOwnPropertyNames;var pt=Object.getPrototypeOf,mt=Object.prototype.hasOwnProperty;var I=(t,e)=>{for(var r in e)x(t,r,{get:e[r],enumerable:!0})},b=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of ut(e))!mt.call(t,c)&&c!==r&&x(t,c,{get:()=>e[c],enumerable:!(s=lt(e,c))||s.enumerable});return t},E=(t,e,r)=>(b(t,e,"default"),r&&b(r,e,"default")),l=(t,e,r)=>(r=t!=null?ct(pt(t)):{},b(e||!t||!t.__esModule?x(r,"default",{value:t,enumerable:!0}):r,t)),ft=t=>b(x({},"__esModule",{value:!0}),t);var ce={};I(ce,{default:()=>ne});module.exports=ft(ce);var d=require("@raycast/api"),nt=require("fp-ts/lib/function"),w=l(require("fp-ts/TaskEither"));var gt=require("fp-ts/lib/function"),Tt=l(require("fp-ts/TaskEither"));var Q=l(require("fp-ts/TaskEither")),U=require("@raycast/utils");var K=require("@raycast/api"),W=t=>(K.environment.isDevelopment&&console.debug(t),t);function dt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var n=(t,e=1e4)=>Q.tryCatch(()=>(0,U.runAppleScript)(W(t),[],{timeout:e}),r=>dt(r,t)),a=(t,e)=>n(`tell application "${t}" to ${e}`),g=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),u=t=>Object.entries(t).reduce((e,[r,s],c)=>{let V=`"${c>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${V}`:V},""),h=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var ge=n(`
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
				set output to output & ${u({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var R={};I(R,{addToLibrary:()=>Ct,addToPlaylist:()=>Kt,dislike:()=>Dt,favorite:()=>rt,getCurrentTrack:()=>Wt,getCurrentTrackInfo:()=>Ot,getCurrentTrackRating:()=>Bt,getDislike:()=>Ft,getFavorite:()=>wt,getFavoriteForCurrentTrackId:()=>It,getMenuBarSnapshot:()=>Qt,removeCurrentTrackFromCurrentPlaylist:()=>Ut,removeFromLibrary:()=>jt,reveal:()=>At,setCurrentTrackRating:()=>_t,undislike:()=>Lt,unfavorite:()=>Pt});var y=l(require("fp-ts/Either")),i=require("fp-ts/function"),$=l(require("fp-ts/Reader")),o=l(require("fp-ts/TaskEither")),C=require("ts-pattern");var F=require("fp-ts/lib/function"),S=l(require("fp-ts/Reader")),M=l(require("fp-ts/TaskEither"));var ye=a("Music","activate"),ke=(0,F.pipe)(S.ask(),S.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),O=(0,F.pipe)(a("Music","get name of source 1"),M.orElse(t=>(console.error(t),M.right("Library"))));var H=require("node:child_process"),J=require("node:util"),kt=(0,J.promisify)(H.execFile);async function Y(t,...e){let{stdout:r}=await kt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var v;async function T(){if(v)return v;let t=await Y("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(c=>Number.parseInt(c,10));return v={major:e,minor:r,patch:s},v}var D=1e4,Et=250,q="__TRACK_ID_MISMATCH__",_=t=>t>=14,ht=t=>t.trim().toLowerCase()==="true",bt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,B=t=>_(t)?"favorited":"loved",xt=t=>`get ${B(t)} of current track`,St=(t,e)=>_(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,tt=t=>a("Music",xt(t)),Mt=(t,e)=>n(`
    tell application "Music"
      set expectedTrackId to "${g(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${q}"
      end if

      return (${B(t)} of current track) as text
    end tell
  `),G=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Et)}))),z=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${bt(e)})`:""}.`),vt=u({kind:'"not-running"'}),$t=u({kind:'"no-track"',playerState:"trackPlayerState"}),Rt=u({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),X=t=>(0,C.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Nt=t=>(0,C.match)(t.kind).with("ok",()=>({kind:"ok",playerState:X(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:X(t.playerState)})).otherwise(()=>({kind:"not-running"})),L=(t,e,r,s)=>(0,i.pipe)(t(),o.map(ht),o.orElseW(c=>Date.now()-r>=D?o.left(z(e,c)):(0,i.pipe)(G,o.chainW(()=>L(t,e,r,c)))),o.chainW(c=>c===e?o.right(void 0):Date.now()-r>=D?o.left(z(e,s)):(0,i.pipe)(G,o.chainW(()=>L(t,e,r,s))))),et=t=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(e=>{let r=()=>tt(e.major);return(0,i.pipe)(a("Music",St(e.major,t)),o.chainW(s=>(0,i.pipe)(L(r,t,Date.now()),o.map(()=>s))))})),At=a("Music","reveal current track"),wt=(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>tt(t.major))),It=t=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(e=>Mt(e.major,t)),o.map(e=>e===q?void 0:e)),rt=et(!0),Pt=et(!1),Ft=a("Music","get disliked of current track"),Dt=a("Music","set disliked of current track to true"),Lt=a("Music","set disliked of current track to false"),Ct=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(O,o.chain(e=>a("Music",`duplicate current track to library playlist "${g(e)}"`)))))),_t=(0,i.pipe)($.ask(),$.map(t=>a("Music",`set rating of current track to ${t*20}`))),Bt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Vt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Kt=t=>{let e=g(t),r=n(`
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
  `);return Vt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?rt:r)):r},Wt=()=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>{let e=_(t.major)?"favorited":"loved",r=u({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(n(`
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
        `),o.map(h()))})),Qt=()=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>{let e=B(t.major);return(0,i.pipe)(n(`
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

                return ${Rt}
              on error
                return ${$t}
              end try
            end tell
          else
            return ${vt}
          end if
        `),o.map(h()),o.map(Nt))})),Ut=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(n(`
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
    `),o.map(h()))},jt=n(`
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
`),Ot=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(n(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(h()))};var f=require("fp-ts/function"),p=l(require("fp-ts/ReaderTaskEither")),k=l(require("fp-ts/TaskEither"));var A=require("@raycast/api"),Gt=require("@raycast/api"),zt=require("fp-ts/lib/function");var m={};I(m,{tap:()=>ot,tapLeft:()=>at});var N=l(require("fp-ts/TaskEither"));E(m,require("fp-ts/TaskEither"));var ot=t=>e=>N.map(r=>(t?.(r),r))(e),at=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var Ht=require("@raycast/api");var Yt=require("@raycast/api");var it=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ue=a("Music","pause"),je=a("Music","play"),Oe=a("Music","stop"),He=a("Music","next track"),Je=a("Music","previous track"),Ye=a("Music","playpause"),Ge=(0,f.pipe)(p.ask(),p.map(it(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),ze=(0,f.pipe)(a("Music","get sound volume"),k.map(parseInt));var Xt=(0,f.pipe)(a("Music","get shuffle enabled"),k.map(t=>t==="true")),Zt=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),st=(t,e,r)=>(0,f.pipe)(n(`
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
    `),k.map(s=>s.trim()==="true")),Xe={get:Xt,set:Zt,toggle:st("shuffle enabled","true","false")};var Ze=(0,f.pipe)(a("Music","player state"),k.map(t=>t)),qt=(0,f.pipe)(a("Music","get song repeat"),k.map(t=>t.trim()==="one"||t.trim()==="all")),te=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),qe={get:qt,set:te,toggle:st("song repeat","one","off")};var oe=require("fp-ts/lib/function"),ae=l(require("fp-ts/TaskEither"));var sr=u({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var ne=async()=>{(0,d.closeMainWindow)(),await(0,nt.pipe)(R.removeCurrentTrackFromCurrentPlaylist(),w.map(t=>(0,d.showToast)({style:d.Toast.Style.Success,title:`Removed "${t.name}" (${t.album} - ${t.artist}) from "${t.playlist}".`})),w.mapLeft(()=>(0,d.showToast)({style:d.Toast.Style.Failure,title:"Error while removing current track from current playlist"})))()};
