import {Game} from './game.js';
import {Controls} from './controls.js';
const game=new Game();
const controls=new Controls((action,pressed)=>{if(pressed)game.action(action);});
window.addEventListener('blur',()=>{if(window.__desertGame?.mode==='playing')game.action('pause');});
window.__desertGame=game;
