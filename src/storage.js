const KEY='desert-survival-g0156';
export function loadBest(){try{return Number(localStorage.getItem(KEY)||0)}catch{return 0}}
export function saveBest(score){try{localStorage.setItem(KEY,String(Math.max(score,loadBest())))}catch{}}
