import * as THREE from 'three';
export class Hazards{
 constructor(scene){this.scene=scene;this.items=[];}
 spawn(z,lane,type='rock'){const group=new THREE.Group();const cactus=new THREE.Group();if(type==='cactus'){const mat=new THREE.MeshStandardMaterial({color:0x47734b,roughness:1});const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.28,1.7,8),mat);trunk.position.y=.85;cactus.add(trunk);const arm=new THREE.Mesh(new THREE.CylinderGeometry(.12,.14,.8,8),mat);arm.position.set(.3,.8,0);arm.rotation.z=-.9;cactus.add(arm);group.add(cactus);}else{const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.75,0),new THREE.MeshStandardMaterial({color:0x75604f,roughness:1}));rock.position.y=.55;rock.scale.set(1,.8,.8);group.add(rock);}group.position.set((lane-1)*3.2,0,z);this.scene.add(group);this.items.push({group,lane,type,hit:false});}
 update(dt,speed,player,onHit){for(const h of this.items){h.group.position.z+=speed*dt;if(!h.hit&&Math.abs(h.group.position.z-player.z)<1&&Math.abs(h.group.position.x-player.x)<1.15&&player.y<.8){h.hit=true;onHit();}}this.items=this.items.filter(h=>h.group.position.z<12);}
 clear(){this.items.forEach(h=>this.scene.remove(h.group));this.items=[];}
}
