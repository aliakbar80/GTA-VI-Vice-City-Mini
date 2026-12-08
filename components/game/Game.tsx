'use client';
import { Suspense, useEffect, useState } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import { Physics, RigidBody, CuboidCollider } from '@react-three/rapier';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { City } from '@/components/environment/City';
import { Actors } from '@/components/player/Actors';
import { HUD } from '@/components/ui/HUD';
import { useGameStore } from '@/stores/gameStore';

function Scene() {
 const quality=useGameStore(s=>s.quality),weather=useGameStore(s=>s.weather);
 return <>
  <City />
  <Environment resolution={128} background={false}>
   <Lightformer form="rect" intensity={weather==='AFTER DARK'?1.4:2.8} color={weather==='AFTER DARK'?'#6479c7':'#ffd2aa'} scale={[12,5,1]} position={[-8,8,-14]} rotation={[0,.45,0]}/>
   <Lightformer form="rect" intensity={weather==='AFTER DARK'?1.8:1.2} color="#5bb3c5" scale={[8,3,1]} position={[10,4,7]} rotation={[0,-.8,0]}/>
  </Environment>
  <Physics gravity={[0,-9.81,0]} timeStep="vary" paused={useGameStore.getState().paused}>
   <RigidBody type="fixed" colliders={false}>
    <CuboidCollider args={[120,.12,120]} position={[0,-.24,0]}/>
    <CuboidCollider args={[.3,4,76]} position={[-10.7,3,0]}/><CuboidCollider args={[.3,4,76]} position={[10.7,3,0]}/>
   </RigidBody>
  </Physics>
  <Actors />
  <ContactShadows position={[0,.025,0]} opacity={.24} scale={30} blur={2.4} far={10} resolution={quality==='LOW'?128:256}/>
  {quality!=='LOW' && <EffectComposer multisampling={0}><Bloom intensity={.56} luminanceThreshold={.78} luminanceSmoothing={.25} mipmapBlur/><Vignette eskil={false} offset={.2} darkness={.52}/></EffectComposer>}
 </>;
}

export function Game() {
 const quality=useGameStore(s=>s.quality);const [loaded,setLoaded]=useState(false);const [progress,setProgress]=useState(4);
 useEffect(()=>{const timer=setInterval(()=>setProgress(p=>{const n=Math.min(100,p+Math.random()*17+9);if(n>=100){clearInterval(timer);setTimeout(()=>setLoaded(true),380);}return n;}),150);return()=>clearInterval(timer);},[]);
 return <main className="game-shell">
  <Canvas shadows dpr={quality==='HIGH'?[1,1.7]:quality==='BALANCED'?[1,1.35]:[1,1]} camera={{position:[0,4,12],fov:58,near:.1,far:190}} gl={{antialias:true,powerPreference:'high-performance',toneMapping:THREE.ACESFilmicToneMapping}}>
   <Suspense fallback={null}><Scene /></Suspense>
  </Canvas>
  {!loaded && <div className="loading-screen"><div className="load-top"><span className="brand-mark">VC</span><span>VICE CITY / DISTRICT 04</span></div><div className="loading-center"><div className="sunset-disc"/><p className="eyebrow">A SMALL SLICE OF PARADISE</p><h1>THE CITY<br/><i>IS YOURS.</i></h1><p className="load-copy">Loading the coast, the boulevard, the whole beautiful mess.</p></div><div className="load-bottom"><span>MIAMI, FLORIDA · 1986—NOW</span><div className="progress-wrap"><div className="progress-track"><i style={{width:`${progress}%`}}/></div><span>{Math.round(progress)}%</span></div></div></div>}
  <HUD />
 </main>;
}
