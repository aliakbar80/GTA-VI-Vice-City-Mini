'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Car } from '@/components/vehicles/Car';
import { useGameStore } from '@/stores/gameStore';

function Character({running=false, stride=0}:{running?:boolean;stride?:number}) {
 const limbs=useRef<(THREE.Group|null)[]>([]); const phase=useRef(stride);const paused=useGameStore(s=>s.paused);
 useFrame((_,dt)=>{if(paused)return;if(running)phase.current+=dt*9;limbs.current.forEach((limb,i)=>{if(limb)limb.rotation.x=running?Math.sin(phase.current+i*Math.PI)*.34:Math.sin(phase.current*.45+i*Math.PI)*.025;});});
 return <group>
  <mesh position={[0,1.47,0]} castShadow><capsuleGeometry args={[.32,.65,5,10]}/><meshStandardMaterial color="#e6e2d9" roughness={.82}/></mesh>
  <mesh position={[0,2.2,0]} castShadow><sphereGeometry args={[.24,18,14]}/><meshStandardMaterial color="#b87557" roughness={.76}/></mesh>
  <mesh position={[0,2.42,.02]} scale={[1.05,.42,1.05]} castShadow><sphereGeometry args={[.24,16,10]}/><meshStandardMaterial color="#17222c" roughness={.85}/></mesh>
  <mesh position={[0,1.13,.01]} castShadow><capsuleGeometry args={[.13,.42,4,8]}/><meshStandardMaterial color="#35465d" roughness={.8}/></mesh>
  {[-1,1].map((side)=><group key={side} ref={el=>{limbs.current[side===-1?0:1]=el;}} position={[side*.42,1.75,0]} rotation={[0,0,side*-.05]}>
    <mesh position={[0,-.25,0]} castShadow><capsuleGeometry args={[.105,.38,4,8]}/><meshStandardMaterial color="#b87557" roughness={.82}/></mesh>
    <mesh position={[0,-.8,0]} castShadow><capsuleGeometry args={[.14,.55,4,8]}/><meshStandardMaterial color="#27374b" roughness={.88}/></mesh>
    <mesh position={[0,-1.13,-.1]} rotation={[Math.PI/2,0,0]}><boxGeometry args={[.3,.16,.48]}/><meshStandardMaterial color="#e9e4d8" roughness={.7}/></mesh>
  </group>)}
  <mesh position={[0,2.19,-.19]}><sphereGeometry args={[.035,8,6]}/><meshStandardMaterial color="#231e1d"/></mesh>
 </group>;
}

function TrafficCar({start, lane, speed, color}:{start:number;lane:number;speed:number;color:string}) {
 const ref=useRef<THREE.Group>(null); const pos=useRef(start); const stopped=useRef(false); const wait=useRef(0);const paused=useGameStore(s=>s.paused);
 useFrame((_,delta)=>{if(paused)return;if(wait.current>0)wait.current-=delta;else{pos.current+=delta*speed;if(!stopped.current&&Math.abs(pos.current+20)<Math.abs(speed*delta)){wait.current=2.1;stopped.current=true;}}if(Math.abs(pos.current+20)>7)stopped.current=false;if(pos.current>69)pos.current=-69;if(pos.current< -69)pos.current=69;if(ref.current)ref.current.position.z=pos.current;});
 return <group ref={ref} position={[lane,0,start]} rotation={[0,speed>0?Math.PI:0,0]} scale={[.77,.8,.82]}><Car color={color} headlights={false} wheelSpeed={speed}/></group>;
}

function Pedestrian({x,z,phase,target}:{x:number;z:number;phase:number;target:THREE.Vector3}) {
 const ref=useRef<THREE.Group>(null); const tick=useRef(phase);const paused=useGameStore(s=>s.paused);
 useFrame((_,d)=>{if(paused)return;tick.current+=d*.75;if(ref.current){const wanderX=x+Math.sin(tick.current*.65)*.42,wanderZ=z+Math.sin(tick.current)*2.4;const dx=wanderX-target.x,dz=wanderZ-target.z,dist=Math.hypot(dx,dz);const react=dist<5?Math.max(0,5-dist)/5:0;ref.current.position.z=wanderZ+(dist?dz/dist*react*2:0);ref.current.position.x=wanderX+(dist?dx/dist*react*2:0);ref.current.rotation.y=Math.cos(tick.current*.65)*.22+(react?Math.atan2(dx,dz)*.6:0);}});
 return <group ref={ref} position={[x,0,z]} scale={.82}><Character running stride={tick.current*5}/></group>;
}

