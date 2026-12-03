"use strict";var ct=Object.create;var b=Object.defineProperty;var lt=Object.getOwnPropertyDescriptor;var ut=Object.getOwnPropertyNames;var pt=Object.getPrototypeOf,mt=Object.prototype.hasOwnProperty;var w=(t,e)=>{for(var r in e)b(t,r,{get:e[r],enumerable:!0})},h=(t,e,r,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of ut(e))!mt.call(t,c)&&c!==r&&b(t,c,{get:()=>e[c],enumerable:!(n=lt(e,c))||n.enumerable});return t},y=(t,e,r)=>(h(t,e,"default"),r&&h(r,e,"default")),l=(t,e,r)=>(r=t!=null?ct(pt(t)):{},h(e||!t||!t.__esModule?b(r,"default",{value:t,enumerable:!0}):r,t)),ft=t=>h(b({},"__esModule",{value:!0}),t);var se={};w(se,{default:()=>st});module.exports=ft(se);var nt=require("fp-ts/lib/function"),A=l(require("fp-ts/TaskEither"));var gt=require("fp-ts/lib/function"),Tt=l(require("fp-ts/TaskEither"));var Q=l(require("fp-ts/TaskEither")),U=require("@raycast/utils");var V=require("@raycast/api"),K=t=>(V.environment.isDevelopment&&console.debug(t),t);function dt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var s=(t,e=1e4)=>Q.tryCatch(()=>(0,U.runAppleScript)(K(t),[],{timeout:e}),r=>dt(r,t)),a=(t,e)=>s(`tell application "${t}" to ${e}`),d=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),u=t=>Object.entries(t).reduce((e,[r,n],c)=>{let B=`"${c>0?"$BREAK":""}${r}=" & ${n}`;return e?`${e} & ${B}`:B},""),E=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var de=s(`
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
`);var $={};w($,{addToLibrary:()=>Ct,addToPlaylist:()=>Kt,dislike:()=>Ft,favorite:()=>et,getCurrentTrack:()=>Qt,getCurrentTrackInfo:()=>Ot,getCurrentTrackRating:()=>Bt,getDislike:()=>Dt,getFavorite:()=>wt,getFavoriteForCurrentTrackId:()=>It,getMenuBarSnapshot:()=>Ut,removeCurrentTrackFromCurrentPlaylist:()=>Wt,removeFromLibrary:()=>jt,reveal:()=>At,setCurrentTrackRating:()=>_t,undislike:()=>Lt,unfavorite:()=>Pt});var T=l(require("fp-ts/Either")),i=require("fp-ts/function"),v=l(require("fp-ts/Reader")),o=l(require("fp-ts/TaskEither")),L=require("ts-pattern");var P=require("fp-ts/lib/function"),x=l(require("fp-ts/Reader")),S=l(require("fp-ts/TaskEither"));var Te=a("Music","activate"),ke=(0,P.pipe)(x.ask(),x.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),j=(0,P.pipe)(a("Music","get name of source 1"),S.orElse(t=>(console.error(t),S.right("Library"))));var O=require("node:child_process"),H=require("node:util"),yt=(0,H.promisify)(O.execFile);async function J(t,...e){let{stdout:r}=await yt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var M;async function g(){if(M)return M;let t=await J("sw_vers","-productVersion"),[e=0,r=0,n=0]=t.trim().split(".").map(c=>Number.parseInt(c,10));return M={major:e,minor:r,patch:n},M}var D=1e4,Et=250,Z="__TRACK_ID_MISMATCH__",C=t=>t>=14,ht=t=>t.trim().toLowerCase()==="true",bt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,_=t=>C(t)?"favorited":"loved",xt=t=>`get ${_(t)} of current track`,St=(t,e)=>C(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,q=t=>a("Music",xt(t)),Mt=(t,e)=>s(`
    tell application "Music"
      set expectedTrackId to "${d(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${Z}"
      end if

      return (${_(t)} of current track) as text
    end tell
  `),Y=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Et)}))),G=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${bt(e)})`:""}.`),vt=u({kind:'"not-running"'}),$t=u({kind:'"no-track"',playerState:"trackPlayerState"}),Rt=u({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),z=t=>(0,L.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Nt=t=>(0,L.match)(t.kind).with("ok",()=>({kind:"ok",playerState:z(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:z(t.playerState)})).otherwise(()=>({kind:"not-running"})),F=(t,e,r,n)=>(0,i.pipe)(t(),o.map(ht),o.orElseW(c=>Date.now()-r>=D?o.left(G(e,c)):(0,i.pipe)(Y,o.chainW(()=>F(t,e,r,c)))),o.chainW(c=>c===e?o.right(void 0):Date.now()-r>=D?o.left(G(e,n)):(0,i.pipe)(Y,o.chainW(()=>F(t,e,r,n))))),tt=t=>(0,i.pipe)(o.tryCatch(()=>g(),T.toError),o.chainW(e=>{let r=()=>q(e.major);return(0,i.pipe)(a("Music",St(e.major,t)),o.chainW(n=>(0,i.pipe)(F(r,t,Date.now()),o.map(()=>n))))})),At=a("Music","reveal current track"),wt=(0,i.pipe)(o.tryCatch(()=>g(),T.toError),o.chainW(t=>q(t.major))),It=t=>(0,i.pipe)(o.tryCatch(()=>g(),T.toError),o.chainW(e=>Mt(e.major,t)),o.map(e=>e===Z?void 0:e)),et=tt(!0),Pt=tt(!1),Dt=a("Music","get disliked of current track"),Ft=a("Music","set disliked of current track to true"),Lt=a("Music","set disliked of current track to false"),Ct=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(j,o.chain(e=>a("Music",`duplicate current track to library playlist "${d(e)}"`)))))),_t=(0,i.pipe)(v.ask(),v.map(t=>a("Music",`set rating of current track to ${t*20}`))),Bt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),Vt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Kt=t=>{let e=d(t),r=s(`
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
  `);return Vt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(n=>n.trim()==="true"?et:r)):r},Qt=()=>(0,i.pipe)(o.tryCatch(()=>g(),T.toError),o.chainW(t=>{let e=C(t.major)?"favorited":"loved",r=u({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(s(`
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
        `),o.map(E()))})),Ut=()=>(0,i.pipe)(o.tryCatch(()=>g(),T.toError),o.chainW(t=>{let e=_(t.major);return(0,i.pipe)(s(`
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
        `),o.map(E()),o.map(Nt))})),Wt=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(s(`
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
    `),o.map(E()))},jt=s(`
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
`),Ot=()=>{let t=u({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(s(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(E()))};var f=require("fp-ts/function"),p=l(require("fp-ts/ReaderTaskEither")),k=l(require("fp-ts/TaskEither"));var N=require("@raycast/api"),Gt=require("@raycast/api"),zt=require("fp-ts/lib/function");var m={};w(m,{tap:()=>rt,tapLeft:()=>ot});var R=l(require("fp-ts/TaskEither"));y(m,require("fp-ts/TaskEither"));var rt=t=>e=>R.map(r=>(t?.(r),r))(e),ot=t=>e=>R.mapLeft(r=>(t?.(r),r))(e);var Ht=require("@raycast/api");var Yt=require("@raycast/api");var at=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ue=a("Music","pause"),We=a("Music","play"),je=a("Music","stop"),Oe=a("Music","next track"),He=a("Music","previous track"),Je=a("Music","playpause"),Ye=(0,f.pipe)(p.ask(),p.map(at(0,100)),p.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),Ge=(0,f.pipe)(a("Music","get sound volume"),k.map(parseInt));var Xt=(0,f.pipe)(a("Music","get shuffle enabled"),k.map(t=>t==="true")),Zt=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),it=(t,e,r)=>(0,f.pipe)(s(`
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
    `),k.map(n=>n.trim()==="true")),ze={get:Xt,set:Zt,toggle:it("shuffle enabled","true","false")};var Xe=(0,f.pipe)(a("Music","player state"),k.map(t=>t)),qt=(0,f.pipe)(a("Music","get song repeat"),k.map(t=>t.trim()==="one"||t.trim()==="all")),te=(0,f.pipe)(p.ask(),p.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),Ze={get:qt,set:te,toggle:it("song repeat","one","off")};var oe=require("fp-ts/lib/function"),ae=l(require("fp-ts/TaskEither"));var ir=u({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});async function st(){return await(0,nt.pipe)($.getCurrentTrack(),A.map(t=>({name:t.name,artist:t.artist})),A.mapLeft(t=>({error:`Could not get currently playing track: ${t}`})))()}
