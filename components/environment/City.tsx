'use client';
import { useLayoutEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useGameStore } from '@/stores/gameStore';
import { Puddle } from '@/components/environment/Puddle';

const glassColors = ['#182a43', '#24415a', '#30495a', '#263b51'];
function Building({ x, z, height, width, tint, name, shop = false }: {x:number;z:number;height:number;width:number;tint:string;name:string;shop?:boolean}) {
  const rows=Math.max(2,Math.floor(height/1.5)),columns=Math.max(2,Math.floor(width/1.7));
  const windows=useMemo(()=>Array.from({length:rows*columns},(_,i)=>{const row=Math.floor(i/columns),col=i%columns;return{x:(col-(columns-1)/2)*(width/columns),y:2.1+row*1.42,w:width/columns-.16};}),[rows,columns,width]);
  const windowMesh=useRef<THREE.InstancedMesh>(null),mullionMesh=useRef<THREE.InstancedMesh>(null),sillMesh=useRef<THREE.InstancedMesh>(null);
  useLayoutEffect(()=>{const matrix=new THREE.Matrix4();windows.forEach((p,i)=>{matrix.makeTranslation(p.x,p.y,5.06);windowMesh.current?.setMatrixAt(i,matrix);matrix.makeTranslation(p.x,p.y,5.0);mullionMesh.current?.setMatrixAt(i,matrix);});for(let row=0;row<rows;row++){matrix.compose(new THREE.Vector3(0,1.48+row*1.42,5.03),new THREE.Quaternion(),new THREE.Vector3(width,1,1));sillMesh.current?.setMatrixAt(row,matrix);}if(windowMesh.current)windowMesh.current.instanceMatrix.needsUpdate=true;if(mullionMesh.current)mullionMesh.current.instanceMatrix.needsUpdate=true;if(sillMesh.current)sillMesh.current.instanceMatrix.needsUpdate=true;},[windows,rows,width]);
  return <group position={[x, 0, z]}>
    <mesh position={[0,height/2,0]} castShadow receiveShadow><boxGeometry args={[width,height,10]} /><meshStandardMaterial color={tint} roughness={0.68} /></mesh>
    <mesh position={[0,height+0.1,0]} castShadow><boxGeometry args={[width+0.35,.26,10.3]} /><meshStandardMaterial color="#d9c9ad" roughness={.72}/></mesh>
    <instancedMesh ref={windowMesh} args={[undefined,undefined,windows.length]} castShadow receiveShadow>
      <planeGeometry args={[width/columns-.16,1.03]}/>
      <meshStandardMaterial color={glassColors[1]} metalness={.62} roughness={.2} emissive={useGameStore.getState().weather==='AFTER DARK'?'#ffc381':'#000000'} emissiveIntensity={.32}/>
    </instancedMesh>
    <instancedMesh ref={mullionMesh} args={[undefined,undefined,windows.length]}>
      <boxGeometry args={[.055,1.2,.08]}/><meshStandardMaterial color="#ccbda4" metalness={.32}/>
    </instancedMesh>
    <instancedMesh ref={sillMesh} args={[undefined,undefined,rows]}>
      <boxGeometry args={[1,.13,.16]}/><meshStandardMaterial color="#d3c2a8"/>
    </instancedMesh>
    <mesh position={[0,1.48,5.12]}><boxGeometry args={[width-.4,.18,.12]}/><meshStandardMaterial color={shop?'#f58b66':'#c9bda9'} emissive={shop?'#ff573e':'#000'} emissiveIntensity={shop ? .5 : 0}/></mesh>
    {shop && <>
      <mesh position={[0,3.75,5.13]}><boxGeometry args={[width-.7,.72,.17]}/><meshStandardMaterial color="#101c2d" emissive="#e9467a" emissiveIntensity={.55}/></mesh>
      <Text position={[0,3.75,5.24]} fontSize={.35} maxWidth={width-1} color="#ffb7a8" anchorX="center" anchorY="middle" letterSpacing={.14}>{name}</Text>
      <mesh position={[0,2.05,5.2]}><planeGeometry args={[width*.52,1.35]}/><meshStandardMaterial color="#7cd0d3" metalness={.3} roughness={.2} emissive="#14747d" emissiveIntensity={.28}/></mesh>
      <mesh position={[-width*.36,.55,5.25]}><boxGeometry args={[.82,1.05,.18]}/><meshStandardMaterial color="#182431" roughness={.28}/></mesh>
    </>}
    <mesh position={[0,.24,5.18]}><boxGeometry args={[width+.35,.28,.36]}/><meshStandardMaterial color="#cebda3" roughness={.7}/></mesh>
  </group>;
}

