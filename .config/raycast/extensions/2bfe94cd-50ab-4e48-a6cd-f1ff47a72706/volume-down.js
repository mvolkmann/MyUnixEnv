"use strict";var pt=Object.create;var E=Object.defineProperty;var mt=Object.getOwnPropertyDescriptor;var ft=Object.getOwnPropertyNames;var dt=Object.getPrototypeOf,gt=Object.prototype.hasOwnProperty;var A=(t,e)=>{for(var r in e)E(t,r,{get:e[r],enumerable:!0})},y=(t,e,r,s)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of ft(e))!gt.call(t,i)&&i!==r&&E(t,i,{get:()=>e[i],enumerable:!(s=mt(e,i))||s.enumerable});return t},k=(t,e,r)=>(y(t,e,"default"),r&&y(r,e,"default")),c=(t,e,r)=>(r=t!=null?pt(dt(t)):{},y(e||!t||!t.__esModule?E(r,"default",{value:t,enumerable:!0}):r,t)),kt=t=>y(E({},"__esModule",{value:!0}),t);var re={};A(re,{default:()=>ee});module.exports=kt(re);var ut=require("fp-ts/lib/function");var B=require("@raycast/api"),V=()=>(0,B.getPreferenceValues)();function K(){let{volumeSteps:t="10"}=V(),e=Number.parseInt(t,10);return Number.isFinite(e)&&e>0?e:10}function h(){let{disableHUD:t=!1}=V();return t}var yt=require("fp-ts/lib/function"),Et=c(require("fp-ts/TaskEither"));var W=c(require("fp-ts/TaskEither")),j=require("@raycast/utils");var Q=require("@raycast/api"),U=t=>(Q.environment.isDevelopment&&console.debug(t),t);function Tt(t,e){let r=t instanceof Error?t:new Error(String(t));return Object.assign(r,{shortMessage:r.message,command:e,failed:!0})}var l=(t,e=1e4)=>W.tryCatch(()=>(0,j.runAppleScript)(U(t),[],{timeout:e}),r=>Tt(r,t)),o=(t,e)=>l(`tell application "${t}" to ${e}`),T=t=>t.replace(/[\r\n]+/g," ").replace(/\\/g,"\\\\").replace(/"/g,'\\"'),f=t=>Object.entries(t).reduce((e,[r,s],i)=>{let _=`"${i>0?"$BREAK":""}${r}=" & ${s}`;return e?`${e} & ${_}`:_},"");var ue=l(`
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
				set output to output & ${f({id:"trackId",name:"albumName",artist:"artistName",count:"trackCount"})} & "
"
			end if
		end repeat
	end tell
	return output
`);var L=c(require("fp-ts/Either")),n=require("fp-ts/function"),M=c(require("fp-ts/Reader")),a=c(require("fp-ts/TaskEither")),xt=require("ts-pattern");var I=require("fp-ts/lib/function"),b=c(require("fp-ts/Reader")),x=c(require("fp-ts/TaskEither"));var me=o("Music","activate"),fe=(0,I.pipe)(b.ask(),b.map(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),H=(0,I.pipe)(o("Music","get name of source 1"),x.orElse(t=>(console.error(t),x.right("Library"))));var J=require("node:child_process"),Y=require("node:util"),bt=(0,Y.promisify)(J.execFile);async function G(t,...e){let{stdout:r}=await bt(t,e,{timeout:1e4,killSignal:"SIGKILL",env:{PATH:"/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin",...process.env}});return r}var S;async function P(){if(S)return S;let t=await G("sw_vers","-productVersion"),[e=0,r=0,s=0]=t.trim().split(".").map(i=>Number.parseInt(i,10));return S={major:e,minor:r,patch:s},S}var D=1e4,St=250;var q=t=>t>=14,Mt=t=>t.trim().toLowerCase()==="true",vt=t=>"shortMessage"in t&&typeof t.shortMessage=="string"?t.shortMessage:t.message,$t=t=>q(t)?"favorited":"loved",Rt=t=>`get ${$t(t)} of current track`,Nt=(t,e)=>q(t)?`set favorited of current track to ${e.toString()}`:`set loved of current track to ${e.toString()}`,tt=t=>o("Music",Rt(t));var z=(0,n.pipe)(a.right(void 0),a.chainFirstTaskK(()=>()=>new Promise(t=>{setTimeout(t,St)}))),X=(t,e)=>new Error(`Music did not confirm track was ${t?"favorited":"unfavorited"} within ${D/1e3} seconds${e?` (last check error: ${vt(e)})`:""}.`),Ae=f({kind:'"not-running"'}),we=f({kind:'"no-track"',playerState:"trackPlayerState"}),Ie=f({kind:'"ok"',playerState:"trackPlayerState",id:"trackId",name:"trackName",artist:"trackArtist",album:"trackAlbum",duration:"trackDuration",rating:"trackRating",favorited:"trackFavorited"});var F=(t,e,r,s)=>(0,n.pipe)(t(),a.map(Mt),a.orElseW(i=>Date.now()-r>=D?a.left(X(e,i)):(0,n.pipe)(z,a.chainW(()=>F(t,e,r,i)))),a.chainW(i=>i===e?a.right(void 0):Date.now()-r>=D?a.left(X(e,s)):(0,n.pipe)(z,a.chainW(()=>F(t,e,r,s))))),et=t=>(0,n.pipe)(a.tryCatch(()=>P(),L.toError),a.chainW(e=>{let r=()=>tt(e.major);return(0,n.pipe)(o("Music",Nt(e.major,t)),a.chainW(s=>(0,n.pipe)(F(r,t,Date.now()),a.map(()=>s))))})),Pe=o("Music","reveal current track"),De=(0,n.pipe)(a.tryCatch(()=>P(),L.toError),a.chainW(t=>tt(t.major)));var Fe=et(!0),Le=et(!1),Ce=o("Music","get disliked of current track"),_e=o("Music","set disliked of current track to true"),Be=o("Music","set disliked of current track to false"),Ve=(0,n.pipe)(o("Music","duplicate current track to source 1"),a.orElse(t=>(console.error(t),(0,n.pipe)(H,a.chain(e=>o("Music",`duplicate current track to library playlist "${T(e)}"`)))))),Ke=(0,n.pipe)(M.ask(),M.map(t=>o("Music",`set rating of current track to ${t*20}`))),Qe=(0,n.pipe)(o("Music","get rating of current track"),a.map(t=>parseInt(t)),a.map(t=>Math.round(t/20)));var Ue=l(`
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
`);var N={};A(N,{getPlayerState:()=>Ht,next:()=>Ct,pause:()=>Dt,play:()=>Ft,position:()=>Ot,previous:()=>_t,repeat:()=>Gt,shuffle:()=>Wt,stop:()=>Lt,togglePlay:()=>Bt,volume:()=>jt});var u=require("fp-ts/function"),p=c(require("fp-ts/ReaderTaskEither")),g=c(require("fp-ts/TaskEither"));var d=require("@raycast/api"),ot=require("@raycast/api"),at=require("fp-ts/lib/function");var m={};A(m,{tap:()=>C,tapLeft:()=>$});var v=c(require("fp-ts/TaskEither"));k(m,require("fp-ts/TaskEither"));var C=t=>e=>v.map(r=>(t?.(r),r))(e),$=t=>e=>v.mapLeft(r=>(t?.(r),r))(e);var rt=require("@raycast/api");var R=t=>h()?Promise.resolve():(0,rt.showHUD)(t);var wt=()=>ot.environment.commandMode=="menu-bar",It={is:t=>"shortMessage"in t};function Pt(t){let e=It.is(t)?t.shortMessage:t.message;if(wt()){R(`Error: ${e}`);return}(0,d.showToast)({title:"Error",message:e,style:d.Toast.Style.Failure,primaryAction:{title:"Copy stack trace",onAction:()=>d.Clipboard.copy(t.stack??t.message),shortcut:{key:"enter",modifiers:["shift"]}},secondaryAction:{title:"Report Issue",onAction:async()=>{await(0,d.open)(`https://github.com/raycast/extensions/issues/new?template=extension_bug_report.yml&extension-url=https%3A%2F%2Fraycast.com%2Ffedevitaledev%2Fmusic&description=${encodeURIComponent(t.message)}&title=${encodeURIComponent("[Music]: ")}`),await R("Thanks for reporting this bug!")},shortcut:{key:"enter",modifiers:["cmd"]}}})}function it(t,e){let r=typeof e=="string"?()=>R(e):e,s=typeof t=="string"?()=>{}:t;return h()&&(r=()=>null),i=>(0,at.pipe)(i,C(r),$(s),$(console.error),m.mapLeft(Pt))}var st=(t,e)=>r=>Math.max(Math.min(r,e),t);var Dt=o("Music","pause"),Ft=o("Music","play"),Lt=o("Music","stop"),Ct=o("Music","next track"),_t=o("Music","previous track"),Bt=o("Music","playpause"),Vt=(0,u.pipe)(p.ask(),p.map(st(0,100)),p.chainTaskEitherKW(t=>o("Music",`set sound volume to ${t}`))),Kt=(0,u.pipe)(o("Music","get sound volume"),g.map(parseInt)),nt=t=>(0,u.pipe)(l(`tell application "Music"
        set nextVolume to (sound volume) + (${t})
        if nextVolume < 0 then set nextVolume to 0
        if nextVolume > 100 then set nextVolume to 100
        set sound volume to nextVolume
        return sound volume
      end tell`,5e3),g.map(Number)),ct=t=>(0,u.pipe)(l(`tell application "Music"
        if player state is stopped then error "Nothing is playing."
        set trackDuration to duration of current track
        set nextPosition to (player position) + (${t})
        if nextPosition < 0 then set nextPosition to 0
        if nextPosition > trackDuration then set nextPosition to trackDuration
        set player position to nextPosition
        return player position
      end tell`,5e3),g.map(Number)),Qt=(0,u.pipe)(o("Music","get shuffle enabled"),g.map(t=>t==="true")),Ut=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set shuffle enabled to ${t.toString()}`))),lt=(t,e,r)=>(0,u.pipe)(l(`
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
    `),g.map(s=>s.trim()==="true")),Wt={get:Qt,set:Ut,toggle:lt("shuffle enabled","true","false")},jt={set:Vt,get:Kt,decrease:(t=10)=>nt(-t),increase:(t=10)=>nt(t)},Ot={rewind:(t=15)=>ct(-t),fastForward:(t=15)=>ct(t)},Ht=(0,u.pipe)(o("Music","player state"),g.map(t=>t)),Jt=(0,u.pipe)(o("Music","get song repeat"),g.map(t=>t.trim()==="one"||t.trim()==="all")),Yt=(0,u.pipe)(p.ask(),p.chainTaskEitherK(t=>o("Music",`set song repeat to ${t?"one":"off"}`))),Gt={get:Jt,set:Yt,toggle:lt("song repeat","one","off")};var Xt=require("fp-ts/lib/function"),Zt=c(require("fp-ts/TaskEither"));var or=f({id:"pId",name:"pName",duration:"pDuration",count:"pCount",time:"pTime",kind:"pKind"});var ee=async()=>{await(0,ut.pipe)(K(),N.volume.decrease,it("Failed to decrease volume","Volume Down"))()};