export function Actors() {
 const player=useRef<THREE.Group>(null), car=useRef<THREE.Group>(null);
 const playerPos=useRef(new THREE.Vector3(-1.45,0,4.5)); const carPos=useRef(new THREE.Vector3(1.4,0,3.4));
 const yaw=useRef(0), carYaw=useRef(0), velocity=useRef(0), stride=useRef(0), keys=useRef<Set<string>>(new Set()), lastSpeed=useRef(-1);
 const {camera,gl}=useThree(); const weather=useGameStore(s=>s.weather); const paused=useGameStore(s=>s.paused);
 const inCar=useGameStore(s=>s.inCar), setInCar=useGameStore(s=>s.setInCar), setSpeed=useGameStore(s=>s.setSpeed);
 const camYaw=useRef(0), camPitch=useRef(.18); const [moving,setMoving]=useState(false);
 useEffect(()=>{
  const down=(e:KeyboardEvent)=>{const k=e.key.toLowerCase();if(['w','a','s','d',' ','shift','e','escape'].includes(k))e.preventDefault();keys.current.add(k);if(k==='w'||k==='s')setMoving(true);if(k==='e'&&!e.repeat){const p=playerPos.current.distanceTo(carPos.current);if(inCar){playerPos.current.set(carPos.current.x+Math.cos(carYaw.current)*2.2,0,carPos.current.z+Math.sin(carYaw.current)*2.2);setInCar(false);setSpeed(0);}else if(p<4.5)setInCar(true);}if(k==='escape')useGameStore.getState().setPaused(!useGameStore.getState().paused);};
  const up=(e:KeyboardEvent)=>{keys.current.delete(e.key.toLowerCase());if(!keys.current.has('w')&&!keys.current.has('s'))setMoving(false);};
  const blur=()=>{keys.current.clear();setMoving(false);}; window.addEventListener('keydown',down);window.addEventListener('keyup',up);window.addEventListener('blur',blur);
  return()=>{window.removeEventListener('keydown',down);window.removeEventListener('keyup',up);window.removeEventListener('blur',blur);};
 },[inCar,setInCar,setSpeed]);
 useEffect(()=>{const canvas=gl.domElement;const lock=()=>{if(document.pointerLockElement!==canvas&&canvas.requestPointerLock)canvas.requestPointerLock();};canvas.addEventListener('click',lock);const move=(e:MouseEvent)=>{if(document.pointerLockElement===canvas){camYaw.current-=e.movementX*.0024;camPitch.current=THREE.MathUtils.clamp(camPitch.current+e.movementY*.0017,-.04,.65);}};document.addEventListener('mousemove',move);return()=>{canvas.removeEventListener('click',lock);document.removeEventListener('mousemove',move);};},[gl]);
 useFrame((_,dt)=>{
  const d=Math.min(dt,.04), k=keys.current;
  if(!paused){
   if(inCar){const throttle=(k.has('w')?1:0)-(k.has('s')?1:0);const braking=k.has(' ');velocity.current+=throttle*d*8.2;if(braking)velocity.current*=Math.max(0,1-d*6.8);else if(!throttle)velocity.current*=Math.max(0,1-d*.9);velocity.current=THREE.MathUtils.clamp(velocity.current,-7,22);
    const steer=(k.has('a')?1:0)-(k.has('d')?1:0);carYaw.current+=steer*d*1.25*Math.min(1,Math.abs(velocity.current)/3)*Math.sign(velocity.current||1);
    const next=carPos.current.clone().add(new THREE.Vector3(-Math.sin(carYaw.current),0,-Math.cos(carYaw.current)).multiplyScalar(velocity.current*d));
    if(Math.abs(next.x)>6.5||Math.abs(next.z)>69){velocity.current*=-.28;} else {carPos.current.copy(next);}
    if(car.current){car.current.position.copy(carPos.current);car.current.rotation.y=carYaw.current;}
    const mph=Math.round(Math.abs(velocity.current)*5.8);if(mph!==lastSpeed.current){lastSpeed.current=mph;setSpeed(mph);}
   }else{
    const turn=(k.has('a')?1:0)-(k.has('d')?1:0);yaw.current+=turn*d*2.35;
    const forward=(k.has('w')?1:0)-(k.has('s')?1:0);const run=k.has('shift');const pace=run?7.6:4.2;
    if(forward){const tx=playerPos.current.x-Math.sin(yaw.current)*forward*pace*d;const tz=playerPos.current.z-Math.cos(yaw.current)*forward*pace*d;
      if(Math.abs(tx)<10.3&&Math.abs(tz)<70&&!Array.from({length:9},(_,i)=>-59+i*14.5).some(z=>Math.hypot(tx-Math.sign(tx||1)*9.65,tz-z)<.82)){playerPos.current.x=tx;playerPos.current.z=tz;}stride.current+=d*(run?12:8);
    }
    if(player.current){player.current.position.copy(playerPos.current);player.current.rotation.y=yaw.current;}
   }
  }
  const target=inCar?carPos.current:playerPos.current;
  const heading=inCar?carYaw.current:yaw.current;
  const distance=inCar?8.8:7.6;
  const desired=new THREE.Vector3(target.x+Math.sin(heading+camYaw.current)*distance, target.y+3.2+camPitch.current*2, target.z+Math.cos(heading+camYaw.current)*distance);
  camera.position.lerp(desired,1-Math.exp(-d*5));const look=target.clone().add(new THREE.Vector3(0,inCar?1.2:1.55,0));camera.lookAt(look);
 });
 return <>
  <group ref={player} position={playerPos.current.toArray()} visible={!inCar}><Character running={moving} stride={stride.current}/></group>
  <group ref={car} position={carPos.current.toArray()}><Car color="#e76c52" headlights={weather==='AFTER DARK'}/></group>
  <TrafficCar start={-38} lane={-3.5} speed={4.6} color="#a7d8d1"/><TrafficCar start={38} lane={3.5} speed={-3.8} color="#e2b85d"/>
  <Pedestrian x={-8.6} z={-11} phase={.3} target={playerPos.current}/><Pedestrian x={8.6} z={18} phase={2.2} target={playerPos.current}/><Pedestrian x={-8.7} z={43} phase={4.5} target={playerPos.current}/>
 </>;
}
