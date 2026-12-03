import * as THREE from 'three';
export class Pickups{
 constructor(scene){this.scene=scene;this.items=[];this.material=new THREE.MeshStandardMaterial({color:0x78e3f1,emissive:0x174c60,metalness:.15,roughness:.2});}
 spawn(z,lane){const g=new THREE.Group();const orb=new THREE.Mesh(new THREE.IcosahedronGeometry(.34,1),this.material);orb.position.y=1.1;g.add(orb);const ring=new THREE.Mesh(new THREE.TorusGeometry(.48,.035,8,24),new THREE.MeshBasicMaterial({color:0xc5f8ff}));ring.position.y=1.1;g.add(ring);g.position.set((lane-1)*3.2,0,z);this.scene.add(g);this.items.push({group:g,orb,ring,taken:false});}
 update(dt,speed,player,onCollect){for(const p of this.items){p.group.position.z+=speed*dt;p.orb.rotation.y+=dt*1.8;p.ring.rotation.z+=dt*1.3;if(!p.taken&&Math.abs(p.group.position.z-player.z)<1.1&&Math.abs(p.group.position.x-player.x)<1.25){p.taken=true;this.scene.remove(p.group);onCollect();}}this.items=this.items.filter(p=>!p.taken&&p.group.position.z<12);}
 clear(){this.items.forEach(p=>this.scene.remove(p.group));this.items=[];}
}
