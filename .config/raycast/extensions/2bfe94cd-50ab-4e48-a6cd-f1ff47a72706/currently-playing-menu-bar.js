"use strict";var te=Object.create;var B=Object.defineProperty;var ee=Object.getOwnPropertyDescriptor;var re=Object.getOwnPropertyNames;var oe=Object.getPrototypeOf,ne=Object.prototype.hasOwnProperty;var O=(t,e)=>{for(var r in e)B(t,r,{get:e[r],enumerable:!0})},_=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of re(e))!ne.call(t,i)&&i!==r&&B(t,i,{get:()=>e[i],enumerable:!(o=ee(e,i))||o.enumerable});return t},F=(t,e,r)=>(_(t,e,"default"),r&&_(r,e,"default")),d=(t,e,r)=>(r=t!=null?te(oe(t)):{},_(e||!t||!t.__esModule?B(r,"default",{value:t,enumerable:!0}):r,t)),ae=t=>_(B({},"__esModule",{value:!0}),t);var Pr={};O(Pr,{default:()=>Gt});module.exports=ae(Pr);var a=require("@raycast/api"),Ht=require("@raycast/utils"),st=require("fp-ts/lib/function"),X=d(require("fp-ts/TaskEither")),Jt=d(require("node:fs"));var se=require("fp-ts/lib/function"),ce=d(require("fp-ts/TaskEither"));var pt=d(require("fp-ts/TaskEither")),mt=require("@raycast/utils");var lt=require("@raycast/api"),ut=t=>(lt.environment.isDevelopment&&console.debug(t),t);function ie(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var p=(t,e=1e4)=>pt.tryCatch(()=>(0,mt.runAppleScript)(ut(t),[],{timeout:e}),r=>ie(r,t)),s=(t,e)=>p(`tell application "${t}" to ${e}`),w=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),h=t=>Object.entries(t).reduce((e,[r,o],i)=>{let g=`"${i>0?"$BREAK":""}${r}=" & ${o}`;return e?`${e} & ${g}`:g},""),L=()=>t=>Object.fromEntries(t.split("$BREAK").flatMap(e=>{let r=e.indexOf("=");return r<0?[]:[[e.slice(0,r),e.slice(r+1)]]}));var Dr=p(`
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
				set output to output & ${h({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var R={};O(R,{addToLibrary:()=>$e,addToPlaylist:()=>Fe,dislike:()=>we,favorite:()=>vt,getCurrentTrack:()=>Le,getCurrentTrackInfo:()=>Be,getCurrentTrackRating:()=>Ne,getDislike:()=>Ae,getFavorite:()=>Se,getFavoriteForCurrentTrackId:()=>Me,getMenuBarSnapshot:()=>De,removeCurrentTrackFromCurrentPlaylist:()=>Ce,removeFromLibrary:()=>_e,reveal:()=>xe,setCurrentTrackRating:()=>Ie,undislike:()=>Pe,unfavorite:()=>ve});var N=d(require("fp-ts/Either")),c=require("fp-ts/function"),K=d(require("fp-ts/Reader")),n=d(require("fp-ts/TaskEither")),et=require("ts-pattern");var Z=require("fp-ts/lib/function"),W=d(require("fp-ts/Reader")),U=d(require("fp-ts/TaskEither"));var _r=s("Music","activate"),Br=(0,Z.pipe)(W.ask(),W.map(t=>s("Music",`set shuffle enabled to ${t.toString()}`))),dt=(0,Z.pipe)(s("Music","get name of source 1"),U.orElse(t=>(console.error(t),U.right("Library"))));var gt=require("node:child_process"),kt=require("node:util"),ue=(0,kt.promisify)(gt.execFile);async function ht(t,...e){let{stdout:r}=await ue(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var j;async function I(){if(j)return j;let t=await ht("sw_vers","-productVersion"),[e=0,r=0,o=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return j={major:e,minor:r,patch:o},j}var q=1e4,me=250,xt="__TRACK_ID_MISMATCH__",rt=t=>t>=14,fe=t=>t.trim().toLowerCase()==="true",de=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,ot=t=>rt(t)?"favorited":"loved",ge=t=>`get ${ot(t)} of current track`,ke=(t,e)=>rt(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,St=t=>s("Music",ge(t)),he=(t,e)=>p(`
    tell application "Music"
      set expectedTrackId to "${w(e)}"
      set currentTrackId to (id of current track) as text

      if currentTrackId is not expectedTrackId then
        return "${xt}"
      end if

      return (${ot(t)} of current track) as text
    end tell
  `),yt=(0,c.pipe)(n.right(void 0),n.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,me)}))),Tt=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${q/1e3} seconds${e?` (last check error: ${de(e)})`:""}.`),ye=h({kind:'"not-running"'}),Te=h({kind:'"no-track"',playerState:"trackPlayerState"}),Ee=h({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"}),Et=t=>(0,et.match)(t).with("playing",()=>"playing").with("paused",()=>"paused").otherwise(()=>"stopped"),be=t=>(0,et.match)(t.kind).with("ok",()=>({kind:"ok",playerState:Et(t.playerState),track:{id:t.id,name:t.name??"",artist:t.artist??"",album:t.album??"",duration:t.duration??"",favorited:t.favorited}})).with("no-track",()=>({kind:"no-track",playerState:Et(t.playerState)})).otherwise(()=>({kind:"not-running"})),tt=(t,e,r,o)=>(0,c.pipe)(t(),n.map(fe),n.orElseW(i=>Date.now()-r>=q?n.left(Tt(e,i)):(0,c.pipe)(yt,n.chainW(()=>tt(t,e,r,i)))),n.chainW(i=>i===e?n.right(void 0):Date.now()-r>=q?n.left(Tt(e,o)):(0,c.pipe)(yt,n.chainW(()=>tt(t,e,r,o))))),Mt=t=>(0,c.pipe)(n.tryCatch(()=>I(),N.toError),n.chainW(e=>{let r=()=>St(e.major);return(0,c.pipe)(s("Music",ke(e.major,t)),n.chainW(o=>(0,c.pipe)(tt(r,t,Date.now()),n.map(()=>o))))})),xe=s("Music","reveal current track"),Se=(0,c.pipe)(n.tryCatch(()=>I(),N.toError),n.chainW(t=>St(t.major))),Me=t=>(0,c.pipe)(n.tryCatch(()=>I(),N.toError),n.chainW(e=>he(e.major,t)),n.map(e=>e===xt?void 0:e)),vt=Mt(!0),ve=Mt(!1),Ae=s("Music","get disliked of current track"),we=s("Music","set disliked of current track to true"),Pe=s("Music","set disliked of current track to false"),$e=(0,c.pipe)(s("Music","duplicate current track to source 1"),n.orElse(t=>(console.error(t),(0,c.pipe)(dt,n.chain(e=>s("Music",`duplicate current track to library playlist "${w(e)}"`)))))),Ie=(0,c.pipe)(K.ask(),K.map(t=>s("Music",`set rating of current track to ${t*20}`))),Ne=(0,c.pipe)(s("Music","get rating of current track"),n.map(t=>parseInt(t)),n.map(t=>Math.round(t/20))),Re=t=>/^(favorite|favourite) songs$/i.test(t.trim()),Fe=t=>{let e=w(t),r=p(`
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
  `);return Re(t)?(0,c.pipe)(s("Music",`get smart of playlist "${e}"`),n.chainW(o=>o.trim()==="true"?vt:r)):r},Le=()=>(0,c.pipe)(n.tryCatch(()=>I(),N.toError),n.chainW(t=>{let e=rt(t.major)?"favorited":"loved",r=h({id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});return(0,c.pipe)(p(`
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
        `),n.map(L()))})),De=()=>(0,c.pipe)(n.tryCatch(()=>I(),N.toError),n.chainW(t=>{let e=ot(t.major);return(0,c.pipe)(p(`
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

                return ${Ee}
              on error
                return ${Te}
              end try
            end tell
          else
            return ${ye}
          end if
        `),n.map(L()),n.map(be))})),Ce=()=>{let t=h({name:"tName",artist:"tArtist",album:"tAlbum",playlist:"tPlaylist"});return(0,c.pipe)(p(`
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
    `),n.map(L()))},_e=p(`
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
`),Be=()=>{let t=h({name:"tName",artist:"tArtist",album:"tAlbum"});return(0,c.pipe)(p(`
      set output to ""
        tell application "Music"
          set t to (get current track)
          set tName to name of t
          set tArtist to artist of t
          set tAlbum to album of t
          set output to ${t}
        end tell
      return output
    `),n.map(L()))};var P={};O(P,{getPlayerState:()=>rr,next:()=>He,pause:()=>Ke,play:()=>Ve,position:()=>er,previous:()=>Je,repeat:()=>ar,shuffle:()=>qe,stop:()=>Qe,togglePlay:()=>Ye,volume:()=>tr});var y=require("fp-ts/function"),T=d(require("fp-ts/ReaderTaskEither")),v=d(require("fp-ts/TaskEither"));var M=require("@raycast/api"),Pt=require("@raycast/api"),$t=require("fp-ts/lib/function");var b={};O(b,{tap:()=>nt,tapLeft:()=>Q});var V=d(require("fp-ts/TaskEither"));F(b,require("fp-ts/TaskEither"));var nt=t=>e=>V.map(r=>(t?.(r),r))(e),Q=t=>e=>V.mapLeft(r=>(t?.(r),r))(e);var At=require("@raycast/api"),Oe=()=>(0,At.getPreferenceValues)();function H(){let{disableHUD:t=!1}=Oe();return t}var wt=require("@raycast/api");var J=t=>H()?Promise.resolve():(0,wt.showHUD)(t);var We=()=>Pt.environment.commandMode=="menu-bar",Ue={is:t=>"shortMessage"in t};function je(t){let e=Ue.is(t)?t.shortMessage:t.message;if(We()){J(`Error: ${e}`);return}(0,M.showToast)({title:"Error",message:e,style:M.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>M.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,M.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await J("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function It(t,e){let r=typeof e=="string"?()=>J(e):e,o=typeof t=="string"?()=>{}:t;return H()&&(r=()=>null),i=>(0,$t.pipe)(i,nt(r),Q(o),Q(console.error),b.mapLeft(je))}var Nt=(t,e)=>r=>Math.max(Math.min(r,e),t);var Ke=s("Music","pause"),Ve=s("Music","play"),Qe=s("Music","stop"),He=s("Music","next track"),Je=s("Music","previous track"),Ye=s("Music","playpause"),Ge=(0,y.pipe)(T.ask(),T.map(Nt(0,100)),T.chainTaskEitherKW(t=>s("Music",`set sound volume to ${t}`))),Xe=(0,y.pipe)(s("Music","get sound volume"),v.map(parseInt)),Rt=t=>(0,y.pipe)(p(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),v.map(Number)),Ft=t=>(0,y.pipe)(p(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),v.map(Number)),ze=(0,y.pipe)(s("Music","get shuffle enabled"),v.map(t=>t==="true")),Ze=(0,y.pipe)(T.ask(),T.chainTaskEitherK(t=>s("Music",`set shuffle enabled to ${t.toString()}`))),Lt=(t,e,r)=>(0,y.pipe)(p(`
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
    `),v.map(o=>o.trim()==="true")),qe={get:ze,set:Ze,toggle:Lt("shuffle enabled","true","false")},tr={set:Ge,get:Xe,decrease:(t=10)=>Rt(-t),increase:(t=10)=>Rt(t)},er={rewind:(t=15)=>Ft(-t),fastForward:(t=15)=>Ft(t)},rr=(0,y.pipe)(s("Music","player state"),v.map(t=>t)),or=(0,y.pipe)(s("Music","get song repeat"),v.map(t=>t.trim()==="one"||t.trim()==="all")),nr=(0,y.pipe)(T.ask(),T.chainTaskEitherK(t=>s("Music",`set song repeat to ${t?"one":"off"}`))),ar={get:or,set:nr,toggle:Lt("song repeat","one","off")};var sr=require("fp-ts/lib/function"),cr=d(require("fp-ts/TaskEither"));var fo=h({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var Ct=require("@raycast/api"),_t=require("@raycast/utils"),Bt=require("node:child_process"),Ot=require("node:crypto"),k=d(require("node:fs")),x=d(require("node:path")),Wt=require("node:util"),pr=(0,Wt.promisify)(Bt.execFile),Dt=40,mr=200,Ut=15*1e3,fr=60*1e3,dr=60*1e3,S=x.default.join(Ct.environment.supportPath,"artwork"),at=new Map;function gr(t,e,r){let o=`${t}|${e}|${r}`;return(0,Ot.createHash)("sha1").update(o.toLowerCase()).digest("hex").slice(0,16)}function jt(t){return Date.now()-k.default.statSync(t).mtimeMs}function kr(){let t;try{t=k.default.readdirSync(S)}catch{return}let e=[];for(let r of t){let o=x.default.join(S,r);try{let i=jt(o);r.endsWith(".png")?e.push({file:o,age:i}):r.endsWith(".miss")?i>Ut&&k.default.rmSync(o,{force:!0}):(r.endsWith(".raw")||r.endsWith(".tmp"))&&i>fr&&k.default.rmSync(o,{force:!0})}catch{}}e.sort((r,o)=>r.age-o.age);for(let{file:r}of e.slice(mr))try{k.default.rmSync(r,{force:!0})}catch{}}function hr(t){try{if(jt(t)>dr){let e=new Date;k.default.utimesSync(t,e,e)}return!0}catch{return!1}}async function yr(t,e,r,o){let i=x.default.join(S,`${t}.png`),g=x.default.join(S,`${t}.miss`),m=`${process.pid}-${Date.now()}`,f=x.default.join(S,`${t}.${m}.raw`),E=x.default.join(S,`${t}.${m}.tmp`),$=await(0,_t.runAppleScript)(`
    on run argv
      set rawPath to item 1 of argv
      set expectedArtist to item 2 of argv
      set expectedAlbum to item 3 of argv
      set expectedName to item 4 of argv
      tell application "Music"
        -- Artwork belongs to the track, not playback state, so a stopped player
        -- is fine. No current track at all (e.g. between tracks) is transient.
        try
          set t to current track
        on error
          return "mismatch"
        end try
        if (artist of t) is not expectedArtist or (album of t) is not expectedAlbum then return "mismatch"
        if (name of t) is not expectedName then return "mismatch"
        if (count of artworks of t) is 0 then return "none"
        set d to raw data of artwork 1 of t
      end tell
      set f to open for access (POSIX file rawPath) with write permission
      try
        set eof f to 0
        write d to f
        close access f
      on error
        try
          close access f
        end try
        return "none"
      end try
      return "ok"
    end run
  `,[f,e,r,o],{timeout:5e3}).catch(()=>"none");if($!=="mismatch"){if($==="ok")try{return await pr("/usr/bin/sips",["-s","format","png","-z",String(Dt),String(Dt),f,"--out",E]),k.default.renameSync(E,i),i}catch{}finally{k.default.rmSync(f,{force:!0}),k.default.rmSync(E,{force:!0})}k.default.writeFileSync(g,"")}}async function Kt(t,e,r){let o=gr(t,e,r),i=x.default.join(S,`${o}.png`);if(hr(i))return i;let g=x.default.join(S,`${o}.miss`);try{if(Date.now()-k.default.statSync(g).mtimeMs<Ut)return}catch{}let m=at.get(o);if(m)return m;k.default.mkdirSync(S,{recursive:!0});let f=yr(o,t,e,r).finally(()=>{at.delete(o),kr()});return at.set(o,f),f}var Tr=t=>{let e=t.toLowerCase().trim();if(t.charAt(0)==="("||t.charAt(0)==="["||e.startsWith("feat.")||e.startsWith("ft.")||e.startsWith("featuring"))return t;let r=t.indexOf("("),o=t.indexOf("["),i=t.indexOf(" - "),g=t.match(/(\s+|\()(feat\.|ft\.|featuring)(\s|\))/i),m=g?g.index:-1,f=Math.min(r!==-1?r:1/0,o!==-1?o:1/0,i!==-1?i:1/0,m!==-1?m:1/0);return f!==1/0?t.slice(0,f).trim():t},Y=({name:t,artistName:e,hideArtistName:r,hideTrackTitle:o=!1,maxTextLength:i,cleanupTitle:g})=>{let m=i?Number(i):30;if(m===0)return"";let f=g&&t?Tr(t):t,E=[o?"":f,r?"":e].filter(Boolean).join(" \xB7 ");return E.length<=m?E:E.substring(0,m).trim()+"\u2026"};var l=require("react/jsx-runtime"),{hideArtistName:Er,hideTrackTitle:br,maxTextLength:xr,cleanupTitle:it,hideIconWhenIdle:Sr,iconType:Yt}=(0,a.getPreferenceValues)(),Vt=Yt==="cover-image",Mr=60,vr=40,Ar=" ",G={source:{light:"icon.png",dark:"icon@dark.png"}},wr=(t,e)=>t.length<=e?t:t.substring(0,e).trim()+"\u2026";function D(t,e,r){let o=(0,st.pipe)(t,It(e,r),X.getOrElseW(i=>async()=>{throw i}));return Promise.resolve().then(()=>o())}function Gt(){let{isLoading:t,data:e,mutate:r}=(0,Ht.useCachedPromise)(async()=>{let u=await(0,st.pipe)(R.getMenuBarSnapshot(),X.matchW(()=>({kind:"not-running"}),A=>A))(),C;return Vt&&u.kind==="ok"&&(C=await Kt(u.track.artist,u.track.album,u.track.name).catch(()=>{})),{...u,artworkPath:C}},[],{keepPreviousData:!0}),o=e?.kind==="ok"?e.track:void 0,g=(e?.kind==="ok"?e.playerState:void 0)==="playing",m=o?.favorited==="true",f=e?.artworkPath,E=Vt&&f&&Jt.default.existsSync(f)?f:void 0,$=Yt==="none"?void 0:E?{source:E,mask:a.Image.Mask.RoundedRectangle}:G,ct=o?Y({name:o.name,artistName:o.artist,hideArtistName:Er,hideTrackTitle:br,maxTextLength:xr,cleanupTitle:it}):"",Xt=!$&&!ct?G:$,zt=o?Y({name:o.name,artistName:o.artist,hideArtistName:!0,maxTextLength:String(Mr),cleanupTitle:it}):"",Zt=o?`${Ar}${wr(o.artist,vr)}`:void 0,qt=o?Y({name:o.name,artistName:o.artist,hideArtistName:!1,maxTextLength:"999",cleanupTitle:it}):void 0;return!e||e.kind==="not-running"?(0,l.jsx)(Qt,{title:"Music needs to be opened",isLoading:t}):e.kind==="no-track"||!o?(0,l.jsx)(Qt,{isLoading:t}):(0,l.jsxs)(a.MenuBarExtra,{isLoading:t,icon:Xt,title:ct||void 0,children:[(0,l.jsx)(a.MenuBarExtra.Section,{children:(0,l.jsx)(a.MenuBarExtra.Item,{icon:$,title:zt,subtitle:Zt,tooltip:qt,shortcut:a.Keyboard.Shortcut.Common.Open,onAction:()=>(0,a.open)("music://")})}),g&&(0,l.jsx)(a.MenuBarExtra.Item,{icon:a.Icon.Pause,title:"Pause",onAction:()=>r(D(P.pause,"Failed to pause playback","Playback paused"),{optimisticUpdate(u){return!u||u.kind!=="ok"?u:{...u,playerState:"paused"}}})}),!g&&(0,l.jsx)(a.MenuBarExtra.Item,{icon:a.Icon.Play,title:"Play",onAction:()=>r(D(P.play,"Failed to start playback","Playback started"),{optimisticUpdate(u){return!u||u.kind!=="ok"?u:{...u,playerState:"playing"}}})}),(0,l.jsx)(a.MenuBarExtra.Item,{icon:a.Icon.Forward,title:"Next",onAction:()=>r(D(P.next,"Failed to skip track","Track skipped"))}),(0,l.jsx)(a.MenuBarExtra.Item,{icon:a.Icon.Rewind,title:"Previous",onAction:()=>r(D(P.previous,"Failed to rewind track","Track rewinded"))}),(0,l.jsx)(a.MenuBarExtra.Item,{icon:m?a.Icon.StarDisabled:a.Icon.Star,title:m?"Unfavorite Track":"Favorite Track",onAction:()=>{let u=!m,C=u?R.favorite:R.unfavorite;return r(D(C,u?"Failed to favorite the track":"Failed to unfavorite the track",u?"Favorited":"Unfavorited"),{optimisticUpdate(A){return!A||A.kind!=="ok"?A:{...A,track:{...A.track,favorited:u?"true":"false"}}}})}}),(0,l.jsx)(a.MenuBarExtra.Section,{children:(0,l.jsx)(a.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},onAction:a.openCommandPreferences})})]})}function Qt({title:t="Nothing is playing right now",isLoading:e}){return Sr?null:(0,l.jsxs)(a.MenuBarExtra,{icon:G,isLoading:e,children:[(0,l.jsx)(a.MenuBarExtra.Section,{children:(0,l.jsx)(a.MenuBarExtra.Item,{title:t})}),(0,l.jsx)(a.MenuBarExtra.Section,{children:(0,l.jsx)(a.MenuBarExtra.Item,{title:"Open Music",icon:G,onAction:()=>(0,a.open)("music://")})}),(0,l.jsx)(a.MenuBarExtra.Section,{children:(0,l.jsx)(a.MenuBarExtra.Item,{title:"Configure Command",shortcut:{macOS:{modifiers:["cmd"],key:","},Windows:{modifiers:["ctrl"],key:","}},onAction:a.openCommandPreferences})})]})}
