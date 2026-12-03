import {state} from './state.js';
import {LEVELS} from './levels.js';
const $=id=>document.getElementById(id);
export class HUD{
 constructor(){this.root=$('hud');this.toast=$('toast');}
 show(){this.root.classList.remove('hidden');}
 hide(){this.root.classList.add('hidden');}
 update(){const l=LEVELS[state.level];$('level-label').textContent='LEVEL '+(state.level+1)+' / 7';$('water-fill').style.width=state.water+'%';$('heat-fill').style.width=state.heat+'%';$('water-value').textContent=Math.round(state.water)+'%';$('heat-value').textContent=Math.round(state.heat)+'%';$('distance-value').textContent=Math.floor(state.distance)+' m';$('drops-value').textContent=state.drops;}
 message(text){this.toast.textContent=text;this.toast.classList.add('show');clearTimeout(this.timer);this.timer=setTimeout(()=>this.toast.classList.remove('show'),1500);}
}
