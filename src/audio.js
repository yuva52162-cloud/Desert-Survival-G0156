export class AudioFX{
 constructor(){this.ctx=null;}
 beep(freq=600,duration=.08){try{this.ctx??=new (window.AudioContext||window.webkitAudioContext)();const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=freq;o.connect(g);g.connect(this.ctx.destination);g.gain.setValueAtTime(.06,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);o.start();o.stop(this.ctx.currentTime+duration);}catch{}}
 collect(){this.beep(880,.12)} hit(){this.beep(150,.2)} win(){this.beep(1040,.25)}
}
