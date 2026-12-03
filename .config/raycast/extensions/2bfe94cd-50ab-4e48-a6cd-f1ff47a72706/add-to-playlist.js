"use strict";var wt=Object.create;var I=Object.defineProperty;var Lt=Object.getOwnPropertyDescriptor;var Dt=Object.getOwnPropertyNames;var Ft=Object.getPrototypeOf,Ct=Object.prototype.hasOwnProperty;var W=(t,e)=>{for(var r in e)I(t,r,{get:e[r],enumerable:!0})},N=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Dt(e))!Ct.call(t,n)&&n!==r&&I(t,n,{get:()=>e[n],enumerable:!(s=Lt(e,n))||s.enumerable});return t},v=(t,e,r)=>(N(t,e,"default"),r&&N(r,e,"default")),c=(t,e,r)=>(r=t!=null?wt(Ft(t)):{},N(e||!t||!t.__esModule?I(r,"default",{value:t,enumerable:!0}):r,t)),_t=t=>N(I({},"__esModule",{value:!0}),t);var Fe={};W(Fe,{default:()=>It});module.exports=_t(Fe);var g=require("@raycast/api"),Nt=require("fp-ts/lib/function"),Q=c(require("fp-ts/TaskEither"));var u=require("@raycast/api"),Rt=require("@raycast/utils"),Pt=c(require("fp-ts/ReadonlyNonEmptyArray"));var w=require("fp-ts/function"),L=c(require("fp-ts/ReadonlyArray")),R=c(require("fp-ts/string"));var et=c(require("fp-ts/TaskEither")),rt=require("@raycast/utils");var q=require("@raycast/api"),tt=t=>(q.environment.isDevelopment&&console.debug(t),t);function Bt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>et.tryCatch(()=>(0,rt.runAppleScript)(tt(t),[],{timeout:e}),r=>Bt(r,t)),a=(t,e)=>l(`tell application "${t}" to ${e}`),h=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),m=t=>Object.entries(t).reduce((e,[r,s],n)=>{let $=`"${n>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${$}`:$},""),E=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var ot=()=>t=>(0,w.pipe)(t,R.trim,R.split(`
`),L.filter(e=>e.trim().length>0),L.map((0,w.flow)(R.trim,E())));var Pe=require("fp-ts/lib/function"),$e=c(require("fp-ts/TaskEither"));var Kt=require("fp-ts/lib/function"),Ut=c(require("fp-ts/TaskEither"));var je=l(`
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
				set output to output & ${m({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var B={};W(B,{addToLibrary:()=>se,addToPlaylist:()=>ue,dislike:()=>ae,favorite:()=>yt,getCurrentTrack:()=>pe,getCurrentTrackInfo:()=>ge,getCurrentTrackRating:()=>le,getDislike:()=>oe,getFavorite:()=>te,getFavoriteForCurrentTrackId:()=>ee,getMenuBarSnapshot:()=>me,removeCurrentTrackFromCurrentPlaylist:()=>fe,removeFromLibrary:()=>de,reveal:()=>qt,setCurrentTrackRating:()=>ne,undislike:()=>ie,unfavorite:()=>re});var x=c(require("fp-ts/Either")),i=require("fp-ts/function"),_=c(require("fp-ts/Reader")),o=c(require("fp-ts/TaskEither")),G=require("ts-pattern");var H=require("fp-ts/lib/function"),D=c(require("fp-ts/Reader")),F=c(require("fp-ts/TaskEither"));var Je=a("Music","activate"),Ye=(0,H.pipe)(D.ask(),D.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),it=(0,H.pipe)(a("Music","get name of source 1"),F.orElse(t=>(console.error(t),F.right("Library"))));var st=require("node:child_process"),nt=require("node:util"),Ot=(0,nt.promisify)(st.execFile);async function lt(t,...e){let{stdout:r}=await Ot(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var C;async function S(){if(C)return C;let t=await lt("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return C={major:e,minor:r,patch:s},C}var J=1e4,Qt=250,ft="__TRACK_ID_MISMATCH__",z=t=>t>=14,Wt=t=>t.trim().toLowerCase()==="true",jt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,X=t=>z(t)?"favorited":"loved",Ht=t=>`get ${X(t)} of current track`,Jt=(t,e)=>z(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,dt=t=>a("Music",Ht(t)),Yt=(t,e)=>l(`
    tell application "Music"
      set expectedTrackId to "${h(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${ft}"
      end if

      return (${X(t)} of current track) as text
    end tell
  `),ct=(0,i.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Qt)}))),ut=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${J/1e3} seconds${e?` (last check error: ${jt(e)})`:""}.`),Gt=m({kind:'"not-running"'}),zt=m({kind:'"no-track"',playerState:"trackPlayerState"}),Xt=m({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),pt=t=>(0,G.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),Zt=t=>(0,G.match)(t.kind).with("ok",()=>({kind:"ok",playerState:pt(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:pt(t.playerState)})).otherwise(()=>({kind:"not-running"})),Y=(t,e,r,s)=>(0,i.pipe)(t(),o.map(Wt),o.orElseW(n=>Date.now()-r>=J?o.left(ut(e,n)):(0,i.pipe)(ct,o.chainW(()=>Y(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=J?o.left(ut(e,s)):(0,i.pipe)(ct,o.chainW(()=>Y(t,e,r,s))))),gt=t=>(0,i.pipe)(o.tryCatch(()=>S(),x.toError),o.chainW(e=>{let r=()=>dt(e.major);return(0,i.pipe)(a("Music",Jt(e.major,t)),o.chainW(s=>(0,i.pipe)(Y(r,t,Date.now()),o.map(()=>s))))})),qt=a("Music","reveal current track"),te=(0,i.pipe)(o.tryCatch(()=>S(),x.toError),o.chainW(t=>dt(t.major))),ee=t=>(0,i.pipe)(o.tryCatch(()=>S(),x.toError),o.chainW(e=>Yt(e.major,t)),o.map(e=>e===ft?void 0:e)),yt=gt(!0),re=gt(!1),oe=a("Music","get disliked of current track"),ae=a("Music","set disliked of current track to true"),ie=a("Music","set disliked of current track to false"),se=(0,i.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,i.pipe)(it,o.chain(e=>a("Music",`duplicate current track to library playlist "${h(e)}"`)))))),ne=(0,i.pipe)(_.ask(),_.map(t=>a("Music",`set rating of current track to ${t*20}`))),le=(0,i.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),ce=t=>/^(favorite|favourite) songs$/i.test(t.trim()),ue=t=>{let e=h(t),r=l(`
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
  `);return ce(t)?(0,i.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(s=>s.trim()==="true"?yt:r)):r},pe=()=>(0,i.pipe)(o.tryCatch(()=>S(),x.toError),o.chainW(t=>{let e=z(t.major)?"favorited":"loved",r=m({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,i.pipe)(l(`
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
        `),o.map(E()))})),me=()=>(0,i.pipe)(o.tryCatch(()=>S(),x.toError),o.chainW(t=>{let e=X(t.major);return(0,i.pipe)(l(`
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

                return ${Xt}
              on error
                return ${zt}
              end try
            end tell
          else
            return ${Gt}
          end if
        `),o.map(E()),o.map(Zt))})),fe=()=>{let t=m({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,i.pipe)(l(`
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
    `),o.map(E()))},de=l(`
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
`),ge=()=>{let t=m({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,i.pipe)(l(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(E()))};var y=require("fp-ts/function"),f=c(require("fp-ts/ReaderTaskEither")),M=c(require("fp-ts/TaskEither"));var k=require("@raycast/api"),ht=require("@raycast/api"),Et=require("fp-ts/lib/function");var d={};W(d,{tap:()=>Z,tapLeft:()=>U});var K=c(require("fp-ts/TaskEither"));v(d,require("fp-ts/TaskEither"));var Z=t=>e=>K.map(r=>(t?.(r),r))(e),U=t=>e=>K.mapLeft(r=>(t?.(r),r))(e);var Tt=require("@raycast/api"),ye=()=>(0,Tt.getPreferenceValues)();function V(){let{disableHUD:t=!1}=ye();return t}var kt=require("@raycast/api");var O=t=>V()?Promise.resolve():(0,kt.showHUD)(t);var Te=()=>ht.environment.commandMode=="menu-bar",ke={is:t=>"shortMessage"in t};function he(t){let e=ke.is(t)?t.shortMessage:t.message;if(Te()){O(`Error: ${e}`);return}(0,k.showToast)({title:"Error",message:e,style:k.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>k.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,k.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await O("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function bt(t,e){let r=typeof e=="string"?()=>O(e):e,s=typeof t=="string"?()=>{}:t;return V()&&(r=()=>null),n=>(0,Et.pipe)(n,Z(r),U(s),U(console.error),d.mapLeft(he))}var St=(t,e)=>r=>Math.max(Math.min(r,e),t);var Tr=a("Music","pause"),kr=a("Music","play"),hr=a("Music","stop"),Er=a("Music","next track"),br=a("Music","previous track"),Sr=a("Music","playpause"),xr=(0,y.pipe)(f.ask(),f.map(St(0,100)),f.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),Mr=(0,y.pipe)(a("Music","get sound volume"),M.map(parseInt));var Ee=(0,y.pipe)(a("Music","get shuffle enabled"),M.map(t=>t==="true")),be=(0,y.pipe)(f.ask(),f.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),xt=(t,e,r)=>(0,y.pipe)(l(`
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
    `),M.map(s=>s.trim()==="true")),Ar={get:Ee,set:be,toggle:xt("shuffle enabled","true","false")};var vr=(0,y.pipe)(a("Music","player state"),M.map(t=>t)),Se=(0,y.pipe)(a("Music","get song repeat"),M.map(t=>t.trim()==="one"||t.trim()==="all")),xe=(0,y.pipe)(f.ask(),f.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),Rr={get:Se,set:xe,toggle:xt("song repeat","one","off")};var Ne=m({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"}),Ie=t=>t==="all"?"":t,Mt=t=>{let e=`every ${Ie(t)} playlist`;return`
	set pPlaylists to ${e}
	set pIds to the id of ${e}
	set pNames to the name of ${e}
	set pDurations to the duration of ${e}
	set pTimes to the time of ${e}
	set pKinds to the class of ${e}
	repeat with i from 1 to count of pIds
		set pId to item i of pIds
		set pName to item i of pNames
		set pDuration to item i of pDurations
		set pCount to count (tracks of item i of pPlaylists)
		set pTime to item i of pTimes
		set pKind to item i of pKinds
		set output to output & ${Ne} & "
"
    end repeat
`};var vt=t=>l(`
	set output to ""
        tell application "Music"
			${t==="all"?Mt("all"):Mt(t)}
        end tell
	return output
`);var T=require("react/jsx-runtime"),we=t=>t==="user"?"Your Library":t==="subscription"?"Apple Music":t,Le=t=>[{icon:u.Icon.Music,text:t.count},{icon:u.Icon.Clock,text:`${Math.floor(Number(t.duration)/60)} min`}];function $t({kind:t,onKindChange:e,renderActions:r,getAccessories:s=Le}){let{data:n={},isLoading:$}=(0,Rt.useCachedPromise)(async p=>{let A=await vt(p)();if(A._tag==="Left")throw A.left;return Pt.groupBy(b=>b.kind?.split(" ")[0]??"Other")(ot()(A.right))},[t],{onError:async p=>{console.error(p),await(0,u.showToast)(u.Toast.Style.Failure,"Could not get your playlists")}});return(0,T.jsx)(u.List,{isLoading:$,searchBarPlaceholder:"Search A Playlist",searchBarAccessory:e?(0,T.jsxs)(u.List.Dropdown,{tooltip:"Playlist Kind",value:t,onChange:p=>{(p==="all"||p==="user"||p==="subscription")&&e(p)},children:[(0,T.jsx)(u.List.Dropdown.Item,{title:"All",value:"all"}),(0,T.jsx)(u.List.Dropdown.Item,{title:"User",value:"user"}),(0,T.jsx)(u.List.Dropdown.Item,{title:"Apple Music",value:"subscription"})]}):void 0,children:Object.entries(n).filter(([p])=>p!=="library").map(([p,A])=>(0,T.jsx)(u.List.Section,{title:we(p),children:A.map(b=>(0,T.jsx)(u.List.Item,{title:b.name||"Unknown Playlist",accessories:s(b),icon:{source:{light:"icon.png",dark:"icon@dark.png"}},actions:r(b)},b.id))},p))})}var P=require("react/jsx-runtime");function It(){let{pop:t}=(0,g.useNavigation)();return(0,P.jsx)($t,{kind:"user",renderActions:e=>(0,P.jsx)(De,{playlist:e,pop:t})})}function De({playlist:{name:t},pop:e}){let r=`Add to Playlist "${t}"`;return(0,P.jsx)(g.ActionPanel,{title:r,children:(0,P.jsx)(g.Action,{title:r,onAction:async()=>{await(0,Nt.pipe)(t,B.addToPlaylist,Q.chainFirstIOK(()=>()=>e()),Q.chainFirstTaskK(()=>()=>(0,g.closeMainWindow)()),bt("Could not add current track to this playlist",`Track added to playlist "${t}"`))()},icon:g.Icon.PlusCircle})})}
