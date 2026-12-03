export const state={mode:'menu',level:0,distance:0,water:100,heat:0,drops:0,lane:1,jumping:false,velocityY:0,dashTime:0,dashCooldown:0,elapsed:0,score:0,toastTimer:0};
export function resetRun(){Object.assign(state,{mode:'playing',distance:0,water:100,heat:0,drops:0,lane:1,jumping:false,velocityY:0,dashTime:0,dashCooldown:0,elapsed:0,score:0});}
