var r=Object.defineProperty;var g=Object.getOwnPropertyDescriptor;var u=Object.getOwnPropertyNames;var p=Object.prototype.hasOwnProperty;var w=(t,a)=>{for(var o in a)r(t,o,{get:a[o],enumerable:!0})},k=(t,a,o,n)=>{if(a&&typeof a=="object"||typeof a=="function")for(let i of u(a))!p.call(t,i)&&i!==o&&r(t,i,{get:()=>a[i],enumerable:!(n=g(a,i))||n.enumerable});return t};var y=t=>k(r({},"__esModule",{value:!0}),t);var v={};w(v,{default:()=>m});module.exports=y(v);var e=require("@raycast/api"),l=require("@raycast/utils");function m(){return _jsx(e.List,{isShowingDetail:!0,searchBarPlaceholder:"Search for your favorite game..."},[{name:"Tetris",highlights:["No-Modifier Controls","ASCII","High-Refresh Game","Classic"],author:"EvanZhouDev",wikipedia:"Tetris",markdown:`
# Tetris

The classic block-stacking game, remade in Raycast!

Control the falling block with WASD, and clear as many lines as you can.
            `,commandName:"tetris",icon:"tetris.png"},{name:"Wordle",highlights:["Color","SVG","Multi-Mode"],author:"EvanZhouDev",wikipedia:"Wordle",markdown:`
# Wordle

The famous word guessing game, replicated beautifully in Raycast.

You have 6 guesses to figure out a 5 letter word, with clues that reveal themselves along the way.

Modes:
1. *Daily Wordle*: Play the daily puzzle from New York Times. Get a new puzzle each day!
2. *Wordle Unlimited*: Finished the daily puzzle? Keep on playing! From the official list of possible words, Wordle Unlimited is an amazing experience.
            `,commandName:"wordle",icon:"wordle.png"},{name:"Chrome Dino",highlights:["High-Refresh","Classic","ASCII","Has Audio"],author:"EvanZhouDev",wikipedia:"Dinosaur_Game",markdown:`
# Chrome Dinosaur Game

The classic endless runner game!

Jump over cacti with enter, and try to survive as long as you can, while you move faster and faster.

How many points can you get?
            `,commandName:"dino",icon:"dinosaur.png"},{name:"2048",highlights:["SVG","Color","Classic"],author:"EvanZhouDev",wikipedia:"2048_(video_game)",markdown:`
# 2048

A classic number game, beautifully replicated in Raycast.

Merge numbers with \u21EA + \u2190\u2191\u2192\u2193 and try to get the 2048 tile!
            `,commandName:"game2048",icon:"2048.png"},{name:"Snake",highlights:["ASCII","High-Refresh","Classic","Modifier-Less"],author:"EvanZhouDev",wikipedia:"Snake_(video_game_genre)",markdown:`
# Snake

Move a snake around with WASD to eat apples!

Make sure not to bump into walls or your tail, or it's Game Over!
            `,commandName:"snake",icon:"snake.png"}].map(({name:a,highlights:o,author:n,wikipedia:i,markdown:d,commandName:h,icon:c})=>_jsx(e.List.Item,{key:a,title:a,icon:c,detail:_jsx(e.List.Item.Detail,{metadata:_jsx(e.List.Item.Detail.Metadata,null,_jsx(e.List.Item.Detail.Metadata.TagList,{title:"Highlights"},o.map(s=>_jsx(e.List.Item.Detail.Metadata.TagList.Item,{key:s,text:s}))),_jsx(e.List.Item.Detail.Metadata.Separator,null),_jsx(e.List.Item.Detail.Metadata.Label,{title:"Author",text:n,icon:(0,l.getAvatarIcon)(n)}),_jsx(e.List.Item.Detail.Metadata.Separator,null),_jsx(e.List.Item.Detail.Metadata.Link,{title:"Wikipedia",target:`https://en.wikipedia.org/wiki/${i}`,text:a})),markdown:d}),actions:_jsx(e.ActionPanel,null,_jsx(e.Action,{title:`Play ${a}`,onAction:async()=>await(0,e.launchCommand)({name:h,type:e.LaunchType.UserInitiated})}))})))}
