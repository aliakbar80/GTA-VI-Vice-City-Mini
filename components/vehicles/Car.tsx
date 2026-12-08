'use client';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useGameStore } from '@/stores/gameStore';

export function Car({ color = '#d85c48', headlights = true, wheelSpeed }: {color?:string;headlights?:boolean;wheelSpeed?:number}) {
 const weather=useGameStore(s=>s.weather);const speed=useGameStore(s=>s.speed);const paused=useGameStore(s=>s.paused);const wheels=useRef<(THREE.Group|null)[]>([]);
 useFrame((_,dt)=>{if(paused)return;const roll=(wheelSpeed??speed)*dt*.22;wheels.current.forEach(w=>{if(w)w.rotation.x-=roll;});});
 const glass=useMemo(()=>new THREE.MeshPhysicalMaterial({color:'#19344a',metalness:.3,roughness:.15,transmission:.16,transparent:true,opacity:.9}),[]);
 return <group>
  {/* Sculpted low GT bodywork */}
  <mesh position={[0,.62,0]} scale={[1.08,.47,2.25]} castShadow receiveShadow><sphereGeometry args={[1,32,18]}/><meshPhysicalMaterial color={color} metalness={.72} roughness={weather==='RAIN'?.19:.24} clearcoat={1} clearcoatRoughness={.12}/></mesh>
  <mesh position={[0,.82,-.38]} scale={[.76,.38,.91]} castShadow><sphereGeometry args={[1,24,16]}/><meshPhysicalMaterial color={color} metalness={.62} roughness={.23} clearcoat={1}/></mesh>
  <mesh position={[0,1.02,-.34]} scale={[.68,.28,.82]} castShadow><sphereGeometry args={[1,20,12]}/><primitive object={glass}/></mesh>
  <mesh position={[0,.77,-1.1]} scale={[.96,.28,.55]}><sphereGeometry args={[1,20,12]}/><meshPhysicalMaterial color={color} metalness={.75} roughness={.2} clearcoat={1}/></mesh>
  <mesh position={[0,.81,1.02]} scale={[.92,.22,.48]}><sphereGeometry args={[1,20,12]}/><meshPhysicalMaterial color={color} metalness={.75} roughness={.19} clearcoat={1}/></mesh>
  {/* Chrome trim and grille */}
  <mesh position={[0,.52,-2.13]}><boxGeometry args={[1.18,.19,.09]}/><meshStandardMaterial color="#a9c2c5" metalness={.9} roughness={.2}/></mesh>
  <mesh position={[0,.56,-2.19]}><boxGeometry args={[.53,.15,.04]}/><meshStandardMaterial color="#101820" metalness={.3}/></mesh>
  <mesh position={[0,.34,2.07]}><boxGeometry args={[1.55,.13,.12]}/><meshStandardMaterial color="#a6adb0" metalness={.85}/></mesh>
  {[-1,1].map(side=><group key={side}>
   <mesh position={[side*.77,.78,-1.42]} rotation={[0,side*.08,0]}><boxGeometry args={[.42,.17,.09]}/><meshStandardMaterial color="#fff2cc" emissive="#ffe2a5" emissiveIntensity={headlights?2.4:.05} toneMapped={false}/></mesh>
   <mesh position={[side*.75,.68,1.77]}><boxGeometry args={[.38,.14,.08]}/><meshStandardMaterial color="#e7434b" emissive="#ff152e" emissiveIntensity={.8} toneMapped={false}/></mesh>
   <mesh position={[side*1.12,.65,-.62]}><sphereGeometry args={[.12,12,8]}/><meshStandardMaterial color="#171c20"/></mesh>
  </group>)}
  {[-1,1].flatMap(side=>[-1.36,1.36].map((z,i)=>{
   const index=(side===-1?0:2)+i;
   return <group key={`wheel-${side}-${z}`} ref={el=>{wheels.current[index]=el;}} position={[side*1.02,.42,z]}>
    <mesh rotation={[0,0,Math.PI/2]} castShadow><cylinderGeometry args={[.36,.36,.21,24]}/><meshStandardMaterial color="#111519" roughness={.86}/></mesh>
    <mesh position={[side*.115,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.235,.235,.23,20]}/><meshStandardMaterial color="#a9b2b6" metalness={.93} roughness={.18}/></mesh>
    <mesh position={[side*.13,0,0]} rotation={[0,0,Math.PI/2]}><cylinderGeometry args={[.11,.11,.24,16]}/><meshStandardMaterial color="#d7d9d6" metalness={.95} roughness={.16}/></mesh>
   </group>;
  }))}
  {/* Hood sculpt lines */}
  {[-.42,.42].map(x=><mesh key={x} position={[x,.99,-1.24]} rotation={[0,0,0]}><boxGeometry args={[.025,.013,.64]}/><meshStandardMaterial color="#ffc1a1" metalness={.5} roughness={.28}/></mesh>)}
  {headlights && <>
   <pointLight position={[-.56,.72,-1.82]} color="#fff0ce" intensity={6} distance={9} decay={2}/>
   <pointLight position={[.56,.72,-1.82]} color="#fff0ce" intensity={6} distance={9} decay={2}/>
  </>}
 </group>;
}
