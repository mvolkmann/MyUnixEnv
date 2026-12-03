"use strict";var dt=Object.create;var S=Object.defineProperty;var gt=Object.getOwnPropertyDescriptor;var kt=Object.getOwnPropertyNames;var Tt=Object.getPrototypeOf,yt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)S(t,r,{get:e[r],enumerable:!0})},x=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kt(e))!yt.call(t,s)&&s!==r&&S(t,s,{get:()=>e[s],enumerable:!(n=gt(e,s))||n.enumerable});return t},h=(t,e,r)=>(x(t,e,"default"),r&&x(r,e,"default")),u=(t,e,r)=>(r=t!=null?dt(Tt(t)):{},x(e||!t||!t.__esModule?S(r,"default",{value:t,enumerable:!0}):r,t)),ht=t=>x(S({},"__esModule",{value:!0}),t);var me={};w(me,{default:()=>ft});module.exports=ht(me);var W=require("fp-ts/lib/function");var bt=require("fp-ts/lib/function"),xt=u(require("fp-ts/TaskEither"));var H=u(require("fp-ts/TaskEither")),J=require("@raycast/utils");var j=require("@raycast/api"),O=t=>(j.environment.isDevelopment&&console.debug(t),t);function Et(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var c=(t,e=1e4)=>H.tryCatch(()=>(0,J.runAppleScript)(O(t),[],{timeout:e}),r=>Et(r,t)),a=(t,e)=>c(`tell application "${t}" to ${e}`),g=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),l=t=>Object.entries(t).reduce((e,[r,n],s)=>{let Q=`"${s>0?"$BREAK":""}${r}=" & ${n}`;return e?`${e} & ${Q}`:Q},""),E=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var he=c(`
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
				set output to output & ${l({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var b={};w(b,{addToLibrary:()=>Wt,addToPlaylist:()=>Ht,dislike:()=>Kt,favorite:()=>nt,getCurrentTrack:()=>Jt,getCurrentTrackInfo:()=>Xt,getCurrentTrackRating:()=>jt,getDislike:()=>Vt,getFavorite:()=>Ct,getFavoriteForCurrentTrackId:()=>_t,getMenuBarSnapshot:()=>Yt,removeCurrentTrackFromCurrentPlaylist:()=>Gt,removeFromLibrary:()=>zt,reveal:()=>Lt,setCurrentTrackRating:()=>Qt,undislike:()=>Ut,unfavorite:()=>Bt});var T=u(require("fp-ts/Either")),i=require("fp-ts/function"),R=u(require("fp-ts/Reader")),o=u(require("fp-ts/TaskEither")),L=require("ts-pattern");var P=require("fp-ts/lib/function"),v=u(require("fp-ts/Reader")),M=u(require("fp-ts/TaskEither"));var be=a("Music","activate"),xe=(0,P.pipe)(v.ask(),v.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),G=(0,P.pipe)(a("Music","get name of source 1"),M.orElse(t=>(console.error(t),M.right("Library"))));var z=require("node:child_process"),X=require("node:util"),vt=(0,X.promisify)(z.execFile);async function Z(t,...e){let{stdout:r}=await vt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var $;async function k(){if($)return $;let t=await Z("sw_vers","-productVersion"),[e=0,r=0,n=0]=t.trim().split(".").map(s=>Number.parseInt(s,10));return $={major:e,minor:r,patch:n},$}var F=1e4,Mt=250,ot="__TRACK_ID_MISMATCH__",C=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Rt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,_=t=>C(t)?"favorited":"loved",Nt=t=>`get ${_(t)} of current track`,At=(t,e)=>C(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,at=t=>a("Music",Nt(t)),wt=(t,e)=>c(`
    tell application "Music"
      set expectedTrackId to "${g(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${ot}"
      end if

      return (${_(t)} of current track) as text
    end tell
  `),q=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Mt)}))),tt=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${F/1e3} seconds${e?` (last check error: ${Rt(e)})`:""}.`),It=l({kind:'"not-running"'}),Pt=l({kind:'"no-track"',playerState:"trackPlayerState"}),Ft=l({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),et=t=>(0,L.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Dt=t=>(0,L.match)(t.kind).with("ok",()=>({kind:"ok",playerState:et(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:et(t.playerState)})).otherwise(()=>({kind:"not-running"})),D=(t,e,r,n)=>(0,i.pipe)(t(),o.map($t),o.orElseW(s=>Date.now()-r>=F?o.left(tt(e,s)):(0,i.pipe)(q,o.chainW(()=>D(t,e,r,s)))),o.chainW(s=>s===e?o.right(void 0):Date.now()-r>=F?o.left(tt(e,n)):(0,i.pipe)(q,o.chainW(()=>D(t,e,r,n))))),it=t=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(e=>{let r=()=>at(e.major);return(0,i.pipe)(a("Music",At(e.major,t)),o.chainW(n=>(0,i.pipe)(D(r,t,Date.now()),o.map(()=>n))))})),Lt=a("Music","reveal current track"),Ct=(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>at(t.major))),_t=t=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(e=>wt(e.major,t)),o.map(e=>e===ot?void 0:e)),nt=it(!0),Bt=it(!1),Vt=a("Music","get disliked of current track"),Kt=a("Music","set disliked of current track to true"),Ut=a("Music","set disliked of current track to false"),Wt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(G,o.chain(e=>a("Music",`duplicate current track to library playlist "${g(e)}"`)))))),Qt=(0,i.pipe)(R.ask(),R.map(t=>a("Music",`set rating of current track to ${t*20}`))),jt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Ot=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Ht=t=>{let e=g(t),r=c(`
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
  `);return Ot(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(n=>n.trim()==="true"?nt:r)):r},Jt=()=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>{let e=C(t.major)?"favorited":"loved",r=l({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(c(`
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
        `),o.map(E()))})),Yt=()=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>{let e=_(t.major);return(0,i.pipe)(c(`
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

                return ${Ft}
              on error
                return ${Pt}
              end try
            end tell
          else
            return ${It}
          end if
        `),o.map(E()),o.map(Dt))})),Gt=()=>{let t=l({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(c(`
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
    `),o.map(E()))},zt=c(`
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
`),Xt=()=>{let t=l({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(c(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(E()))};var f=require("fp-ts/function"),p=u(require("fp-ts/ReaderTaskEither")),y=u(require("fp-ts/TaskEither"));var d=require("@raycast/api"),lt=require("@raycast/api"),ut=require("fp-ts/lib/function");var m={};w(m,{tap:()=>B,tapLeft:()=>A});var N=u(require("fp-ts/TaskEither"));h(m,require("fp-ts/TaskEither"));var B=t=>e=>N.map(r=>(t?.(r),r))(e),A=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var st=require("@raycast/api"),Zt=()=>(0,st.getPreferenceValues)();function V(){let{disableHUD:t=!1}=Zt();return t}var ct=require("@raycast/api");var K=t=>V()?Promise.resolve():(0,ct.showHUD)(t);var qt=()=>lt.environment.commandMode=="menu-bar",te={is:t=>"shortMessage"in t};function ee(t){let e=te.is(t)?t.shortMessage:t.message;if(qt()){K(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await K("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function U(t,e){let r=typeof e=="string"?()=>{}:e,n=typeof t=="string"?()=>{}:t;return s=>(0,ut.pipe)(s,B(r),A(n),A(console.error),m.mapLeft(ee))}var pt=(t,e)=>r=>Math.max(Math.min(r,e),t);var He=a("Music","pause"),Je=a("Music","play"),Ye=a("Music","stop"),Ge=a("Music","next track"),ze=a("Music","previous track"),Xe=a("Music","playpause"),Ze=(0,f.pipe)(p.ask(),p.map(pt(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),qe=(0,f.pipe)(a("Music","get sound volume"),y.map(parseInt));var re=(0,f.pipe)(a("Music","get shuffle enabled"),y.map(t=>t==="true")),oe=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),mt=(t,e,r)=>(0,f.pipe)(c(`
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
    `),y.map(n=>n.trim()==="true")),tr={get:re,set:oe,toggle:mt("shuffle enabled","true","false")};var er=(0,f.pipe)(a("Music","player state"),y.map(t=>t)),ae=(0,f.pipe)(a("Music","get song repeat"),y.map(t=>t.trim()==="one"||t.trim()==="all")),ie=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),rr={get:ae,set:ie,toggle:mt("song repeat","one","off")};var ce=require("fp-ts/lib/function"),le=u(require("fp-ts/TaskEither"));var lr=l({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function ft(t){let{track:e,favorite:r=!0}=t;return r?await(0,W.pipe)(b.favorite,U(`Failed to favorite the track ${e}`,`Favorited ${e}`))():await(0,W.pipe)(b.unfavorite,U(`Failed to unfavorite the track ${e}`,`Unfavorited ${e}`))()}
