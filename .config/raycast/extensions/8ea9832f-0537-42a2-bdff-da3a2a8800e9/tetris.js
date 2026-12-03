var J=Object.defineProperty;var K=Object.getOwnPropertyDescriptor;var X=Object.getOwnPropertyNames;var F=Object.prototype.hasOwnProperty;var H=(f,h)=>{for(var o in h)J(f,o,{get:h[o],enumerable:!0})},_=(f,h,o,N)=>{if(h&&typeof h=="object"||typeof h=="function")for(let m of X(h))!F.call(f,m)&&m!==o&&J(f,m,{get:()=>h[m],enumerable:!(N=K(h,m))||N.enumerable});return f};var q=f=>_(J({},"__esModule",{value:!0}),f);var Q={};H(Q,{default:()=>$});module.exports=q(Q);var i=require("react"),s=require("@raycast/api");function $(){let f=()=>Array(22).fill().map(()=>Array(10).fill(0)),h={cw:r=>r[0].map((t,e)=>r.map(n=>n[e]).reverse()),ccw:r=>r[0].map((t,e)=>r.map(n=>n[n.length-1-e]))},o={PLAYING:"playing",PAUSED:"paused",LOSE:"lose"},N=[0];for(let r=1;r<=15;r++)N.push(Math.round((.05+(r-1)*(.25-.05)/14)*100)/100);let m=[[[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],[[1,0,0],[1,1,1],[0,0,0]],[[0,0,1],[1,1,1],[0,0,0]],[[1,1],[1,1]],[[0,1,1],[1,1,0],[0,0,0]],[[0,1,0],[1,1,1],[0,0,0]],[[1,1,0],[0,1,1],[0,0,0]]],p=(0,i.useRef)(JSON.parse(JSON.stringify(m)));(0,i.useEffect)(()=>{for(let r=p.current.length-1;r>0;r--){let t=Math.floor(Math.random()*(r+1));[p.current[r],p.current[t]]=[p.current[t],p.current[r]]}},[]);let d=(0,i.useRef)(f()),k=()=>{let r=p.current.shift();if(p.current.length===1){let t=JSON.parse(JSON.stringify(m));for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}p.current=t}return{x:r.length===2?4:3,y:0,shape:r}},[I,y]=(0,i.useState)(()=>k()),[P,v]=(0,i.useState)(f()),[U,L]=(0,i.useState)(""),O=(0,i.useRef)(200),[E,A]=(0,i.useState)(0),[b,M]=(0,i.useState)(0),[w,G]=(0,i.useState)(15),u=(0,i.useRef)(o.PLAYING);(0,i.useEffect)(()=>{G(Math.floor(b/10)+1)},[E]),(0,i.useEffect)(()=>{let t=1e3/(N[w]*60);O.current=t},[w]);let[D,j]=(0,i.useState)(0);(0,i.useEffect)(()=>{setTimeout(()=>{R()},O.current),j(Date.now())},[]);let z=()=>{let r=d.current,t=0;for(let e=0;e<r.length;e++)r[e].every(n=>n===1)&&(r.splice(e,1),r.unshift(new Array(10).fill(0)),t++);switch(M(e=>e+=t),t){case 1:A(e=>e+100*w);break;case 2:A(e=>e+300*w);break;case 3:A(e=>e+500*w);break;case 4:A(e=>e+800*w);break;default:break}},[V,Y]=(0,i.useState)(!0),R=()=>{u.current===o.PLAYING&&(Y(!0),y(r=>{if(g({...r,y:r.y+1})){if(r.y===0)return s.environment.textSize==="medium"?L(`
  \`\`\`       
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502        GAME        \u2502    PRESS ENTER
  \u2502        OVER        \u2502    TO RESTART
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502
  \u2502                    \u2502 
  \`\`\`
              `):L(`
  \`\`\`
  
  \u2502          \u2502
  \u2502          \u2502
  \u2502          \u2502
  \u2502          \u2502
  \u2502   GAME   \u2502   PRESS ENTER
  \u2502   OVER   \u2502   TO RESTART
  \u2502          \u2502
  \u2502          \u2502
  \u2502          \u2502
  \u2502          \u2502
  \u2570\u2500\u2500TETRIS\u2500\u2500\u256F
  \`\`\`
              `),u.current=o.LOSE,r;{let t=JSON.parse(JSON.stringify(d.current)),{x:e,y:n,shape:l}=r;for(let c=0;c<l.length;c++)for(let S=0;S<l[0].length;S++)l[c][S]!==0&&t[n+c]&&(t[n+c][e+S]=l[c][S]);d.current=t;let a=k();return z(),a}}else{let t=JSON.parse(JSON.stringify(r));return t.y++,t}})),u.current===o.PLAYING?setTimeout(()=>{R()},O.current):Y(!1)};(0,i.useEffect)(()=>{u.current===o.PLAYING&&!V&&R()},[u.current]);let g=(r=I)=>{let{shape:t,x:e,y:n}=r;for(let l=0;l<t.length;l++)for(let a=0;a<t[0].length;a++)if(t[l][a]!==0){let c=n+l,S=e+a;if(!(d.current[c]!==void 0&&d.current[c][S]!==void 0&&d.current[c][S]===0))return!0}return!1};function C(r){var t=Math.floor(r/1e3),e=Math.floor(t/60),n=t%60,l=(e<10?"0":"")+e+":"+(n<10?"0":"")+n;return l}let B=()=>{if(s.environment.textSize==="medium"){let r=[];for(let e=1;e<P.length;e+=1){let n="";for(let l=0;l<P[e].length;l++)n+=P[e][l]===0?"  ":"\u2588\u2588";e===0?r.push([" "+n+" "]):e===3?r.push(["\u2502"+n+"\u2502 NEXT:"]):e===9?r.push(["\u2502"+n+`\u2502 LVL:    ${w} `]):e===10?r.push(["\u2502"+n+`\u2502 TIME:   ${C(Date.now()-D)}`]):e===11?r.push(["\u2502"+n+`\u2502 LINES:  ${String(b).padStart(6,"0")}`]):e===12?r.push(["\u2502"+n+`\u2502 POINTS: ${String(E).padStart(6,"0")} `]):r.push(["\u2502"+n+"\u2502"])}let t=structuredClone(p.current[0]);t.length===3&&t.push(new Array(t[0].length).fill(0));for(let e=0;e<t.length;e++){r[e+3]+=" ";for(let n=0;n<t[e].length;n++)r[e+3]+=t[e][n]===1?"\u2588\u2588":"  "}return r.join(`
`)+`
`}else{let r=[];for(let e=0;e<P.length/2;e+=1){let n=P.slice(e*2,e*2+2),l="";for(let a=0;a<P[0].length;a++){let c={"00":" ","01":"\u2584",10:"\u2580",11:"\u2588"},S=[n[0][a],n[1][a]].join("");l+=c[S]}e===0?r.push([" "+l]):e===1?r.push(["\u2502"+l+"\u2502 NEXT:"]):e===7?r.push(["\u2502"+l+`\u2502 LVL:    ${w}`]):e===8?r.push(["\u2502"+l+`\u2502 TIME:   ${C(Date.now()-D)}`]):e===9?r.push(["\u2502"+l+`\u2502 LINES:  ${String(b).padStart(6,"0")}`]):e===10?r.push(["\u2502"+l+`\u2502 POINTS: ${String(E).padStart(6,"0")}`]):r.push(["\u2502"+l+"\u2502"])}let t=structuredClone(p.current[0]);t.length===3&&t.push(new Array(t[0].length).fill(0));for(let e=0;e<t.length/2;e++){r[e+2]+=" ";let n=t.slice(e*2,e*2+2);for(let l=0;l<t[e].length;l++){let a={"00":" ","01":"\u2584",10:"\u2580",11:"\u2588"},c=[n[0][l],n[1][l]].join("");r[e+2]+=a[c]}}return r.push("\u2570\u2500\u2500TETRIS\u2500\u2500\u256F"),r.join(`
`)+`
`}};(0,i.useEffect)(()=>{let r=JSON.parse(JSON.stringify(d.current)),{x:t,y:e,shape:n}=I;for(let l=0;l<n.length;l++)for(let a=0;a<n[0].length;a++)n[l][a]!==0&&(r[e+l][t+a]=n[l][a]);v(r)},[I,d]),(0,i.useEffect)(()=>{L(r=>`\`\`\`${B(r)}\`\`\``)},[P]);let T=r=>{switch(r){case"d":y(t=>{if(!g({...t,x:t.x+1})){let e=JSON.parse(JSON.stringify(t));return e.x++,e}return t});break;case"a":y(t=>{if(!g({...t,x:t.x-1})){let e=JSON.parse(JSON.stringify(t));return e.x--,e}return t});break;case"w":y(t=>{if(!g({...t,shape:h.cw(t.shape)})){let e=JSON.parse(JSON.stringify(t));return e.shape=h.cw(t.shape),e}return t});break;case"s":y(t=>{if(!g({...t,y:t.y+1})){let e=JSON.parse(JSON.stringify(t));return e.y+=1,e}return t});break;case" ":y(t=>{let e=0;for(;!g({...t,y:t.y+e});)e+=1;let n=JSON.parse(JSON.stringify(t));return n.y+=e-1,n});break;default:return}},[W,x]=(0,i.useState)("game");return _jsx(s.List,{searchText:"",searchBarPlaceholder:"Focus your cursor here...",onSearchTextChange:r=>{T(r)},isShowingDetail:!0,selectedItemId:W,onSelectionChange:r=>{x(r),r==="help"&&(u.current=o.PAUSED),r==="game"&&(u.current=o.PLAYING)}},_jsx(s.List.Item,{title:"Tetris",id:"game",icon:s.Icon.Play,detail:_jsx(s.List.Item.Detail,{markdown:U}),actions:_jsx(s.ActionPanel,null,_jsx(s.Action,{title:u.current===o.PLAYING?"Pause":"Restart",icon:u.current===o.PLAYING?s.Icon.Pause:s.Icon.RotateClockwise,onAction:()=>{u.current===o.PLAYING?(x("help"),u.current=o.PAUSED):(u.current=o.PLAYING,d.current=f(),y(k()),v(f()),A(0),M(0),j(Date.now()),G(1))}}),_jsx(s.Action,{icon:s.Icon.ArrowLeft,title:"Move Piece Left",shortcut:{modifiers:["shift"],key:"a"},onAction:()=>T("a")}),_jsx(s.Action,{icon:s.Icon.ArrowRight,title:"Move Piece Right",shortcut:{modifiers:["shift"],key:"d"},onAction:()=>T("d")}),_jsx(s.Action,{icon:s.Icon.ArrowDown,title:"Move Piece Down",shortcut:{modifiers:["shift"],key:"s"},onAction:()=>T("s")}),_jsx(s.Action,{icon:s.Icon.RotateClockwise,title:"Rotate Piece",shortcut:{modifiers:["shift"],key:"w"},onAction:()=>T("w")}))}),_jsx(s.List.Item,{icon:s.Icon.Pause,title:"Help / Pause",id:"help",detail:_jsx(s.List.Item.Detail,{markdown:`# Game Paused
Press enter to return to the game.${s.environment.textSize==="large"?`
 > Large text size detected. You may want to use the Small text size for a larger Tetris board.`:""}
# Controls
After focusing your cursor in the top search box, simply use WASD and Space to navigate the piece.
- Using \`A\`/\`D\` moves the piece left or right
- Using \`W\` rotates the piece clockwise
- Using \`S\` moves the piece down
- Space drops the piece completely.
> Key repeats are disabled by default on MacOS. You can either turn them on, or hold \`Shift\` with the respective control to enable repeat.
# Rules
 If you do not know how to play Tetris, read about it on Wikipedia [here](https://en.wikipedia.org/wiki/Tetris).`}),actions:_jsx(s.ActionPanel,null,_jsx(s.Action,{icon:s.Icon.Play,title:"Unpause",onAction:()=>{x("game"),u.current=o.PLAYING}}))}))}