function Palm({x,z,scale=1}:{x:number;z:number;scale?:number}) {
 const fronds=Array.from({length:8},(_,i)=>i);
 return <group position={[x,0,z]} scale={scale}>
   <mesh position={[0,2.65,0]} rotation={[0,0,-.035]} castShadow><cylinderGeometry args={[.2,.34,5.3,9]}/><meshStandardMaterial color="#76503c" roughness={.9}/></mesh>
   <mesh position={[0,5.22,0]}><sphereGeometry args={[.36,10,8]}/><meshStandardMaterial color="#647b46"/></mesh>
   {fronds.map(i=><group key={i} rotation={[0,(i/8)*Math.PI*2,0]}>
    <mesh position={[0,5.58,1.03]} rotation={[-.34,0,0]} scale={[.19,.09,1.35]} castShadow><sphereGeometry args={[1,8,5]}/><meshStandardMaterial color={i%2?'#426d54':'#57794e'}/></mesh>
    <mesh position={[0,5.4,1.7]} rotation={[-.34,0,0]} scale={[.07,.05,.78]}><sphereGeometry args={[1,7,4]}/><meshStandardMaterial color="#82925b"/></mesh>
   </group>)}
 </group>;
}

function StreetFurniture({x,z}:{x:number;z:number}) {
 return <group position={[x,0,z]}>
  <mesh position={[0,.5,0]} castShadow><boxGeometry args={[.75,1,.65]}/><meshStandardMaterial color="#39434a" roughness={.8}/></mesh>
  <mesh position={[0,1.03,0]}><boxGeometry args={[.78,.09,.68]}/><meshStandardMaterial color="#e6a34c" metalness={.3}/></mesh>
  <mesh position={[1.1,.55,.4]}><boxGeometry args={[1.3,.09,.4]}/><meshStandardMaterial color="#80654f"/></mesh>
  <mesh position={[1.1,.9,.57]}><boxGeometry args={[1.3,.65,.08]}/><meshStandardMaterial color="#80654f"/></mesh>
  <mesh position={[-1.05,1.5,-.25]}><cylinderGeometry args={[.045,.07,3,8]}/><meshStandardMaterial color="#4a5258" metalness={.55}/></mesh>
 </group>;
}

