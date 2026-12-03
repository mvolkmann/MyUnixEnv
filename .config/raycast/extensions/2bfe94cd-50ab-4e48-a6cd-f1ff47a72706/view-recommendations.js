"use strict";var ze=Object.create;var J=Object.defineProperty;var Qe=Object.getOwnPropertyDescriptor;var He=Object.getOwnPropertyNames;var Ye=Object.getPrototypeOf,Je=Object.prototype.hasOwnProperty;var $=(t,e)=>{for(var r in e)J(t,r,{get:e[r],enumerable:!0})},Y=(t,e,r,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let a of He(e))!Je.call(t,a)&&a!==r&&J(t,a,{get:()=>e[a],enumerable:!(o=Qe(e,a))||o.enumerable});return t},U=(t,e,r)=>(Y(t,e,"default"),r&&Y(r,e,"default")),p=(t,e,r)=>(r=t!=null?ze(Ye(t)):{},Y(e||!t||!t.__esModule?J(r,"default",{value:t,enumerable:!0}):r,t)),qe=t=>Y(J({},"__esModule",{value:!0}),t);var uo={};$(uo,{default:()=>co});module.exports=qe(uo);var c=require("@raycast/api"),je=require("@raycast/utils"),Ue=require("fp-ts/lib/function"),Ke=p(require("fp-ts/Task")),We=p(require("fp-ts/TaskEither")),mt=require("react");var s=require("@raycast/api"),ut=require("fp-ts/lib/function"),Le=p(require("fp-ts/Task")),K=p(require("fp-ts/TaskEither"));var L=require("@raycast/api"),I=p(require("fp-ts/Either")),C=p(require("fp-ts/TaskEither"));var y=require("@raycast/api"),Ut=require("@raycast/utils"),Yt=require("react/jsx-runtime"),gt="https://apple-music-oauth.raycast.com",Xe="https://api.music.apple.com",Kt="raycast",Vt="apple-music.developer-token",Ze=3600*1e3,tr="/v1/me/storefront",P=new y.OAuth.PKCEClient({redirectMethod:y.OAuth.RedirectMethod.Web,providerName:"Apple Music",providerId:"apple-music",description:"Connect your Apple Music account"});function q(t){y.environment.isDevelopment&&console.debug(`[AppleMusicAuth] ${t}`)}var Wt=[];function Gt(t){Wt.push(t)}async function yt(){await P.removeTokens();for(let t of Wt)await t()}async function er(t,e){let r=new URLSearchParams;r.append("client_id",Kt),r.append("code",e),r.append("code_verifier",t.codeVerifier),r.append("grant_type","authorization_code"),r.append("redirect_uri",t.redirectURI);let o=await fetch(`${gt}/token`,{method:"POST",body:r});if(!o.ok)throw console.error("fetch tokens error:",await o.text()),new Error(o.statusText);return await o.json()}async function jt(){let t=await P.getTokens();if(t?.accessToken){if(!t.isExpired())return t.accessToken;q("stored user token reported expired; discarding and re-authorizing"),await yt()}let e=await P.authorizationRequest({endpoint:`${gt}/authorize`,clientId:Kt,scope:""}),{authorizationCode:r}=await P.authorize(e),o=await er(e,r);return await P.setTokens(o),o.access_token}async function rr(t){try{let e=await Qt(tr,t);return e.status!==401&&e.status!==403}catch(e){return q(`token probe could not reach Apple, assuming the token is fine: ${e}`),!0}}async function or(){let t=(await P.getTokens())?.accessToken,e=await jt();return e!==t||await rr(e)?e:(q("Apple rejected the stored user token; clearing it and signing in again"),await yt(),jt())}var zt=(0,Ut.withAccessToken)({authorize:or,client:P});async function ar(){await yt()}function N(){return(0,Yt.jsx)(y.Action,{title:"Sign out of Apple Music",icon:y.Icon.Logout,style:y.Action.Style.Destructive,shortcut:{modifiers:["cmd","shift"],key:"x"},onAction:async()=>{await ar(),await(0,y.showToast)({style:y.Toast.Style.Success,title:"Signed Out",message:"Reopen this command to sign in again."})}})}async function ir(){let t=await y.LocalStorage.getItem(Vt);if(t)try{let a=JSON.parse(t);if(a.token&&a.expiresAtMs-Ze>Date.now())return a.token}catch{}let e=await fetch(`${gt}/developer-token`);if(!e.ok)throw console.error("fetch developer token error:",await e.text()),new Error(e.statusText);let{developer_token:r,expires_at:o}=await e.json();if(r&&typeof o=="number"){let a={token:r,expiresAtMs:o*1e3};await y.LocalStorage.setItem(Vt,JSON.stringify(a))}else q("/developer-token returned no expires_at; not caching");return r}async function Qt(t,e,r){let o=await ir();return fetch(`${Xe}${t}`,{...r,headers:{...r?.headers,Authorization:`Bearer ${o}`,"Music-User-Token":e}})}async function Ht(t,e){return Qt(t,(await P.getTokens())?.accessToken??"",e)}var nr=5,ht=500,sr=6e4,lr=1440*60*1e3,cr=3600*1e3,Jt=100,bt=new L.Cache({namespace:"catalog-api"}),X="catalog-storefront",D=0;Gt(()=>(D++,bt.clear(),L.LocalStorage.removeItem(X)));var ur=t=>new Promise(e=>setTimeout(e,t));function pr(t,e){if(t){let r=Number(t);if(Number.isFinite(r))return Math.max(ht,r*1e3);let o=Date.parse(t);if(Number.isFinite(o))return Math.max(ht,o-Date.now())}return Math.min(sr,Math.max(ht,1e3*2**e))}async function _(t,e){let r=0;for(;;){let o=await Ht(t,e);if(o.status!==429||r>=nr)return o;await ur(pr(o.headers.get("Retry-After"),r)),r++}}async function Xt(t,e=lr){let r=bt.get(t);if(r)try{let{at:u,data:h}=JSON.parse(r);if(Date.now()-u<e)return h}catch{}let o=D,a=await _(t);if(!a.ok)throw new Error(`Apple Music API ${a.status} for ${t.split("?")[0]}`);let m=await a.json();return o===D&&bt.set(t,JSON.stringify({at:Date.now(),data:m})),m}async function kt(){let t=await L.LocalStorage.getItem(X);if(t)return t;let e=D,r=await _("/v1/me/storefront");if(!r.ok)throw new Error(`storefront lookup failed (${r.status})`);let a=(await r.json()).data?.[0]?.id;if(!a)throw new Error("storefront lookup returned no id");return e===D&&(await L.LocalStorage.setItem(X,a),e!==D&&await L.LocalStorage.removeItem(X)),a}function F(t,e){return t?t.replace("{w}",String(e)).replace("{h}",String(e)):null}var Zt=t=>t==="clean"||t==="explicit"?t:null,te=t=>({id:t.id,title:t.attributes?.name??"",artist:t.attributes?.artistName??"",album:t.attributes?.albumName??"",durationMs:t.attributes?.durationInMillis??null,artwork:t.attributes?.artwork?.url??null,url:t.attributes?.url??null,contentRating:Zt(t.attributes?.contentRating),playable:!!t.attributes?.playParams}),ee=t=>({id:t.id,title:t.attributes?.name??"",artist:t.attributes?.artistName??"",trackCount:t.attributes?.trackCount??0,releaseDate:t.attributes?.releaseDate??null,artwork:t.attributes?.artwork?.url??null,url:t.attributes?.url??null,contentRating:Zt(t.attributes?.contentRating)}),qt=(t,e=!1)=>({id:t.id,title:t.attributes?.name??"",curator:t.attributes?.curatorName??(e?"Your Library":""),artwork:t.attributes?.artwork?.url??null,url:t.attributes?.url??null,fromLibrary:e});var re=t=>C.tryCatch(async()=>{let e=await kt(),o=(await Xt(`/v1/catalog/${e}/albums/${t}?include=tracks`)).data?.[0];return o?{album:ee(o),tracks:(o.relationships?.tracks?.data??[]).map(te)}:null},I.toError),oe=(t,e)=>C.tryCatch(async()=>{let r=await kt(),o=await _(`/v1/catalog/${r}/${t}/${encodeURIComponent(e)}?include=library`);if(!o.ok)throw new Error(`Apple Music API ${o.status}`);return((await o.json()).data?.[0]?.relationships?.library?.data?.length??0)>0},I.toError),ae=(t,e)=>C.tryCatch(async()=>{let r=await _(`/v1/me/library?ids[${t}]=${encodeURIComponent(e)}`,{method:"POST"});if(!r.ok){let o=await r.text().catch(()=>"");throw new Error(`Apple Music API ${r.status}${o?`: ${o.slice(0,200)}`:""}`)}},I.toError),ie=(t,e)=>C.tryCatch(async()=>{let r=new Set;if(e.length===0)return r;let o=await kt();for(let a=0;a<e.length;a+=Jt){let m=e.slice(a,a+Jt),u=await _(`/v1/catalog/${o}/${t}?ids=${m.map(encodeURIComponent).join(",")}&include=library`);if(!u.ok)throw new Error(`Apple Music API ${u.status}`);let h=await u.json();for(let Q of h.data??[])(Q.relationships?.library?.data?.length??0)>0&&r.add(Q.id)}return r},I.toError),ne=()=>C.tryCatch(async()=>{let t=new Map,e="/v1/me/library/playlists?limit=100&include=catalog";for(;e;){let r=await _(e);if(!r.ok)throw new Error(`Apple Music API ${r.status}`);let o=await r.json();for(let a of o.data??[]){let m=a.attributes?.playParams?.globalId??a.relationships?.catalog?.data?.[0]?.id;m&&t.set(m,{libraryId:a.id,canEdit:!!a.attributes?.canEdit})}e=o.next}return t},I.toError),se=()=>C.tryCatch(async()=>{let t=await Xt("/v1/me/recommendations",cr),e=[];for(let r of t.data??[]){let o={id:r.id,title:r.attributes?.title?.stringForDisplay??"",albums:[],playlists:[],songs:[]};for(let a of r.relationships?.contents?.data??[])a.type==="albums"?o.albums.push(ee(a)):a.type==="playlists"?o.playlists.push(qt(a)):a.type==="library-playlists"?o.playlists.push(qt(a,!0)):a.type==="songs"&&o.songs.push(te(a));o.albums.length+o.playlists.length+o.songs.length>0&&e.push(o)}return e},I.toError);var ce=require("@raycast/api");var le=require("@raycast/api"),mr=()=>(0,le.getPreferenceValues)();function Tt(){let{disableHUD:t=!1}=mr();return t}var Et=t=>Tt()?Promise.resolve():(0,ce.showHUD)(t);var me=p(require("fp-ts/TaskEither")),de=require("@raycast/utils");var ue=require("@raycast/api"),pe=t=>(ue.environment.isDevelopment&&console.debug(t),t);function dr(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var d=(t,e=1e4)=>me.tryCatch(()=>(0,de.runAppleScript)(pe(t),[],{timeout:e}),r=>dr(r,t)),n=(t,e)=>d(`tell application "${t}" to ${e}`),f=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),T=t=>Object.entries(t).reduce((e,[r,o],a)=>{let m=`"${a>0?"$BREAK":""}${r}=" & ${o}`;return e?`${e} & ${m}`:m},"");var v=7001,fe=t=>t.message.includes(`(${v})`);var Z={};$(Z,{getAll:()=>fr,play:()=>yr,playMatching:()=>hr,search:()=>gr});var St=require("fp-ts/lib/function"),At=p(require("fp-ts/TaskEither"));var fr=d(`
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
				set output to output & ${T({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`),gr=t=>{let e=f(t),r=T({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"});return d(`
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
	`)},yr=(t=!1)=>e=>(0,St.pipe)(A.setShuffle(t),At.chain(()=>d(`
			tell application "Music"
				if (exists playlist "Raycast DJ") then
					delete playlist "Raycast DJ"
				end if
				make new user playlist with properties {name:"Raycast DJ", shuffle:false, song repeat:one}
				duplicate (every track of playlist 1 whose album contains "${e}") to playlist "Raycast DJ"
				play playlist "Raycast DJ"
			end tell
		`))),hr=(t=!1)=>({title:e,artist:r})=>{let o=f(e),a=f(r);return(0,St.pipe)(A.setShuffle(t),At.chain(()=>d(`
			tell application "Music"
				set albumTracks to (every track of library playlist 1 whose album is "${o}" and album artist is "${a}")
				if (count of albumTracks) = 0 then
					set albumTracks to (every track of library playlist 1 whose album is "${o}" and artist is "${a}")
				end if
				if (count of albumTracks) = 0 then error "Not found in library" number ${v}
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
		`)))};var Lt=p(require("fp-ts/Either")),k=require("fp-ts/function"),ot=p(require("fp-ts/Reader")),l=p(require("fp-ts/TaskEither")),Er=require("ts-pattern");var A={};$(A,{activate:()=>br,getLibraryName:()=>xt,setShuffle:()=>kr});var wt=require("fp-ts/lib/function"),tt=p(require("fp-ts/Reader")),et=p(require("fp-ts/TaskEither"));var br=n("Music","activate"),kr=(0,wt.pipe)(tt.ask(),tt.map(t=>n("Music",`set shuffle enabled to ${t.toString()}`))),xt=(0,wt.pipe)(n("Music","get name of source 1"),et.orElse(t=>(console.error(t),et.right("Library"))));var ge=require("node:child_process"),ye=require("node:util"),Tr=(0,ye.promisify)(ge.execFile);async function he(t,...e){let{stdout:r}=await Tr(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var rt;async function Mt(){if(rt)return rt;let t=await he("sw_vers","-productVersion"),[e=0,r=0,o=0]=t.trim().split(".").map(a=>Number.parseInt(a,10));return rt={major:e,minor:r,patch:o},rt}var Rt=1e4,Sr=250;var Ee=t=>t>=14,Ar=t=>t.trim().toLowerCase()==="true",wr=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,xr=t=>Ee(t)?"favorited":"loved",Mr=t=>`get ${xr(t)} of current track`,Rr=(t,e)=>Ee(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,Se=t=>n("Music",Mr(t));var be=(0,k.pipe)(l.right(void 0),l.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,Sr)}))),ke=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${Rt/1e3} seconds${e?` (last check error: ${wr(e)})`:""}.`),Vo=T({kind:'"not-running"'}),jo=T({kind:'"no-track"',playerState:"trackPlayerState"}),Uo=T({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var Pt=(t,e,r,o)=>(0,k.pipe)(t(),l.map(Ar),l.orElseW(a=>Date.now()-r>=Rt?l.left(ke(e,a)):(0,k.pipe)(be,l.chainW(()=>Pt(t,e,r,a)))),l.chainW(a=>a===e?l.right(void 0):Date.now()-r>=Rt?l.left(ke(e,o)):(0,k.pipe)(be,l.chainW(()=>Pt(t,e,r,o))))),Ae=t=>(0,k.pipe)(l.tryCatch(()=>Mt(),Lt.toError),l.chainW(e=>{let r=()=>Se(e.major);return(0,k.pipe)(n("Music",Rr(e.major,t)),l.chainW(o=>(0,k.pipe)(Pt(r,t,Date.now()),l.map(()=>o))))})),Ko=n("Music","reveal current track"),Wo=(0,k.pipe)(l.tryCatch(()=>Mt(),Lt.toError),l.chainW(t=>Se(t.major)));var Go=Ae(!0),zo=Ae(!1),Qo=n("Music","get disliked of current track"),Ho=n("Music","set disliked of current track to true"),Yo=n("Music","set disliked of current track to false"),Jo=(0,k.pipe)(n("Music","duplicate current track to source 1"),l.orElse(t=>(console.error(t),(0,k.pipe)(xt,l.chain(e=>n("Music",`duplicate current track to library playlist "${f(e)}"`)))))),qo=(0,k.pipe)(ot.ask(),ot.map(t=>n("Music",`set rating of current track to ${t*20}`))),Xo=(0,k.pipe)(n("Music","get rating of current track"),l.map(t=>parseInt(t)),l.map(t=>Math.round(t/20)));var Zo=d(`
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
`);var x=require("fp-ts/function"),E=p(require("fp-ts/ReaderTaskEither")),O=p(require("fp-ts/TaskEither"));var it=require("@raycast/api"),Lr=require("@raycast/api"),Ir=require("fp-ts/lib/function");var w={};$(w,{tap:()=>we,tapLeft:()=>xe});var at=p(require("fp-ts/TaskEither"));U(w,require("fp-ts/TaskEither"));var we=t=>e=>at.map(r=>(t?.(r),r))(e),xe=t=>e=>at.mapLeft(r=>(t?.(r),r))(e);var Me=(t,e)=>r=>Math.max(Math.min(r,e),t);var na=n("Music","pause"),sa=n("Music","play"),la=n("Music","stop"),ca=n("Music","next track"),ua=n("Music","previous track"),pa=n("Music","playpause"),ma=(0,x.pipe)(E.ask(),E.map(Me(0,100)),E.chainTaskEitherKW(t=>n("Music",`set sound volume to ${t}`))),da=(0,x.pipe)(n("Music","get sound volume"),O.map(parseInt));var Cr=(0,x.pipe)(n("Music","get shuffle enabled"),O.map(t=>t==="true")),vr=(0,x.pipe)(E.ask(),E.chainTaskEitherK(t=>n("Music",`set shuffle enabled to ${t.toString()}`))),Re=(t,e,r)=>(0,x.pipe)(d(`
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
    `),O.map(o=>o.trim()==="true")),fa={get:Cr,set:vr,toggle:Re("shuffle enabled","true","false")};var ga=(0,x.pipe)(n("Music","player state"),O.map(t=>t)),$r=(0,x.pipe)(n("Music","get song repeat"),O.map(t=>t.trim()==="one"||t.trim()==="all")),Nr=(0,x.pipe)(E.ask(),E.chainTaskEitherK(t=>n("Music",`set song repeat to ${t?"one":"off"}`))),ya={get:$r,set:Nr,toggle:Re("song repeat","one","off")};var nt={};$(nt,{getAll:()=>Fr,play:()=>Or,playById:()=>Br,playMatching:()=>Vr,search:()=>_r});var _r=t=>{let e=T({id:"trackId",name:"trackName",artist:"artistName",album:"albumName",duration:"trackDuration"});return d(`
		set output to ""
			tell application "Music"
				set results to (search (library playlist 1) for "${f(t)}")
				repeat with selectedTrack in results
					set trackId to the id of selectedTrack
					set trackName to the name of selectedTrack
					set albumName to the album of selectedTrack
					set artistName to the artist of selectedTrack
					set trackDuration to the duration of selectedTrack
					set output to output & ${e} & "
"
				end repeat
			end tell
		return output
	`)},Fr=()=>d(`
    set output to ""
    tell application "Music"
      set results to (every track of (library playlist 1))
      repeat with selectedTrack in results
        set trackId to the id of selectedTrack
        set trackName to the name of selectedTrack
        set albumName to the album of selectedTrack
        set artistName to the artist of selectedTrack
        set trackDuration to the duration of selectedTrack
        set output to output & "id=" & trackId & "$BREAKname=" & trackName & "$BREAKartist=" & artistName & "$BREAKalbum=" & albumName & "$BREAKduration=" & trackDuration & "
"
      end repeat
    end tell
    return output
  `),Or=t=>n("Music",`play track "${f(t)}" of playlist 1`),Br=t=>d(`
	tell application "Music"
		play (every track whose id is "${f(t)}")
	end tell
`),Vr=({title:t,artist:e,album:r})=>{let o=f(t),a=f(e),m=f(r);return d(`
	tell application "Music"
		set matches to (every track of library playlist 1 whose name is "${o}" and artist is "${a}" and album is "${m}")
		if (count of matches) = 0 then
			set matches to (every track of library playlist 1 whose name is "${o}" and artist is "${a}")
		end if
		if (count of matches) = 0 then error "Not found in library" number ${v}
		play (item 1 of matches)
	end tell
`)};var ct={};$(ct,{getPlaylistId:()=>Gr,getPlaylists:()=>zr,play:()=>Kr,playById:()=>Wr,playMatching:()=>Qr});var st=require("fp-ts/lib/function"),lt=p(require("fp-ts/TaskEither"));var jr=T({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"}),Ur=t=>t==="all"?"":t,Pe=t=>{let e=`every ${Ur(t)} playlist`;return`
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
		set output to output & ${jr} & "
"
    end repeat
`},Kr=(t=!1)=>e=>(0,st.pipe)(A.setShuffle(t),lt.chain(()=>n("Music",`play playlist "${f(e.trim())}"`))),Wr=(t=!1)=>e=>(0,st.pipe)(A.setShuffle(t),lt.chain(()=>n("Music",`play (every playlist whose id is "${f(e)}")`))),Gr=t=>n("Music",`get id of playlist "${f(t)}"`),zr=t=>d(`
	set output to ""
        tell application "Music"
			${t==="all"?Pe("all"):Pe(t)}
        end tell
	return output
`),Qr=(t=!1)=>({name:e,own:r})=>{let o=r?"user playlist":"subscription playlist";return(0,st.pipe)(A.setShuffle(t),lt.chain(()=>d(`
	tell application "Music"
		set matches to (every ${o} whose name is "${f(e)}")
		if (count of matches) = 0 then error "Not found in library" number ${v}
		play (item 1 of matches)
	end tell
`)))};var j=require("react/jsx-runtime"),Yr={songs:"Add Song to Library",albums:"Add Album to Library",playlists:"Add Playlist to Library"};function B({kind:t,id:e,title:r,onAdded:o}){return(0,j.jsx)(s.Action,{title:Yr[t],icon:s.Icon.Plus,shortcut:{modifiers:["cmd","shift"],key:"l"},onAction:async()=>{let a=await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to Library\u2026"});if(t==="playlists"?!1:await(0,ut.pipe)(oe(t,e),K.getOrElse(()=>Le.of(!1)))()){if(await a.hide(),!await(0,s.confirmAlert)({title:"Already in Library",message:`"${r}" is already in your library. Add it anyway?`,icon:s.Icon.QuestionMark,primaryAction:{title:"Add Anyway",style:s.Alert.ActionStyle.Default}}))return;await(0,s.showToast)({style:s.Toast.Style.Animated,title:"Adding to Library\u2026"})}await(0,ut.pipe)(ae(t,e),K.match(u=>{(0,s.showToast)({style:s.Toast.Style.Failure,title:"Add to Library Failed",message:u.message})},()=>{o?.(),(0,s.showToast)({style:s.Toast.Style.Success,title:`Added "${r}"`,message:"It will appear in your library shortly."})}))()}})}function V({url:t}){return t?(0,j.jsx)(s.Action.Open,{title:"Open in Music",icon:s.Icon.Music,target:t.replace(/^https:/,"music:")}):null}async function It(t,e,r){await(0,ut.pipe)(r,K.match(async o=>{if(fe(o)){await(0,s.showToast)({style:s.Toast.Style.Failure,title:`${t} Not Currently Available in Local Library`,message:`Music.app has not synced "${e}" yet. Try again in a moment, or open it in Music.`});return}await(0,s.showToast)({style:s.Toast.Style.Failure,title:`Could Not Play "${e}"`,message:o.message})},async()=>{await(0,s.closeMainWindow)(),await Et(`Playing "${e}"`)}))()}function Ie({song:t}){return(0,j.jsx)(s.Action,{title:"Play from Library",icon:s.Icon.Play,onAction:()=>It("Song",t.title,nt.playMatching({title:t.title,artist:t.artist,album:t.album}))})}function Ct({album:t,shuffle:e=!1}){return(0,j.jsx)(s.Action,{title:e?"Shuffle Album from Library":"Play Album from Library",icon:e?s.Icon.Shuffle:s.Icon.Play,onAction:()=>It("Album",t.title,Z.playMatching(e)({title:t.title,artist:t.artist}))})}function vt({playlist:t,own:e,shuffle:r=!1}){return(0,j.jsx)(s.Action,{title:r?"Shuffle Playlist from Library":"Play Playlist from Library",icon:r?s.Icon.Shuffle:s.Icon.Play,onAction:()=>It("Playlist",t.title,ct.playMatching(r)({name:t.title,own:e}))})}var g=require("@raycast/api"),Ce=require("@raycast/utils"),ve=require("fp-ts/lib/function"),$e=p(require("fp-ts/Task")),Ne=p(require("fp-ts/TaskEither"));var b=require("react/jsx-runtime"),Jr=160;function qr(t){let e=Math.floor(t/1e3),r=Math.floor(e/60),o=e%60;return`${r}:${o.toString().padStart(2,"0")}`}function Xr({song:t,showAlbum:e=!0}){let r=[];return t.contentRating==="explicit"&&r.push({tag:"E",tooltip:"Explicit"}),e&&t.album&&r.push({text:t.album}),t.durationMs&&r.push({text:qr(t.durationMs)}),(0,b.jsx)(g.List.Item,{icon:F(t.artwork,Jr)??g.Icon.Music,title:t.title,subtitle:t.artist,accessories:r,actions:(0,b.jsxs)(g.ActionPanel,{children:[(0,b.jsx)(V,{url:t.url}),t.playable&&(0,b.jsx)(B,{kind:"songs",id:t.id,title:t.title}),t.url&&(0,b.jsx)(W,{url:t.url}),(0,b.jsx)(N,{})]})})}function De({albumId:t,title:e}){let{push:r}=(0,g.useNavigation)();return(0,b.jsx)(g.Action,{title:"View Tracklist",icon:g.Icon.List,shortcut:{modifiers:["cmd","shift"],key:"a"},onAction:()=>r((0,b.jsx)(Zr,{albumId:t,title:e}))})}function Zr({albumId:t,title:e}){let{data:r,isLoading:o}=(0,Ce.usePromise)(a=>(0,ve.pipe)(re(a),Ne.getOrElseW(m=>((0,g.showToast)({style:g.Toast.Style.Failure,title:"Could Not Load Album",message:m.message}),$e.of(null))))(),[t]);return(0,b.jsx)(g.List,{isLoading:o,navigationTitle:e,children:r&&(0,b.jsx)(g.List.Section,{title:r.album.title,subtitle:`${r.album.artist}${r.album.releaseDate?` \xB7 ${r.album.releaseDate}`:""}`,children:r.tracks.map(a=>(0,b.jsx)(Xr,{song:a,showAlbum:!1},a.id))})})}function W({url:t}){return(0,b.jsx)(g.Action.CopyToClipboard,{title:"Copy Link",content:t,shortcut:{modifiers:["cmd","shift"],key:"c"}})}var G=require("@raycast/api"),Oe=require("@raycast/utils"),$t=require("fp-ts/lib/function"),Nt=p(require("fp-ts/Task")),Dt=p(require("fp-ts/TaskEither")),z=require("react");var to=5e3,eo=120*1e3,_e=new Set,Be=new Map,Fe=(t,e)=>(0,$t.pipe)(ie(t,e),Dt.getOrElse(()=>Nt.of(new Set)))(),ro=()=>(0,$t.pipe)(ne(),Dt.getOrElse(()=>Nt.of(Be)))();function Ve(t,e,r=[]){let[o,a]=(0,z.useState)(new Map),{data:m,revalidate:u}=(0,Oe.usePromise)(async(S,M,R)=>{let[H,dt,Ge]=await Promise.all([Fe("albums",S),Fe("songs",M),R.length>0?ro():Promise.resolve(Be)]),Ft=new Set([...H,...dt]),Ot=new Set;for(let ft of R){let Bt=Ge.get(ft);Bt&&(Ft.add(ft),Bt.canEdit&&Ot.add(ft))}return{inLibrary:Ft,ownPlaylistIds:Ot}},[t,e,r],{execute:t.length+e.length+r.length>0}),h=m?.inLibrary;(0,z.useEffect)(()=>{if(o.size===0)return;let S=setInterval(()=>{let M=Date.now()-eo;a(R=>{let H=new Map([...R].filter(([,dt])=>dt>M));return H.size===R.size?R:H}),u()},to);return()=>clearInterval(S)},[o.size,u]),(0,z.useEffect)(()=>{h&&a(S=>{let M=new Map([...S].filter(([R])=>!h.has(R)));return M.size===S.size?S:M})},[h]);let Q=S=>a(M=>new Map([...M,[S,Date.now()]]));return{inLibrary:h??_e,ownPlaylistIds:m?.ownPlaylistIds??_e,pendingIds:new Set(o.keys()),markPending:Q}}function pt(t,e){if(e.inLibrary.has(t))return{icon:{source:G.Icon.CheckCircle,tintColor:G.Color.Green},tooltip:"In Library"};if(e.pendingIds.has(t))return{icon:G.Icon.Clock,tooltip:"Adding\u2026"}}var i=require("react/jsx-runtime"),_t=300,oo=[];function ao({album:t,membership:e}){let r=e.inLibrary.has(t.id);return(0,i.jsx)(c.Grid.Item,{content:F(t.artwork,_t)??c.Icon.Cd,title:t.title,subtitle:t.artist,accessory:pt(t.id,e),actions:(0,i.jsxs)(c.ActionPanel,{children:[r&&(0,i.jsx)(Ct,{album:t}),r&&(0,i.jsx)(Ct,{album:t,shuffle:!0}),(0,i.jsx)(V,{url:t.url}),(0,i.jsx)(B,{kind:"albums",id:t.id,title:t.title,onAdded:()=>e.markPending(t.id)}),(0,i.jsx)(De,{albumId:t.id,title:t.title}),t.url&&(0,i.jsx)(W,{url:t.url}),(0,i.jsx)(N,{})]})})}function io({playlist:t,membership:e}){let r=t.fromLibrary||e.inLibrary.has(t.id),o=t.fromLibrary||e.ownPlaylistIds.has(t.id),a=t.fromLibrary?{icon:{source:c.Icon.CheckCircle,tintColor:c.Color.Green},tooltip:"In Library"}:pt(t.id,e);return(0,i.jsx)(c.Grid.Item,{content:F(t.artwork,_t)??c.Icon.List,title:t.title,subtitle:t.curator,accessory:a,actions:(0,i.jsxs)(c.ActionPanel,{children:[r&&(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(vt,{playlist:t,own:o}),(0,i.jsx)(vt,{playlist:t,own:o,shuffle:!0})]}),(0,i.jsx)(V,{url:t.url}),!o&&(0,i.jsx)(B,{kind:"playlists",id:t.id,title:t.title,onAdded:()=>e.markPending(t.id)}),t.url&&(0,i.jsx)(W,{url:t.url}),(0,i.jsx)(N,{})]})})}function no({song:t,membership:e}){return(0,i.jsx)(c.Grid.Item,{content:F(t.artwork,_t)??c.Icon.Music,title:t.title,subtitle:t.artist,accessory:pt(t.id,e),actions:(0,i.jsxs)(c.ActionPanel,{children:[e.inLibrary.has(t.id)&&(0,i.jsx)(Ie,{song:t}),(0,i.jsx)(V,{url:t.url}),t.playable&&(0,i.jsx)(B,{kind:"songs",id:t.id,title:t.title,onAdded:()=>e.markPending(t.id)}),t.url&&(0,i.jsx)(W,{url:t.url}),(0,i.jsx)(N,{})]})})}function so({room:t,membership:e}){let r=t.albums.length+t.playlists.length+t.songs.length;return(0,i.jsxs)(c.Grid.Section,{title:t.title||"For You",subtitle:`${r}`,children:[t.albums.map(o=>(0,i.jsx)(ao,{album:o,membership:e},o.id)),t.playlists.map(o=>(0,i.jsx)(io,{playlist:o,membership:e},o.id)),t.songs.map(o=>(0,i.jsx)(no,{song:o,membership:e},o.id))]})}function lo(){let{data:t,isLoading:e}=(0,je.usePromise)(()=>(0,Ue.pipe)(se(),We.getOrElseW(u=>((0,c.showToast)({style:c.Toast.Style.Failure,title:"Could Not Load Recommendations",message:u.message}),Ke.of(oo))))()),r=(0,mt.useMemo)(()=>(t??[]).flatMap(u=>u.albums.map(h=>h.id)),[t]),o=(0,mt.useMemo)(()=>(t??[]).flatMap(u=>u.songs.map(h=>h.id)),[t]),a=(0,mt.useMemo)(()=>(t??[]).flatMap(u=>u.playlists.filter(h=>!h.fromLibrary).map(h=>h.id)),[t]),m=Ve(r,o,a);return(0,i.jsxs)(c.Grid,{isLoading:e,columns:5,searchBarPlaceholder:"Filter recommendations",children:[!e&&t?.length===0&&(0,i.jsx)(c.Grid.EmptyView,{title:"No Recommendations",description:"Apple Music has no recommendations for this account yet.",icon:c.Icon.Stars}),(t??[]).map(u=>(0,i.jsx)(so,{room:u,membership:m},u.id))]})}var co=zt(lo);
