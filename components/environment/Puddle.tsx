'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const vertexShader=`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`;
const fragmentShader=`
 varying vec2 vUv; uniform float uTime; uniform vec3 uTint;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){
  vec2 p=(vUv-.5)*2.0; float edge=1.0-smoothstep(.68,1.0,length(p));
  float grain=hash(floor(vUv*95.0)); float ripple=sin((vUv.x*19.0+vUv.y*12.0)+uTime*1.3)*.5+.5;
  float shimmer=pow(max(0.0,sin(vUv.x*31.0+vUv.y*23.0+uTime*1.8)),14.0);
  vec3 c=mix(vec3(.035,.09,.13),uTint,.2+ripple*.18); c+=vec3(.24,.3,.36)*shimmer*.42; c+=vec3(grain*.025);
  gl_FragColor=vec4(c,edge*(.38+shimmer*.24));
 }`;
export function Puddle({position,scale}:{position:[number,number,number];scale:[number,number,number]}){
 const mat=useRef<THREE.ShaderMaterial>(null);
 useFrame((_,dt)=>{if(mat.current)mat.current.uniforms.uTime.value+=dt;});
 return <mesh position={position} rotation={[-Math.PI/2,0,0]} scale={scale}><planeGeometry args={[1,1,1,1]}/><shaderMaterial ref={mat} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={{uTime:{value:0},uTint:{value:new THREE.Color('#5db6c1')}}} transparent depthWrite={false} side={THREE.DoubleSide}/></mesh>;
}