export function City() {
 const weather=useGameStore(s=>s.weather); const wet=weather==='RAIN';
 return <>
  <color attach="background" args={[weather==='AFTER DARK'?'#111b32':weather==='RAIN'?'#596b82':'#91c6db']}/>
  <fog attach="fog" args={[weather==='AFTER DARK'?'#18243a':weather==='RAIN'?'#718194':'#a4d1db',34,145]}/>
  <group>
  <ambientLight intensity={weather==='AFTER DARK'?.38:weather==='RAIN'?.65:1.08} color={weather==='AFTER DARK'?'#9ab6ff':'#ffe3c0'}/>
  <directionalLight position={[-35,52,-18]} intensity={weather==='AFTER DARK'?.3:weather==='RAIN'?.65:3.2} color={weather==='AFTER DARK'?'#7894ff':'#ffd7a0'} castShadow shadow-mapSize={[2048,2048]} shadow-camera-left={-48} shadow-camera-right={48} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-bias={-.00018}/>
  {weather==='AFTER DARK' && <hemisphereLight args={['#355078','#151c2d',.7]}/>}
  <mesh rotation={[-Math.PI/2,0,0]} position={[0,-.12,0]} receiveShadow><planeGeometry args={[240,240]}/><meshStandardMaterial color="#847d70" roughness={wet?.28:.9} metalness={wet?.2:0}/></mesh>
  <mesh position={[-59,-.035,0]} receiveShadow><boxGeometry args={[78,.09,210]}/><meshStandardMaterial color={weather==='AFTER DARK'?'#102f42':'#256a78'} roughness={wet?.18:.29} metalness={.3} emissive="#0b2932" emissiveIntensity={.25}/></mesh>
  {Array.from({length:18},(_,i)=><mesh key={`ripple-${i}`} position={[-59,.014,-92+i*10.7]}><boxGeometry args={[44,.012,.035]}/><meshStandardMaterial color="#9bc2b6" transparent opacity={.14} roughness={.25}/></mesh>)}
  {[[-28,31,-79],[15,35,-103],[50,29,-81]].map(([x,y,z],i)=><group key={`cloud-${i}`} position={[x,y,z]}>
    {[-1,0,1].map((n)=><mesh key={n} position={[n*2.6,Math.abs(n)*.8,0]} scale={[3.8,1.4,1.65]}><sphereGeometry args={[1,14,10]}/><meshStandardMaterial color={weather==='AFTER DARK'?'#394454':'#e2d4c8'} transparent opacity={weather==='RAIN'?.58:.76} roughness={1}/></mesh>)}
  </group>)}
  <mesh position={[0,-.045,0]} receiveShadow><boxGeometry args={[13.8,.15,156]}/><meshStandardMaterial color={wet?'#202d3b':'#333b42'} roughness={wet?.19:.88} metalness={wet?.32:.12}/></mesh>
  <mesh position={[0,.035,0]}><boxGeometry args={[.12,.02,150]}/><meshStandardMaterial color="#e8c682" emissive="#ae803b" emissiveIntensity={.22}/></mesh>
  {Array.from({length:17},(_,i)=><mesh key={i} position={[0,.045,-70+i*9]}><boxGeometry args={[.14,.02,4.3]}/><meshStandardMaterial color="#e7dfc5"/></mesh>)}
  {[-1,1].map(side=><group key={side}>
   <mesh position={[side*8.35,.12,0]} receiveShadow><boxGeometry args={[2.9,.35,156]}/><meshStandardMaterial color="#c6b7a2" roughness={wet?.42:.88}/></mesh>
   <mesh position={[side*7.22,.31,0]}><boxGeometry args={[.08,.07,156]}/><meshStandardMaterial color="#f1d5a7"/></mesh>
   {Array.from({length:5},(_,i)=><Building key={i} x={side*15.3} z={-51+i*25.5} height={i%2?12:17} width={i===2?10:8.5} tint={['#c5ab8c','#75828b','#d2bd9f','#78909a','#cfad95'][i]} name={i===2?'OCEAN DRIVE':'PALM HOUSE'} shop={i===1||i===3}/>)}
   {Array.from({length:9},(_,i)=><Palm key={i} x={side*9.65} z={-59+i*14.5} scale={i%3===0?.92:1}/>) }
  </group>)}
  {/* Side street and painted crosswalk */}
  <mesh position={[24,.02,-20]}><boxGeometry args={[40,.1,9]}/><meshStandardMaterial color="#303940" roughness={wet?.2:.85}/></mesh>
  {Array.from({length:7},(_,i)=><mesh key={i} position={[-5.3+i*1.75,.055,-20]}><boxGeometry args={[.92,.025,2.5]}/><meshStandardMaterial color="#ece5d6"/></mesh>)}
  {Array.from({length:6},(_,i)=><StreetFurniture key={i} x={(i%2?1:-1)*10.35} z={-43+i*17}/>) }
  {/* Curved street lamps with pools of warm light */}
  {[-49,-14,20,49].map((z,i)=><group key={z} position={[i%2?9.7:-9.7,0,z]}>
    <mesh position={[0,3.1,0]}><cylinderGeometry args={[.075,.12,6.2,8]}/><meshStandardMaterial color="#434e56" metalness={.75}/></mesh>
    <mesh position={[i%2?-.58:.58,6.15,0]} rotation={[0,0,i%2?.12:-.12]}><boxGeometry args={[1.35,.12,.34]}/><meshStandardMaterial color="#38454c"/></mesh>
    <mesh position={[i%2?-1.1:1.1,6.04,0]}><sphereGeometry args={[.16,10,8]}/><meshStandardMaterial color="#ffd5a0" emissive="#ffac6b" emissiveIntensity={weather==='AFTER DARK'?3:wet?1:.25}/></mesh>
    {weather==='AFTER DARK' && <pointLight position={[i%2?-1:1,5.8,0]} color="#ffbd85" intensity={28} distance={11}/>}
  </group>)}
  {/* Signal arms */}
  {[-6.4,6.4].map((x,i)=><group key={x} position={[x,0,-20]}>
    <mesh position={[0,3.1,0]}><cylinderGeometry args={[.12,.17,6.2,8]}/><meshStandardMaterial color="#59636b" metalness={.7}/></mesh>
    <mesh position={[0,6.05,0]}><boxGeometry args={[.65,1.55,.5]}/><meshStandardMaterial color="#202c34"/></mesh>
    {[0,1,2].map((n)=><mesh key={n} position={[0,6.52-n*.47,.27]}><sphereGeometry args={[.15,12,10]}/><meshStandardMaterial color={n===0?'#ee554d':n===1?'#eab94f':'#68c58a'} emissive={n===0?'#d82422':'#000'} emissiveIntensity={n===0?.65:0}/></mesh>)}
  </group>)}
  <Text position={[-7,2.6,-5]} rotation={[0,Math.PI/2,0]} fontSize={.55} color="#f2e6cc" anchorX="center">OCEAN AVE</Text>
  {wet && <><Rain />
   <Puddle position={[-4.2,.047,-9]} scale={[2.2,1.1,1]}/><Puddle position={[3.5,.047,-25]} scale={[2.8,1.45,1]}/><Puddle position={[-1.2,.047,18]} scale={[3.2,.9,1]}/><Puddle position={[5,.047,41]} scale={[1.8,1.6,1]}/><Puddle position={[-5.1,.047,53]} scale={[2.1,1.2,1]}/>
  </>}
 </group></>;
}

function Rain(){
 const points=useRef<THREE.Points>(null);const positions=useMemo(()=>{const a=new Float32Array(420*3);for(let i=0;i<420;i++){a[i*3]=(Math.random()-.5)*48;a[i*3+1]=Math.random()*20;a[i*3+2]=(Math.random()-.5)*90;}return a;},[]);
 useFrame((_,dt)=>{const attr=points.current?.geometry.attributes.position as THREE.BufferAttribute|undefined;if(!attr)return;const a=attr.array as Float32Array;for(let i=0;i<420;i++){a[i*3+1]-=dt*19;if(a[i*3+1]<.2){a[i*3+1]=19+Math.random()*3;a[i*3]=(Math.random()-.5)*48;a[i*3+2]=(Math.random()-.5)*90;}}attr.needsUpdate=true;});
 return <points ref={points} position={[0,0,0]}><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions,3]}/></bufferGeometry><pointsMaterial color="#c8e5ff" size={.075} transparent opacity={.58} sizeAttenuation/></points>;
}
