import * as THREE from 'three';
export class Effects{
 constructor(scene){this.scene=scene;this.bits=[];}
 burst(position,color=0x8deaff){for(let i=0;i<10;i++){const mesh=new THREE.Mesh(new THREE.SphereGeometry(.07,6,6),new THREE.MeshBasicMaterial({color}));mesh.position.copy(position);this.scene.add(mesh);this.bits.push({mesh,vel:new THREE.Vector3((Math.random()-.5)*3,Math.random()*3,(Math.random()-.5)*3),life:.55});}}
 update(dt){for(const b of this.bits){b.life-=dt;b.mesh.position.addScaledVector(b.vel,dt);b.vel.y-=5*dt;b.mesh.scale.multiplyScalar(.97);}this.bits=this.bits.filter(b=>{if(b.life<=0){this.scene.remove(b.mesh);return false;}return true;});}
}
