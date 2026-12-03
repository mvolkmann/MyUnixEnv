"use strict";var bt=Object.create;var x=Object.defineProperty;var xt=Object.getOwnPropertyDescriptor;var St=Object.getOwnPropertyNames;var Mt=Object.getPrototypeOf,vt=Object.prototype.hasOwnProperty;var S=(t,e)=>{for(var r in e)x(t,r,{get:e[r],enumerable:!0})},b=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of St(e))!vt.call(t,c)&&c!==r&&x(t,c,{get:()=>e[c],enumerable:!(s=xt(e,c))||s.enumerable});return t},y=(t,e,r)=>(b(t,e,"default"),r&&b(r,e,"default")),l=(t,e,r)=>(r=t!=null?bt(Mt(t)):{},b(e||!t||!t.__esModule?x(r,"default",{value:t,enumerable:!0}):r,t)),$t=t=>b(x({},"__esModule",{value:!0}),t);var Fe={};S(Fe,{default:()=>De});module.exports=$t(Fe);var W=require("fp-ts/lib/function"),ht=l(require("fp-ts/TaskEither"));var At=require("fp-ts/lib/function"),Nt=l(require("fp-ts/TaskEither"));var J=l(require("fp-ts/TaskEither")),Y=require("@raycast/utils");var O=require("@raycast/api"),H=t=>(O.environment.isDevelopment&&console.debug(t),t);function Rt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var n=(t,e=1e4)=>J.tryCatch(()=>(0,Y.runAppleScript)(H(t),[],{timeout:e}),r=>Rt(r,t)),a=(t,e)=>n(`tell application "${t}" to ${e}`),T=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),u=t=>Object.entries(t).reduce((e,[r,s],c)=>{let j=`"${c>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${j}`:j},""),h=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var Qe=n(`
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
`);var A={};S(A,{addToLibrary:()=>Gt,addToPlaylist:()=>qt,dislike:()=>Jt,favorite:()=>nt,getCurrentTrack:()=>te,getCurrentTrackInfo:()=>ae,getCurrentTrackRating:()=>Xt,getDislike:()=>Ht,getFavorite:()=>Wt,getFavoriteForCurrentTrackId:()=>jt,getMenuBarSnapshot:()=>ee,removeCurrentTrackFromCurrentPlaylist:()=>re,removeFromLibrary:()=>oe,reveal:()=>Ut,setCurrentTrackRating:()=>zt,undislike:()=>Yt,unfavorite:()=>Ot});var E=l(require("fp-ts/Either")),i=require("fp-ts/function"),R=l(require("fp-ts/Reader")),o=l(require("fp-ts/TaskEither")),K=require("ts-pattern");var C=require("fp-ts/lib/function"),M=l(require("fp-ts/Reader")),v=l(require("fp-ts/TaskEither"));var We=a("Music","activate"),je=(0,C.pipe)(M.ask(),M.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),z=(0,C.pipe)(a("Music","get name of source 1"),v.orElse(t=>(console.error(t),v.right("Library"))));var X=require("node:child_process"),Z=require("node:util"),It=(0,Z.promisify)(X.execFile);async function q(t,...e){let{stdout:r}=await It(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var $;async function k(){if($)return $;let t=await q("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(c=>Number.parseInt(c,10));return $={major:e,minor:r,patch:s},$}var _=1e4,Pt=250,at="__TRACK_ID_MISMATCH__",V=t=>t>=14,Dt=t=>t.trim().toLowerCase()==="true",Ft=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,Q=t=>V(t)?"favorited":"loved",Lt=t=>`get ${Q(t)} of current track`,Ct=(t,e)=>V(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,it=t=>a("Music",Lt(t)),_t=(t,e)=>n(`
    tell application "Music"
      set expectedTrackId to "${T(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${at}"
      end if

      return (${Q(t)} of current track) as text
    end tell
  `),tt=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Pt)}))),et=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${_/1e3} seconds${e?` (last check error: ${Ft(e)})`:""}.`),Bt=u({kind:'"not-running"'}),Kt=u({kind:'"no-track"',playerState:"trackPlayerState"}),Vt=u({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),rt=t=>(0,K.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Qt=t=>(0,K.match)(t.kind).with("ok",()=>({kind:"ok",playerState:rt(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:rt(t.playerState)})).otherwise(()=>({kind:"not-running"})),B=(t,e,r,s)=>(0,i.pipe)(t(),o.map(Dt),o.orElseW(c=>Date.now()-r>=_?o.left(et(e,c)):(0,i.pipe)(tt,o.chainW(()=>B(t,e,r,c)))),o.chainW(c=>c===e?o.right(void 0):Date.now()-r>=_?o.left(et(e,s)):(0,i.pipe)(tt,o.chainW(()=>B(t,e,r,s))))),st=t=>(0,i.pipe)(o.tryCatch(()=>k(),E.toError),o.chainW(e=>{let r=()=>it(e.major);return(0,i.pipe)(a("Music",Ct(e.major,t)),o.chainW(s=>(0,i.pipe)(B(r,t,Date.now()),o.map(()=>s))))})),Ut=a("Music","reveal current track"),Wt=(0,i.pipe)(o.tryCatch(()=>k(),E.toError),o.chainW(t=>it(t.major))),jt=t=>(0,i.pipe)(o.tryCatch(()=>k(),E.toError),o.chainW(e=>_t(e.major,t)),o.map(e=>e===at?void 0:e)),nt=st(!0),Ot=st(!1),Ht=a("Music","get disliked of current track"),Jt=a("Music","set disliked of current track to true"),Yt=a("Music","set disliked of current track to false"),Gt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(z,o.chain(e=>a("Music",`duplicate current track to library playlist "${T(e)}"`)))))),zt=(0,i.pipe)(R.ask(),R.map(t=>a("Music",`set rating of current track to ${t*20}`))),Xt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Zt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),qt=t=>{let e=T(t),r=n(`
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
  `);return Zt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?nt:r)):r},te=()=>(0,i.pipe)(o.tryCatch(()=>k(),E.toError),o.chainW(t=>{let e=V(t.major)?"favorited":"loved",r=u({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(n(`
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
        `),o.map(h()))})),ee=()=>(0,i.pipe)(o.tryCatch(()=>k(),E.toError),o.chainW(t=>{let e=Q(t.major);return(0,i.pipe)(n(`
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

                return ${Vt}
              on error
                return ${Kt}
              end try
            end tell
          else
            return ${Bt}
          end if
        `),o.map(h()),o.map(Qt))})),re=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(n(`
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
    `),o.map(h()))},oe=n(`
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
`),ae=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(n(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(h()))};var D={};S(D,{getPlayerState:()=>xe,next:()=>me,pause:()=>le,play:()=>ue,position:()=>be,previous:()=>fe,repeat:()=>ve,shuffle:()=>ye,stop:()=>pe,togglePlay:()=>de,volume:()=>he});var p=require("fp-ts/function"),m=l(require("fp-ts/ReaderTaskEither")),g=l(require("fp-ts/TaskEither"));var d=require("@raycast/api"),ut=require("@raycast/api"),pt=require("fp-ts/lib/function");var f={};S(f,{tap:()=>U,tapLeft:()=>w});var N=l(require("fp-ts/TaskEither"));y(f,require("fp-ts/TaskEither"));var U=t=>e=>N.map(r=>(t?.(r),r))(e),w=t=>e=>N.mapLeft(r=>(t?.(r),r))(e);var ct=require("@raycast/api"),ie=()=>(0,ct.getPreferenceValues)();function I(){let{disableHUD:t=!1}=ie();return t}var lt=require("@raycast/api");var P=t=>I()?Promise.resolve():(0,lt.showHUD)(t);var se=()=>ut.environment.commandMode=="menu-bar",ne={is:t=>"shortMessage"in t};function ce(t){let e=ne.is(t)?t.shortMessage:t.message;if(se()){P(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await P("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function mt(t,e){let r=typeof e=="string"?()=>P(e):e,s=typeof t=="string"?()=>{}:t;return I()&&(r=()=>null),c=>(0,pt.pipe)(c,U(r),w(s),w(console.error),f.mapLeft(ce))}var ft=(t,e)=>r=>Math.max(Math.min(r,e),t);var le=a("Music","pause"),ue=a("Music","play"),pe=a("Music","stop"),me=a("Music","next track"),fe=a("Music","previous track"),de=a("Music","playpause"),ge=(0,p.pipe)(m.ask(),m.map(ft(0,100)),m.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),Te=(0,p.pipe)(a("Music","get sound volume"),g.map(parseInt)),dt=t=>(0,p.pipe)(n(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),g.map(Number)),gt=t=>(0,p.pipe)(n(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),g.map(Number)),ke=(0,p.pipe)(a("Music","get shuffle enabled"),g.map(t=>t==="true")),Ee=(0,p.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),Tt=(t,e,r)=>(0,p.pipe)(n(`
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
    `),g.map(s=>s.trim()==="true")),ye={get:ke,set:Ee,toggle:Tt("shuffle enabled","true","false")},he={set:ge,get:Te,decrease:(t=10)=>dt(-t),increase:(t=10)=>dt(t)},be={rewind:(t=15)=>gt(-t),fastForward:(t=15)=>gt(t)},xe=(0,p.pipe)(a("Music","player state"),g.map(t=>t)),Se=(0,p.pipe)(a("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),Me=(0,p.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),ve={get:Se,set:Me,toggle:Tt("song repeat","one","off")};var Re=require("fp-ts/lib/function"),Ae=l(require("fp-ts/TaskEither"));var hr=u({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var F=require("@raycast/api"),kt=require("fp-ts/lib/function"),Et=l(require("fp-ts/TaskEither")),Ie=500,Pe=async()=>{await new Promise(t=>setTimeout(t,Ie)),await(0,F.launchCommand)({name:"currently-playing-menu-bar",type:F.LaunchType.Background}).catch(()=>{})},yt=t=>(0,kt.pipe)(t,Et.chainFirstTaskK(()=>Pe));var De=(0,W.pipe)(A.dislike,ht.chain(()=>(0,W.pipe)(D.next)),mt("Failed to dislike/skip the track","Disliked & skipped"),yt);
