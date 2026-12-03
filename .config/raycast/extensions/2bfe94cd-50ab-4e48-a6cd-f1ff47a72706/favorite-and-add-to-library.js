"use strict";var gt=Object.create;var S=Object.defineProperty;var kt=Object.getOwnPropertyDescriptor;var Tt=Object.getOwnPropertyNames;var yt=Object.getPrototypeOf,Et=Object.prototype.hasOwnProperty;var P=(t,e)=>{for(var r in e)S(t,r,{get:e[r],enumerable:!0})},x=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Tt(e))!Et.call(t,n)&&n!==r&&S(t,n,{get:()=>e[n],enumerable:!(s=kt(e,n))||s.enumerable});return t},E=(t,e,r)=>(x(t,e,"default"),r&&x(r,e,"default")),l=(t,e,r)=>(r=t!=null?gt(yt(t)):{},x(e||!t||!t.__esModule?S(r,"default",{value:t,enumerable:!0}):r,t)),ht=t=>x(S({},"__esModule",{value:!0}),t);var de={};P(de,{default:()=>fe});module.exports=ht(de);var ft=require("@raycast/api"),W=require("fp-ts/lib/function"),dt=l(require("fp-ts/TaskEither"));var xt=require("fp-ts/lib/function"),St=l(require("fp-ts/TaskEither"));var O=l(require("fp-ts/TaskEither")),H=require("@raycast/utils");var U=require("@raycast/api"),j=t=>(U.environment.isDevelopment&&console.debug(t),t);function bt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var c=(t,e=1e4)=>O.tryCatch(()=>(0,H.runAppleScript)(j(t),[],{timeout:e}),r=>bt(r,t)),a=(t,e)=>c(`tell application "${t}" to ${e}`),g=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),u=t=>Object.entries(t).reduce((e,[r,s],n)=>{let Q=`"${n>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${Q}`:Q},""),h=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var be=c(`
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
`);var b={};P(b,{addToLibrary:()=>Ut,addToPlaylist:()=>Jt,dislike:()=>Wt,favorite:()=>it,getCurrentTrack:()=>Yt,getCurrentTrackInfo:()=>Zt,getCurrentTrackRating:()=>Ot,getDislike:()=>Kt,getFavorite:()=>_t,getFavoriteForCurrentTrackId:()=>Bt,getMenuBarSnapshot:()=>Gt,removeCurrentTrackFromCurrentPlaylist:()=>zt,removeFromLibrary:()=>Xt,reveal:()=>Ct,setCurrentTrackRating:()=>jt,undislike:()=>Qt,unfavorite:()=>Vt});var T=l(require("fp-ts/Either")),i=require("fp-ts/function"),R=l(require("fp-ts/Reader")),o=l(require("fp-ts/TaskEither")),_=require("ts-pattern");var D=require("fp-ts/lib/function"),M=l(require("fp-ts/Reader")),v=l(require("fp-ts/TaskEither"));var Se=a("Music","activate"),Me=(0,D.pipe)(M.ask(),M.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),Y=(0,D.pipe)(a("Music","get name of source 1"),v.orElse(t=>(console.error(t),v.right("Library"))));var G=require("node:child_process"),z=require("node:util"),vt=(0,z.promisify)(G.execFile);async function X(t,...e){let{stdout:r}=await vt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var $;async function k(){if($)return $;let t=await X("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return $={major:e,minor:r,patch:s},$}var L=1e4,$t=250,rt="__TRACK_ID_MISMATCH__",B=t=>t>=14,Rt=t=>t.trim().toLowerCase()==="true",Nt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,V=t=>B(t)?"favorited":"loved",At=t=>`get ${V(t)} of current track`,wt=(t,e)=>B(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,ot=t=>a("Music",At(t)),It=(t,e)=>c(`
    tell application "Music"
      set expectedTrackId to "${g(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${rt}"
      end if

      return (${V(t)} of current track) as text
    end tell
  `),Z=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,$t)}))),q=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${L/1e3} seconds${e?` (last check error: ${Nt(e)})`:""}.`),Pt=u({kind:'"not-running"'}),Ft=u({kind:'"no-track"',playerState:"trackPlayerState"}),Dt=u({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),tt=t=>(0,_.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Lt=t=>(0,_.match)(t.kind).with("ok",()=>({kind:"ok",playerState:tt(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:tt(t.playerState)})).otherwise(()=>({kind:"not-running"})),C=(t,e,r,s)=>(0,i.pipe)(t(),o.map(Rt),o.orElseW(n=>Date.now()-r>=L?o.left(q(e,n)):(0,i.pipe)(Z,o.chainW(()=>C(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=L?o.left(q(e,s)):(0,i.pipe)(Z,o.chainW(()=>C(t,e,r,s))))),at=t=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(e=>{let r=()=>ot(e.major);return(0,i.pipe)(a("Music",wt(e.major,t)),o.chainW(s=>(0,i.pipe)(C(r,t,Date.now()),o.map(()=>s))))})),Ct=a("Music","reveal current track"),_t=(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>ot(t.major))),Bt=t=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(e=>It(e.major,t)),o.map(e=>e===rt?void 0:e)),it=at(!0),Vt=at(!1),Kt=a("Music","get disliked of current track"),Wt=a("Music","set disliked of current track to true"),Qt=a("Music","set disliked of current track to false"),Ut=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(Y,o.chain(e=>a("Music",`duplicate current track to library playlist "${g(e)}"`)))))),jt=(0,i.pipe)(R.ask(),R.map(t=>a("Music",`set rating of current track to ${t*20}`))),Ot=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Ht=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Jt=t=>{let e=g(t),r=c(`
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
  `);return Ht(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?it:r)):r},Yt=()=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>{let e=B(t.major)?"favorited":"loved",r=u({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(c(`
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
        `),o.map(h()))})),Gt=()=>(0,i.pipe)(o.tryCatch(()=>k(),T.toError),o.chainW(t=>{let e=V(t.major);return(0,i.pipe)(c(`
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

                return ${Dt}
              on error
                return ${Ft}
              end try
            end tell
          else
            return ${Pt}
          end if
        `),o.map(h()),o.map(Lt))})),zt=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(c(`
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
    `),o.map(h()))},Xt=c(`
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
`),Zt=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(c(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(h()))};var f=require("fp-ts/function"),p=l(require("fp-ts/ReaderTaskEither")),y=l(require("fp-ts/TaskEither"));var d=require("@raycast/api"),ct=require("@raycast/api"),lt=require("fp-ts/lib/function");var m={};P(m,{tap:()=>K,tapLeft:()=>A});var N=l(require("fp-ts/TaskEither"));E(m,require("fp-ts/TaskEither"));var K=t=>e=>N.map(r=>(t?.(r),r))(e),A=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var st=require("@raycast/api"),qt=()=>(0,st.getPreferenceValues)();function w(){let{disableHUD:t=!1}=qt();return t}var nt=require("@raycast/api");var I=t=>w()?Promise.resolve():(0,nt.showHUD)(t);var te=()=>ct.environment.commandMode=="menu-bar",ee={is:t=>"shortMessage"in t};function re(t){let e=ee.is(t)?t.shortMessage:t.message;if(te()){I(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await I("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function ut(t,e){let r=typeof e=="string"?()=>I(e):e,s=typeof t=="string"?()=>{}:t;return w()&&(r=()=>null),n=>(0,lt.pipe)(n,K(r),A(s),A(console.error),m.mapLeft(re))}var pt=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ye=a("Music","pause"),Ge=a("Music","play"),ze=a("Music","stop"),Xe=a("Music","next track"),Ze=a("Music","previous track"),qe=a("Music","playpause"),tr=(0,f.pipe)(p.ask(),p.map(pt(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),er=(0,f.pipe)(a("Music","get sound volume"),y.map(parseInt));var oe=(0,f.pipe)(a("Music","get shuffle enabled"),y.map(t=>t==="true")),ae=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),mt=(t,e,r)=>(0,f.pipe)(c(`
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
    `),y.map(s=>s.trim()==="true")),rr={get:oe,set:ae,toggle:mt("shuffle enabled","true","false")};var or=(0,f.pipe)(a("Music","player state"),y.map(t=>t)),ie=(0,f.pipe)(a("Music","get song repeat"),y.map(t=>t.trim()==="one"||t.trim()==="all")),se=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),ar={get:ie,set:se,toggle:mt("song repeat","one","off")};var le=require("fp-ts/lib/function"),ue=l(require("fp-ts/TaskEither"));var pr=u({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var fe=async()=>{await(0,ft.closeMainWindow)(),await(0,W.pipe)(b.favorite,dt.chainW(()=>(0,W.pipe)(b.addToLibrary)),ut("Failed to save/favorite the track","Favorited & added to library"))()};
