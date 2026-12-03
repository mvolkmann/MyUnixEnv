"use strict";var yt=Object.create;var R=Object.defineProperty;var Et=Object.getOwnPropertyDescriptor;var ht=Object.getOwnPropertyNames;var bt=Object.getPrototypeOf,St=Object.prototype.hasOwnProperty;var C=(t,e)=>{for(var r in e)R(t,r,{get:e[r],enumerable:!0})},v=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let c of ht(e))!St.call(t,c)&&c!==r&&R(t,c,{get:()=>e[c],enumerable:!(s=Et(e,c))||s.enumerable});return t},S=(t,e,r)=>(v(t,e,"default"),r&&v(r,e,"default")),u=(t,e,r)=>(r=t!=null?yt(bt(t)):{},v(e||!t||!t.__esModule?R(r,"default",{value:t,enumerable:!0}):r,t)),xt=t=>v(R({},"__esModule",{value:!0}),t);var ye={};C(ye,{default:()=>Tt});module.exports=xt(ye);var n=require("@raycast/api");var Y=require("@raycast/api");var J=require("@raycast/api"),Mt=()=>(0,J.getPreferenceValues)();function $(){let{disableHUD:t=!1}=Mt();return t}var y=t=>$()?Promise.resolve():(0,Y.showHUD)(t);var j=require("fp-ts/lib/function"),D=u(require("fp-ts/TaskEither")),F=require("react");var Rt=require("fp-ts/lib/function"),$t=u(require("fp-ts/TaskEither"));var X=u(require("fp-ts/TaskEither")),Z=require("@raycast/utils");var G=require("@raycast/api"),z=t=>(G.environment.isDevelopment&&console.debug(t),t);function vt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>X.tryCatch(()=>(0,Z.runAppleScript)(z(t),[],{timeout:e}),r=>vt(r,t)),a=(t,e)=>l(`tell application "${t}" to ${e}`),k=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),p=t=>Object.entries(t).reduce((e,[r,s],c)=>{let H=`"${c>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${H}`:H},""),x=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var Ae=l(`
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
`);var M={};C(M,{addToLibrary:()=>Jt,addToPlaylist:()=>Xt,dislike:()=>jt,favorite:()=>pt,getCurrentTrack:()=>Zt,getCurrentTrackInfo:()=>re,getCurrentTrackRating:()=>Gt,getDislike:()=>Ot,getFavorite:()=>Wt,getFavoriteForCurrentTrackId:()=>Qt,getMenuBarSnapshot:()=>qt,removeCurrentTrackFromCurrentPlaylist:()=>te,removeFromLibrary:()=>ee,reveal:()=>Kt,setCurrentTrackRating:()=>Yt,undislike:()=>Ht,unfavorite:()=>Ut});var h=u(require("fp-ts/Either")),i=require("fp-ts/function"),I=u(require("fp-ts/Reader")),o=u(require("fp-ts/TaskEither")),W=require("ts-pattern");var B=require("fp-ts/lib/function"),A=u(require("fp-ts/Reader")),N=u(require("fp-ts/TaskEither"));var we=a("Music","activate"),Ie=(0,B.pipe)(A.ask(),A.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),tt=(0,B.pipe)(a("Music","get name of source 1"),N.orElse(t=>(console.error(t),N.right("Library"))));var et=require("node:child_process"),rt=require("node:util"),Nt=(0,rt.promisify)(et.execFile);async function ot(t,...e){let{stdout:r}=await Nt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var w;async function E(){if(w)return w;let t=await ot("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(c=>Number.parseInt(c,10));return w={major:e,minor:r,patch:s},w}var V=1e4,wt=250,ct="__TRACK_ID_MISMATCH__",Q=t=>t>=14,It=t=>t.trim().toLowerCase()==="true",Pt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,U=t=>Q(t)?"favorited":"loved",Lt=t=>`get ${U(t)} of current track`,Dt=(t,e)=>Q(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,lt=t=>a("Music",Lt(t)),Ft=(t,e)=>l(`
    tell application "Music"
      set expectedTrackId to "${k(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${ct}"
      end if

      return (${U(t)} of current track) as text
    end tell
  `),at=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,wt)}))),it=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${V/1e3} seconds${e?` (last check error: ${Pt(e)})`:""}.`),Ct=p({kind:'"not-running"'}),_t=p({kind:'"no-track"',playerState:"trackPlayerState"}),Bt=p({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),nt=t=>(0,W.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Vt=t=>(0,W.match)(t.kind).with("ok",()=>({kind:"ok",playerState:nt(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:nt(t.playerState)})).otherwise(()=>({kind:"not-running"})),K=(t,e,r,s)=>(0,i.pipe)(t(),o.map(It),o.orElseW(c=>Date.now()-r>=V?o.left(it(e,c)):(0,i.pipe)(at,o.chainW(()=>K(t,e,r,c)))),o.chainW(c=>c===e?o.right(void 0):Date.now()-r>=V?o.left(it(e,s)):(0,i.pipe)(at,o.chainW(()=>K(t,e,r,s))))),ut=t=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(e=>{let r=()=>lt(e.major);return(0,i.pipe)(a("Music",Dt(e.major,t)),o.chainW(s=>(0,i.pipe)(K(r,t,Date.now()),o.map(()=>s))))})),Kt=a("Music","reveal current track"),Wt=(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>lt(t.major))),Qt=t=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(e=>Ft(e.major,t)),o.map(e=>e===ct?void 0:e)),pt=ut(!0),Ut=ut(!1),Ot=a("Music","get disliked of current track"),jt=a("Music","set disliked of current track to true"),Ht=a("Music","set disliked of current track to false"),Jt=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(tt,o.chain(e=>a("Music",`duplicate current track to library playlist "${k(e)}"`)))))),Yt=(0,i.pipe)(I.ask(),I.map(t=>a("Music",`set rating of current track to ${t*20}`))),Gt=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),zt=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Xt=t=>{let e=k(t),r=l(`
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
  `);return zt(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?pt:r)):r},Zt=()=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>{let e=Q(t.major)?"favorited":"loved",r=p({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(l(`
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
        `),o.map(x()))})),qt=()=>(0,i.pipe)(o.tryCatch(()=>E(),h.toError),o.chainW(t=>{let e=U(t.major);return(0,i.pipe)(l(`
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

                return ${Bt}
              on error
                return ${_t}
              end try
            end tell
          else
            return ${Ct}
          end if
        `),o.map(x()),o.map(Vt))})),te=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(l(`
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
    `),o.map(x()))},ee=l(`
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
`),re=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(l(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(x()))};var d=require("fp-ts/function"),m=u(require("fp-ts/ReaderTaskEither")),b=u(require("fp-ts/TaskEither"));var g=require("@raycast/api"),mt=require("@raycast/api"),ft=require("fp-ts/lib/function");var f={};C(f,{tap:()=>O,tapLeft:()=>L});var P=u(require("fp-ts/TaskEither"));S(f,require("fp-ts/TaskEither"));var O=t=>e=>P.map(r=>(t?.(r),r))(e),L=t=>e=>P.mapLeft(r=>(t?.(r),r))(e);var oe=()=>mt.environment.commandMode=="menu-bar",ae={is:t=>"shortMessage"in t};function ie(t){let e=ae.is(t)?t.shortMessage:t.message;if(oe()){y(`Error: ${e}`);return}(0,g.showToast)({title:"Error",message:e,style:g.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>g.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,g.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await y("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function dt(t,e){let r=typeof e=="string"?()=>y(e):e,s=typeof t=="string"?()=>{}:t;return $()&&(r=()=>null),c=>(0,ft.pipe)(c,O(r),L(s),L(console.error),f.mapLeft(ie))}var gt=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ze=a("Music","pause"),qe=a("Music","play"),tr=a("Music","stop"),er=a("Music","next track"),rr=a("Music","previous track"),or=a("Music","playpause"),ar=(0,d.pipe)(m.ask(),m.map(gt(0,100)),m.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),ir=(0,d.pipe)(a("Music","get sound volume"),b.map(parseInt));var ne=(0,d.pipe)(a("Music","get shuffle enabled"),b.map(t=>t==="true")),se=(0,d.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),kt=(t,e,r)=>(0,d.pipe)(l(`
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
    `),b.map(s=>s.trim()==="true")),nr={get:ne,set:se,toggle:kt("shuffle enabled","true","false")};var sr=(0,d.pipe)(a("Music","player state"),b.map(t=>t)),ce=(0,d.pipe)(a("Music","get song repeat"),b.map(t=>t.trim()==="one"||t.trim()==="all")),le=(0,d.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),cr={get:ce,set:le,toggle:kt("song repeat","one","off")};var me=require("fp-ts/lib/function"),fe=u(require("fp-ts/TaskEither"));var gr=p({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var T=require("react/jsx-runtime"),ke=[0,1,2,3,4,5];function Tt(){let[t,e]=(0,F.useState)(null);return(0,F.useEffect)(()=>{(0,j.pipe)(M.getCurrentTrack(),dt(r=>r,e))()},[]),(0,T.jsx)(n.List,{isLoading:!t,children:(0,T.jsx)(n.List.Section,{title:t?`${t.name} - ${t.artist}`:void 0,children:ke.map(r=>(0,T.jsx)(n.List.Item,{title:r.toString(),icon:n.Icon.Star,actions:(0,T.jsx)(Te,{value:r})},r))})})}function Te({value:t}){let{pop:e}=(0,n.useNavigation)();return(0,T.jsx)(n.ActionPanel,{children:(0,T.jsx)(n.Action,{title:"Rate track",onAction:async()=>{await(0,j.pipe)(M.setCurrentTrackRating(t),D.mapLeft(c=>{console.error(c),(0,n.showToast)(n.Toast.Style.Failure,"Could not rate this track")}),D.map(()=>{y("Rated "+"\u2B50".repeat(t)),(0,n.closeMainWindow)()}))(),e()},icon:n.Icon.Stars})})}
