"use strict";var Wt=Object.create;var L=Object.defineProperty;var Kt=Object.getOwnPropertyDescriptor;var Qt=Object.getOwnPropertyNames;var Ut=Object.getPrototypeOf,jt=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var r in e)L(t,r,{get:e[r],enumerable:!0})},I=(t,e,r,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of Qt(e))!jt.call(t,n)&&n!==r&&L(t,n,{get:()=>e[n],enumerable:!(i=Kt(e,n))||i.enumerable});return t},R=(t,e,r)=>(I(t,e,"default"),r&&I(r,e,"default")),c=(t,e,r)=>(r=t!=null?Wt(Ut(t)):{},I(e||!t||!t.__esModule?L(r,"default",{value:t,enumerable:!0}):r,t)),Ht=t=>I(L({},"__esModule",{value:!0}),t);var Qe={};$(Qe,{default:()=>Dt});module.exports=Ht(Qe);var s=require("@raycast/api"),k=require("fp-ts/lib/function"),nt=c(require("fp-ts/Option")),Lt=c(require("fp-ts/string")),Ft=c(require("fp-ts/Task")),E=c(require("fp-ts/TaskEither")),st=require("react");var F=c(require("fp-ts/Option")),J=t=>typeof t=="string"&&t===""?F.none:F.fromNullable(t);var C=require("fp-ts/function"),_=c(require("fp-ts/ReadonlyArray")),N=c(require("fp-ts/string"));var ft=c(require("fp-ts/TaskEither")),dt=require("@raycast/utils");var pt=require("@raycast/api"),mt=t=>(pt.environment.isDevelopment&&console.debug(t),t);function Jt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var u=(t,e=1e4)=>ft.tryCatch(()=>(0,dt.runAppleScript)(mt(t),[],{timeout:e}),r=>Jt(r,t)),a=(t,e)=>u(`tell application "${t}" to ${e}`),f=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),p=t=>Object.entries(t).reduce((e,[r,i],n)=>{let w=`"${n>0?"$BREAK":""}${r}=" & ${i}`;return e?`${e} & ${w}`:w},""),h=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]})),D=7001;var Y=()=>t=>(0,C.pipe)(t,N.trim,N.split(`
`),_.filter(e=>e.trim().length>0),_.map((0,C.flow)(N.trim,h())));var b={};$(b,{getAll:()=>Yt,play:()=>Xt,playMatching:()=>zt,search:()=>Gt});var G=require("fp-ts/lib/function"),X=c(require("fp-ts/TaskEither"));var Yt=u(`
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
`),Gt=t=>{let e=f(t),r=p({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"});return u(`
		set output to ""
		set albumList to {}
		tell application "Music"
			set results to (every track of library playlist 1 whose (album contains "${e}" or artist contains "${e}"))
			repeat with aTrack in results
				set albumName to the album of aTrack
				set trackCount to count (every track of library playlist 1 whose album is albumName)
				tell album of aTrack to if albumList does not contain it then
					set end of albumList to it
					set trackId to the id of aTrack
					set artistName to the artist of aTrack
					set output to output & ${r} & "
"
				end if
			end repeat
		end tell
		return output
	`)},Xt=(t=!1)=>e=>(0,G.pipe)(S.setShuffle(t),X.chain(()=>u(`
			tell application "Music"
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				duplicate (every track of playlist 1 whose album contains "${e}") to playlist "Raycast DJ"
				play playlist "Raycast DJ"
			end tell
		`))),zt=(t=!1)=>({title:e,artist:r})=>{let i=f(e),n=f(r);return(0,G.pipe)(S.setShuffle(t),X.chain(()=>u(`
			tell application "Music"
				set albumTracks to (every track of library playlist 1 whose album is "${i}" and album artist is "${n}")
				if (count of albumTracks) = 0 then
					set albumTracks to (every track of library playlist 1 whose album is "${i}" and artist is "${n}")
				end if
				if (count of albumTracks) = 0 then error "Not found in library" number ${D}
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				-- Music accepts a direct (every track whose \u2026) query as the
				-- duplicate source, but not the same tracks held in a list
				-- variable, so copy them one at a time.
				repeat with aTrack in albumTracks
					duplicate aTrack to playlist "Raycast DJ"
				end repeat
				play playlist "Raycast DJ"
			end tell
		`)))};var K={};$(K,{addToLibrary:()=>ke,addToPlaylist:()=>Se,dislike:()=>Te,favorite:()=>Mt,getCurrentTrack:()=>xe,getCurrentTrackInfo:()=>$e,getCurrentTrackRating:()=>Ee,getDislike:()=>ge,getFavorite:()=>me,getFavoriteForCurrentTrackId:()=>fe,getMenuBarSnapshot:()=>Ae,removeCurrentTrackFromCurrentPlaylist:()=>Me,removeFromLibrary:()=>ve,reveal:()=>pe,setCurrentTrackRating:()=>he,undislike:()=>ye,unfavorite:()=>de});var A=c(require("fp-ts/Either")),l=require("fp-ts/function"),W=c(require("fp-ts/Reader")),o=c(require("fp-ts/TaskEither")),et=require("ts-pattern");var S={};$(S,{activate:()=>Zt,getLibraryName:()=>Z,setShuffle:()=>qt});var z=require("fp-ts/lib/function"),B=c(require("fp-ts/Reader")),O=c(require("fp-ts/TaskEither"));var Zt=a("Music","activate"),qt=(0,z.pipe)(B.ask(),B.map(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),Z=(0,z.pipe)(a("Music","get name of source 1"),O.orElse(t=>(console.error(t),O.right("Library"))));var gt=require("node:child_process"),Tt=require("node:util"),te=(0,Tt.promisify)(gt.execFile);async function yt(t,...e){let{stdout:r}=await te(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var V;async function x(){if(V)return V;let t=await yt("sw_vers","-productVersion"),[e=0,r=0,i=0]=t.trim().split(".").map(n=>Number.parseInt(n,10));return V={major:e,minor:r,patch:i},V}var q=1e4,ee=250,St="__TRACK_ID_MISMATCH__",rt=t=>t>=14,re=t=>t.trim().toLowerCase()==="true",oe=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,ot=t=>rt(t)?"favorited":"loved",ae=t=>`get ${ot(t)} of current track`,ie=(t,e)=>rt(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,xt=t=>a("Music",ae(t)),ne=(t,e)=>u(`
    tell application "Music"
      set expectedTrackId to "${f(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${St}"
      end if

      return (${ot(t)} of current track) as text
    end tell
  `),kt=(0,l.pipe)(o.right(void 0),o.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,ee)}))),ht=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${q/1e3} seconds${e?` (last check error: ${oe(e)})`:""}.`),se=p({kind:'"not-running"'}),le=p({kind:'"no-track"',playerState:"trackPlayerState"}),ce=p({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),Et=t=>(0,et.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),ue=t=>(0,et.match)(t.kind).with("ok",()=>({kind:"ok",playerState:Et(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:Et(t.playerState)})).otherwise(()=>({kind:"not-running"})),tt=(t,e,r,i)=>(0,l.pipe)(t(),o.map(re),o.orElseW(n=>Date.now()-r>=q?o.left(ht(e,n)):(0,l.pipe)(kt,o.chainW(()=>tt(t,e,r,n)))),o.chainW(n=>n===e?o.right(void 0):Date.now()-r>=q?o.left(ht(e,i)):(0,l.pipe)(kt,o.chainW(()=>tt(t,e,r,i))))),At=t=>(0,l.pipe)(o.tryCatch(()=>x(),A.toError),o.chainW(e=>{let r=()=>xt(e.major);return(0,l.pipe)(a("Music",ie(e.major,t)),o.chainW(i=>(0,l.pipe)(tt(r,t,Date.now()),o.map(()=>i))))})),pe=a("Music","reveal current track"),me=(0,l.pipe)(o.tryCatch(()=>x(),A.toError),o.chainW(t=>xt(t.major))),fe=t=>(0,l.pipe)(o.tryCatch(()=>x(),A.toError),o.chainW(e=>ne(e.major,t)),o.map(e=>e===St?void 0:e)),Mt=At(!0),de=At(!1),ge=a("Music","get disliked of current track"),Te=a("Music","set disliked of current track to true"),ye=a("Music","set disliked of current track to false"),ke=(0,l.pipe)(a("Music","duplicate current track to source 1"),o.orElse(t=>(console.error(t),(0,l.pipe)(Z,o.chain(e=>a("Music",`duplicate current track to library playlist "${f(e)}"`)))))),he=(0,l.pipe)(W.ask(),W.map(t=>a("Music",`set rating of current track to ${t*20}`))),Ee=(0,l.pipe)(a("Music","get rating of current track"),o.map(t=>parseInt(t)),o.map(t=>Math.round(t/20))),be=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Se=t=>{let e=f(t),r=u(`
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
  `);return be(t)?(0,l.pipe)(a("Music",`get smart of playlist "${e}"`),o.chainW(i=>i.trim()==="true"?Mt:r)):r},xe=()=>(0,l.pipe)(o.tryCatch(()=>x(),A.toError),o.chainW(t=>{let e=rt(t.major)?"favorited":"loved",r=p({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,l.pipe)(u(`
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
        `),o.map(h()))})),Ae=()=>(0,l.pipe)(o.tryCatch(()=>x(),A.toError),o.chainW(t=>{let e=ot(t.major);return(0,l.pipe)(u(`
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

                return ${ce}
              on error
                return ${le}
              end try
            end tell
          else
            return ${se}
          end if
        `),o.map(h()),o.map(ue))})),Me=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,l.pipe)(u(`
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
    `),o.map(h()))},ve=u(`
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
`),$e=()=>{let t=p({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,l.pipe)(u(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),o.map(h()))};var g=require("fp-ts/function"),m=c(require("fp-ts/ReaderTaskEither")),M=c(require("fp-ts/TaskEither"));var y=require("@raycast/api"),Rt=require("@raycast/api"),Nt=require("fp-ts/lib/function");var d={};$(d,{tap:()=>at,tapLeft:()=>U});var Q=c(require("fp-ts/TaskEither"));R(d,require("fp-ts/TaskEither"));var at=t=>e=>Q.map(r=>(t?.(r),r))(e),U=t=>e=>Q.mapLeft(r=>(t?.(r),r))(e);var vt=require("@raycast/api"),Re=()=>(0,vt.getPreferenceValues)();function j(){let{disableHUD:t=!1}=Re();return t}var $t=require("@raycast/api");var H=t=>j()?Promise.resolve():(0,$t.showHUD)(t);var Ne=()=>Rt.environment.commandMode=="menu-bar",we={is:t=>"shortMessage"in t};function Pe(t){let e=we.is(t)?t.shortMessage:t.message;if(Ne()){H(`Error: ${e}`);return}(0,y.showToast)({title:"Error",message:e,style:y.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>y.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,y.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await H("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function wt(t,e){let r=typeof e=="string"?()=>H(e):e,i=typeof t=="string"?()=>{}:t;return j()&&(r=()=>null),n=>(0,Nt.pipe)(n,at(r),U(i),U(console.error),d.mapLeft(Pe))}var Pt=(t,e)=>r=>Math.max(Math.min(r,e),t);var xr=a("Music","pause"),Ar=a("Music","play"),Mr=a("Music","stop"),vr=a("Music","next track"),$r=a("Music","previous track"),Rr=a("Music","playpause"),Nr=(0,g.pipe)(m.ask(),m.map(Pt(0,100)),m.chainTaskEitherKW(t=>a("Music",`set sound volume to ${t}`))),wr=(0,g.pipe)(a("Music","get sound volume"),M.map(parseInt));var Ie=(0,g.pipe)(a("Music","get shuffle enabled"),M.map(t=>t==="true")),Le=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set shuffle enabled to ${t.toString()}`))),It=(t,e,r)=>(0,g.pipe)(u(`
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
    `),M.map(i=>i.trim()==="true")),Pr={get:Ie,set:Le,toggle:It("shuffle enabled","true","false")};var Ir=(0,g.pipe)(a("Music","player state"),M.map(t=>t)),Fe=(0,g.pipe)(a("Music","get song repeat"),M.map(t=>t.trim()==="one"||t.trim()==="all")),De=(0,g.pipe)(m.ask(),m.chainTaskEitherK(t=>a("Music",`set song repeat to ${t?"one":"off"}`))),Lr={get:Fe,set:De,toggle:It("song repeat","one","off")};var Be=require("fp-ts/lib/function"),Oe=c(require("fp-ts/TaskEither"));var Vr=p({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var lt=require("@raycast/utils"),T=require("react/jsx-runtime"),it=" ";function Dt(){let[t,e]=(0,st.useState)(null),[r,i]=(0,st.useState)(null),{pop:n}=(0,s.useNavigation)(),w=(0,k.pipe)(b.getAll,E.map(Y()),E.matchW(()=>((0,s.showToast)(s.Toast.Style.Failure,"Could not get albums"),[]),(0,k.flow)(J,nt.matchW(()=>e([]),e)))),{isLoading:Ct,revalidate:_t}=(0,lt.usePromise)(w),{isLoading:Bt}=(0,lt.usePromise)(()=>(0,k.pipe)(K.getCurrentTrack(),E.map(i))()),Ot=async v=>{if(e(null),!v||v?.length<1){e(null),await _t();return}await(0,k.pipe)(v,Lt.trim,b.search,E.matchW(()=>((0,s.showToast)(s.Toast.Style.Failure,"Could not get albums"),[]),P=>(0,k.pipe)(P,J,nt.matchW(()=>[],Y()))),Ft.map(e))()},ct=t??[];return(0,T.jsx)(s.List,{isLoading:Ct||Bt,searchBarPlaceholder:"Search A Song By Album Or Artist",onSearchTextChange:Ot,throttle:!0,children:ct.length>0?ct.map(({id:v,name:P,artist:Vt,count:ut})=>(0,T.jsx)(s.List.Item,{title:P??"--",subtitle:Vt??"--",accessories:[{text:ut?`${ut}`:""}],icon:{source:{light:"icon.png",dark:"icon@dark.png"}},actions:(0,T.jsx)(Ke,{name:P,pop:n})},v)):(0,T.jsx)(s.List.EmptyView,{title:`${r?.name??it}`,description:`${r?.album??it}
${r?.artist??it}`,icon:s.Icon.Music})})}function Ke({name:t,pop:e}){let r=`Start Album "${t}"`,i=n=>async()=>{await(0,k.pipe)(t,b.play(n),E.map(()=>(0,s.closeMainWindow)()),wt("Operation failed."))(),e()};return(0,T.jsxs)(s.ActionPanel,{children:[(0,T.jsx)(s.Action,{title:r,onAction:i(!1),icon:s.Icon.Play}),(0,T.jsx)(s.Action,{title:`Shuffle Album ${t}`,onAction:i(!0),icon:s.Icon.Shuffle})]})}
