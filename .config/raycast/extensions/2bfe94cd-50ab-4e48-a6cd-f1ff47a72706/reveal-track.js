"use strict";var dt=Object.create;var S=Object.defineProperty;var gt=Object.getOwnPropertyDescriptor;var kt=Object.getOwnPropertyNames;var Tt=Object.getPrototypeOf,yt=Object.prototype.hasOwnProperty;var M=(t,e)=>{for(var r in e)S(t,r,{get:e[r],enumerable:!0})},x=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of kt(e))!yt.call(t,n)&&n!==r&&S(t,n,{get:()=>e[n],enumerable:!(s=gt(e,n))||s.enumerable});return t},h=(t,e,r)=>(x(t,e,"default"),r&&x(r,e,"default")),l=(t,e,r)=>(r=t!=null?dt(Tt(t)):{},x(e||!t||!t.__esModule?S(r,"default",{value:t,enumerable:!0}):r,t)),Et=t=>x(S({},"__esModule",{value:!0}),t);var ge={};M(ge,{default:()=>de});module.exports=Et(ge);var mt=require("fp-ts/lib/function"),ft=l(require("fp-ts/TaskEither"));var bt=require("fp-ts/lib/function"),xt=l(require("fp-ts/TaskEither"));var O=l(require("fp-ts/TaskEither")),H=require("@raycast/utils");var W=require("@raycast/api"),j=t=>(W.environment.isDevelopment&&console.debug(t),t);function ht(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var c=(t,e=1e4)=>O.tryCatch(()=>(0,H.runAppleScript)(j(t),[],{timeout:e}),r=>ht(r,t)),a=(t,e)=>c(`tell application "${t}" to ${e}`),g=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),u=t=>Object.entries(t).reduce((e,[r,s],n)=>{let U=`"${n>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${U}`:U},""),b=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var xe=c(`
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
`);var A={};M(A,{addToLibrary:()=>jt,addToPlaylist:()=>Yt,dislike:()=>Ut,favorite:()=>at,getCurrentTrack:()=>Gt,getCurrentTrackInfo:()=>qt,getCurrentTrackRating:()=>Ht,getDislike:()=>Qt,getFavorite:()=>Bt,getFavoriteForCurrentTrackId:()=>Vt,getMenuBarSnapshot:()=>zt,removeCurrentTrackFromCurrentPlaylist:()=>Xt,removeFromLibrary:()=>Zt,reveal:()=>_t,setCurrentTrackRating:()=>Ot,undislike:()=>Wt,unfavorite:()=>Kt});var y=l(require("fp-ts/Either")),i=require("fp-ts/function"),N=l(require("fp-ts/Reader")),o=l(require("fp-ts/TaskEither")),B=require("ts-pattern");var k={};M(k,{activate:()=>Mt,getLibraryName:()=>L,setShuffle:()=>vt});var F=require("fp-ts/lib/function"),v=l(require("fp-ts/Reader")),$=l(require("fp-ts/TaskEither"));var Mt=a("Music","activate"),vt=(0,F.pipe)(v.ask(),v.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),L=(0,F.pipe)(a("Music","get name of source 1"),$.orElse(t=>(console.error(t),$.right("Library"))));var Y=require("node:child_process"),G=require("node:util"),$t=(0,G.promisify)(Y.execFile);async function z(t,...e){let{stdout:r}=await $t(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var R;async function T(){if(R)return R;let t=await z("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return R={major:e,minor:r,patch:s},R}var C=1e4,Rt=250,et="__TRACK_ID_MISMATCH__",V=t=>t>=14,Nt=t=>t.trim().toLowerCase()==="true",At=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,K=t=>V(t)?"favorited":"loved",wt=t=>`get ${K(t)} of current track`,It=(t,e)=>V(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,rt=t=>a("Music",wt(t)),Pt=(t,e)=>c(`
    tell application "Music"
      set expectedTrackId to "${g(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${et}"
      end if

      return (${K(t)} of current track) as text
    end tell
  `),X=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Rt)}))),Z=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${C/1e3} seconds${e?` (last check error: ${At(e)})`:""}.`),Dt=u({kind:'"not-running"'}),Ft=u({kind:'"no-track"',playerState:"trackPlayerState"}),Lt=u({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),q=t=>(0,B.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Ct=t=>(0,B.match)(t.kind).with("ok",()=>({kind:"ok",playerState:q(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:q(t.playerState)})).otherwise(()=>({kind:"not-running"})),_=(t,e,r,s)=>(0,i.pipe)(t(),o.map(Nt),o.orElseW(n=>Date.now()-r>=C?o.left(Z(e,n)):(0,i.pipe)(X,o.chainW(()=>_(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=C?o.left(Z(e,s)):(0,i.pipe)(X,o.chainW(()=>_(t,e,r,s))))),ot=t=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(e=>{let r=()=>rt(e.major);return(0,i.pipe)(a("Music",It(e.major,t)),o.chainW(s=>(0,i.pipe)(_(r,t,Date.now()),o.map(()=>s))))})),_t=a("Music","reveal current track"),Bt=(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>rt(t.major))),Vt=t=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(e=>Pt(e.major,t)),o.map(e=>e===et?void 0:e)),at=ot(!0),Kt=ot(!1),Qt=a("Music","get disliked of current track"),Ut=a("Music","set disliked of current track to true"),Wt=a("Music","set disliked of current track to false"),jt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(L,o.chain(e=>a("Music",`duplicate current track to library playlist "${g(e)}"`)))))),Ot=(0,i.pipe)(N.ask(),N.map(t=>a("Music",`set rating of current track to ${t*20}`))),Ht=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Jt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Yt=t=>{let e=g(t),r=c(`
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
  `);return Jt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?at:r)):r},Gt=()=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>{let e=V(t.major)?"favorited":"loved",r=u({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(c(`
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
        `),o.map(b()))})),zt=()=>(0,i.pipe)(o.tryCatch(()=>T(),y.toError),o.chainW(t=>{let e=K(t.major);return(0,i.pipe)(c(`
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

                return ${Lt}
              on error
                return ${Ft}
              end try
            end tell
          else
            return ${Dt}
          end if
        `),o.map(b()),o.map(Ct))})),Xt=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(c(`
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
    `),o.map(b()))},Zt=c(`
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
`),qt=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(c(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(b()))};var f=require("fp-ts/function"),p=l(require("fp-ts/ReaderTaskEither")),E=l(require("fp-ts/TaskEither"));var d=require("@raycast/api"),nt=require("@raycast/api"),ct=require("fp-ts/lib/function");var m={};M(m,{tap:()=>Q,tapLeft:()=>I});var w=l(require("fp-ts/TaskEither"));h(m,require("fp-ts/TaskEither"));var Q=t=>e=>w.map(r=>(t?.(r),r))(e),I=t=>e=>w.mapLeft(r=>(t?.(r),r))(e);var it=require("@raycast/api"),te=()=>(0,it.getPreferenceValues)();function P(){let{disableHUD:t=!1}=te();return t}var st=require("@raycast/api");var D=t=>P()?Promise.resolve():(0,st.showHUD)(t);var ee=()=>nt.environment.commandMode=="menu-bar",re={is:t=>"shortMessage"in t};function oe(t){let e=re.is(t)?t.shortMessage:t.message;if(ee()){D(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await D("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function lt(t,e){let r=typeof e=="string"?()=>D(e):e,s=typeof t=="string"?()=>{}:t;return P()&&(r=()=>null),n=>(0,ct.pipe)(n,Q(r),I(s),I(console.error),m.mapLeft(oe))}var ut=(t,e)=>r=>Math.max(Math.min(r,e),t);var Je=a("Music","pause"),Ye=a("Music","play"),Ge=a("Music","stop"),ze=a("Music","next track"),Xe=a("Music","previous track"),Ze=a("Music","playpause"),qe=(0,f.pipe)(p.ask(),p.map(ut(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),tr=(0,f.pipe)(a("Music","get sound volume"),E.map(parseInt));var ae=(0,f.pipe)(a("Music","get shuffle enabled"),E.map(t=>t==="true")),ie=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),pt=(t,e,r)=>(0,f.pipe)(c(`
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
    `),E.map(s=>s.trim()==="true")),er={get:ae,set:ie,toggle:pt("shuffle enabled","true","false")};var rr=(0,f.pipe)(a("Music","player state"),E.map(t=>t)),se=(0,f.pipe)(a("Music","get song repeat"),E.map(t=>t.trim()==="one"||t.trim()==="all")),ne=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),or={get:se,set:ne,toggle:pt("song repeat","one","off")};var ue=require("fp-ts/lib/function"),pe=l(require("fp-ts/TaskEither"));var ur=u({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var de=(0,mt.pipe)(A.reveal,ft.apFirst(k.activate),lt("Could not display current track"));
