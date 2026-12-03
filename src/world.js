import * as THREE from 'three';
import {COLORS,CONFIG} from './config.js';
export class World{
 constructor(scene){this.scene=scene;this.items=[];this.makeGround();this.makeDunes();this.makeProps();}
 makeGround(){const g=new THREE.PlaneGeometry(200,CONFIG.trackLength+100);const m=new THREE.MeshStandardMaterial({color:COLORS.sand,roughness:1});this.ground=new THREE.Mesh(g,m);this.ground.rotation.x=-Math.PI/2;this.ground.position.z=-65;this.ground.receiveShadow=true;this.scene.add(this.ground);}
 makeDunes(){for(let i=0;i<18;i++){const mesh=new THREE.Mesh(new THREE.SphereGeometry(1,24,14),new THREE.MeshStandardMaterial({color:i%2?0xc77f45:0xe5aa65,roughness:1}));mesh.scale.set(9+Math.random()*10,1.8+Math.random()*2,12+Math.random()*12);mesh.position.set((Math.random()-.5)*48,-1.3,-i*13-10);this.scene.add(mesh);}}
 makeProps(){for(let i=0;i<42;i++){const x=(Math.random()-.5)*34,z=-Math.random()*220;const group=new THREE.Group();const rock=new THREE.Mesh(new THREE.DodecahedronGeometry(.4+Math.random()*.8,0),new THREE.MeshStandardMaterial({color:COLORS.rock,roughness:1}));rock.position.y=.35;rock.scale.y=.65;group.add(rock);group.position.set(x,0,z);this.scene.add(group);}}
 update(dt,speed){this.ground.position.z+=speed*dt;if(this.ground.position.z>0)this.ground.position.z=-65;}
}
