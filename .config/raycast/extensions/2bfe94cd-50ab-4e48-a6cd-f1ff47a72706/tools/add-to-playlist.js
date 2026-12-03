"use strict";var dt=Object.create;var x=Object.defineProperty;var gt=Object.getOwnPropertyDescriptor;var kt=Object.getOwnPropertyNames;var yt=Object.getPrototypeOf,Tt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)x(t,r,{get:e[r],enumerable:!0})},b=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of kt(e))!Tt.call(t,n)&&n!==r&&x(t,n,{get:()=>e[n],enumerable:!(s=gt(e,n))||s.enumerable});return t},E=(t,e,r)=>(b(t,e,"default"),r&&b(r,e,"default")),u=(t,e,r)=>(r=t!=null?dt(yt(t)):{},b(e||!t||!t.__esModule?x(r,"default",{value:t,enumerable:!0}):r,t)),Et=t=>b(x({},"__esModule",{value:!0}),t);var me={};w(me,{default:()=>ft});module.exports=Et(me);var mt=require("fp-ts/lib/function");var bt=require("fp-ts/lib/function"),xt=u(require("fp-ts/TaskEither"));var j=u(require("fp-ts/TaskEither")),O=require("@raycast/utils");var W=require("@raycast/api"),Q=t=>(W.environment.isDevelopment&&console.debug(t),t);function ht(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var c=(t,e=1e4)=>j.tryCatch(()=>(0,O.runAppleScript)(Q(t),[],{timeout:e}),r=>ht(r,t)),a=(t,e)=>c(`tell application "${t}" to ${e}`),g=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),l=t=>Object.entries(t).reduce((e,[r,s],n)=>{let U=`"${n>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${U}`:U},""),h=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var Ee=c(`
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
`);var R={};w(R,{addToLibrary:()=>Wt,addToPlaylist:()=>Ht,dislike:()=>Kt,favorite:()=>at,getCurrentTrack:()=>Jt,getCurrentTrackInfo:()=>Xt,getCurrentTrackRating:()=>jt,getDislike:()=>Vt,getFavorite:()=>Ct,getFavoriteForCurrentTrackId:()=>_t,getMenuBarSnapshot:()=>Yt,removeCurrentTrackFromCurrentPlaylist:()=>Gt,removeFromLibrary:()=>zt,reveal:()=>Lt,setCurrentTrackRating:()=>Qt,undislike:()=>Ut,unfavorite:()=>Bt});var y=u(require("fp-ts/Either")),i=require("fp-ts/function"),$=u(require("fp-ts/Reader")),o=u(require("fp-ts/TaskEither")),L=require("ts-pattern");var P=require("fp-ts/lib/function"),S=u(require("fp-ts/Reader")),M=u(require("fp-ts/TaskEither"));var be=a("Music","activate"),xe=(0,P.pipe)(S.ask(),S.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),J=(0,P.pipe)(a("Music","get name of source 1"),M.orElse(t=>(console.error(t),M.right("Library"))));var Y=require("node:child_process"),G=require("node:util"),Mt=(0,G.promisify)(Y.execFile);async function z(t,...e){let{stdout:r}=await Mt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var v;async function k(){if(v)return v;let t=await z("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return v={major:e,minor:r,patch:s},v}var D=1e4,vt=250,et="__TRACK_ID_MISMATCH__",C=t=>t>=14,$t=t=>t.trim().toLowerCase()==="true",Rt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,_=t=>C(t)?"favorited":"loved",Nt=t=>`get ${_(t)} of current track`,At=(t,e)=>C(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,rt=t=>a("Music",Nt(t)),wt=(t,e)=>c(`
    tell application "Music"
      set expectedTrackId to "${g(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${et}"
      end if

      return (${_(t)} of current track) as text
    end tell
  `),X=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,vt)}))),Z=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${Rt(e)})`:""}.`),It=l({kind:'"not-running"'}),Pt=l({kind:'"no-track"',playerState:"trackPlayerState"}),Dt=l({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),q=t=>(0,L.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Ft=t=>(0,L.match)(t.kind).with("ok",()=>({kind:"ok",playerState:q(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:q(t.playerState)})).otherwise(()=>({kind:"not-running"})),F=(t,e,r,s)=>(0,i.pipe)(t(),o.map($t),o.orElseW(n=>Date.now()-r>=D?o.left(Z(e,n)):(0,i.pipe)(X,o.chainW(()=>F(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=D?o.left(Z(e,s)):(0,i.pipe)(X,o.chainW(()=>F(t,e,r,s))))),ot=t=>(0,i.pipe)(o.tryCatch(()=>k(),y.toError),o.chainW(e=>{let r=()=>rt(e.major);return(0,i.pipe)(a("Music",At(e.major,t)),o.chainW(s=>(0,i.pipe)(F(r,t,Date.now()),o.map(()=>s))))})),Lt=a("Music","reveal current track"),Ct=(0,i.pipe)(o.tryCatch(()=>k(),y.toError),o.chainW(t=>rt(t.major))),_t=t=>(0,i.pipe)(o.tryCatch(()=>k(),y.toError),o.chainW(e=>wt(e.major,t)),o.map(e=>e===et?void 0:e)),at=ot(!0),Bt=ot(!1),Vt=a("Music","get disliked of current track"),Kt=a("Music","set disliked of current track to true"),Ut=a("Music","set disliked of current track to false"),Wt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(J,o.chain(e=>a("Music",`duplicate current track to library playlist "${g(e)}"`)))))),Qt=(0,i.pipe)($.ask(),$.map(t=>a("Music",`set rating of current track to ${t*20}`))),jt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Ot=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Ht=t=>{let e=g(t),r=c(`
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
  `);return Ot(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?at:r)):r},Jt=()=>(0,i.pipe)(o.tryCatch(()=>k(),y.toError),o.chainW(t=>{let e=C(t.major)?"favorited":"loved",r=l({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(c(`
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
        `),o.map(h()))})),Yt=()=>(0,i.pipe)(o.tryCatch(()=>k(),y.toError),o.chainW(t=>{let e=_(t.major);return(0,i.pipe)(c(`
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
                return ${Pt}
              end try
            end tell
          else
            return ${It}
          end if
        `),o.map(h()),o.map(Ft))})),Gt=()=>{let t=l({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(c(`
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
    `),o.map(h()))},zt=c(`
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
    `),o.map(h()))};var f=require("fp-ts/function"),p=u(require("fp-ts/ReaderTaskEither")),T=u(require("fp-ts/TaskEither"));var d=require("@raycast/api"),nt=require("@raycast/api"),ct=require("fp-ts/lib/function");var m={};w(m,{tap:()=>B,tapLeft:()=>A});var N=u(require("fp-ts/TaskEither"));E(m,require("fp-ts/TaskEither"));var B=t=>e=>N.map(r=>(t?.(r),r))(e),A=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var it=require("@raycast/api"),Zt=()=>(0,it.getPreferenceValues)();function V(){let{disableHUD:t=!1}=Zt();return t}var st=require("@raycast/api");var K=t=>V()?Promise.resolve():(0,st.showHUD)(t);var qt=()=>nt.environment.commandMode=="menu-bar",te={is:t=>"shortMessage"in t};function ee(t){let e=te.is(t)?t.shortMessage:t.message;if(qt()){K(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await K("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function lt(t,e){let r=typeof e=="string"?()=>{}:e,s=typeof t=="string"?()=>{}:t;return n=>(0,ct.pipe)(n,B(r),A(s),A(console.error),m.mapLeft(ee))}var ut=(t,e)=>r=>Math.max(Math.min(r,e),t);var He=a("Music","pause"),Je=a("Music","play"),Ye=a("Music","stop"),Ge=a("Music","next track"),ze=a("Music","previous track"),Xe=a("Music","playpause"),Ze=(0,f.pipe)(p.ask(),p.map(ut(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),qe=(0,f.pipe)(a("Music","get sound volume"),T.map(parseInt));var re=(0,f.pipe)(a("Music","get shuffle enabled"),T.map(t=>t==="true")),oe=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),pt=(t,e,r)=>(0,f.pipe)(c(`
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
    `),T.map(s=>s.trim()==="true")),tr={get:re,set:oe,toggle:pt("shuffle enabled","true","false")};var er=(0,f.pipe)(a("Music","player state"),T.map(t=>t)),ae=(0,f.pipe)(a("Music","get song repeat"),T.map(t=>t.trim()==="one"||t.trim()==="all")),ie=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),rr={get:ae,set:ie,toggle:pt("song repeat","one","off")};var ce=require("fp-ts/lib/function"),le=u(require("fp-ts/TaskEither"));var lr=l({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function ft(t){let{playlist:e,track:r}=t;return await(0,mt.pipe)(e,R.addToPlaylist,lt(`Could not add current track ${r} to playlist "${e}"`,`Track added to playlist "${e}"`))()}
