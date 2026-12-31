import * as THREE from 'three';
import './style.css';

const mount=document.querySelector('#scene');
const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(38,1,0.1,100); camera.position.set(0,1.7,8);
const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.setSize(mount.clientWidth,mount.clientHeight); renderer.setClearColor(0x000000,0); mount.appendChild(renderer.domElement);
scene.add(new THREE.AmbientLight(0x4abaff,2));
const key=new THREE.PointLight(0x00eaff,35,15); key.position.set(3,4,4); scene.add(key);
const rim=new THREE.PointLight(0x465dff,25,12); rim.position.set(-3,2,-2); scene.add(rim);
const avatar=new THREE.Group(); scene.add(avatar);
const cyan=new THREE.MeshStandardMaterial({color:0x20dfff,emissive:0x087caa,emissiveIntensity:1.8,metalness:.45,roughness:.25,transparent:true,opacity:.9,wireframe:true});
const glow=new THREE.MeshBasicMaterial({color:0x65f5ff,transparent:true,opacity:.75});
function mesh(geo,mat,x,y,z,sx=1,sy=1,sz=1){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);avatar.add(m);return m;}
mesh(new THREE.SphereGeometry(.57,28,22),cyan,0,2.35,0,0.82,1.05,.78);
mesh(new THREE.SphereGeometry(.59,22,16),glow,0,2.35,0,.81,1.04,.77).material.opacity=.07;
mesh(new THREE.CylinderGeometry(.43,.62,1.25,24,1,true),cyan,0,.95,0);
mesh(new THREE.SphereGeometry(.25,20,16),cyan,-.72,1.1,0,1,2.4,1);
mesh(new THREE.SphereGeometry(.25,20,16),cyan,.72,1.1,0,1,2.4,1);
mesh(new THREE.CylinderGeometry(.24,.32,1.05,20),cyan,-.27,-.12,0);
mesh(new THREE.CylinderGeometry(.24,.32,1.05,20),cyan,.27,-.12,0);
const eyeMat=new THREE.MeshBasicMaterial({color:0x9cffff});
mesh(new THREE.SphereGeometry(.045,12,8),eyeMat,-.2,2.4,.48);
mesh(new THREE.SphereGeometry(.045,12,8),eyeMat,.2,2.4,.48);
const ringMat=new THREE.MeshBasicMaterial({color:0x00dfff,transparent:true,opacity:.55});
for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(1.05+i*.22,.008,8,100),ringMat);ring.rotation.x=Math.PI/2;ring.position.y=-.68+i*.08;avatar.add(ring);}
const particles=new THREE.Group();scene.add(particles);
for(let i=0;i<90;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.018,6,6),new THREE.MeshBasicMaterial({color:i%2?0x1cecff:0x536cff,transparent:true,opacity:.7}));const a=Math.random()*Math.PI*2,r=1.1+Math.random()*1.5;p.position.set(Math.cos(a)*r,Math.random()*4-1.1,Math.sin(a)*r);particles.add(p);}
function resize(){const w=mount.clientWidth,h=mount.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);}new ResizeObserver(resize).observe(mount);
let speaking=false;function animate(t){requestAnimationFrame(animate);avatar.position.y=Math.sin(t*.0012)*.08;avatar.rotation.y=Math.sin(t*.0005)*.18;avatar.scale.y=1+(speaking?Math.abs(Math.sin(t*.018))*.025:0);particles.rotation.y=t*.00012;renderer.render(scene,camera);}animate(0);

const messages=document.querySelector('#messages'),form=document.querySelector('#chatForm'),input=document.querySelector('#prompt'),send=document.querySelector('#sendBtn');
let voiceOn=true;
function addMessage(role,text){const el=document.createElement('div');el.className='message '+role;const who=document.createElement('span');who.className='who';who.textContent=role==='bot'?'HOLO MACHI':'YOU';const p=document.createElement('p');p.textContent=text;el.append(who,p);messages.append(el);messages.scrollTop=messages.scrollHeight;}
function speak(text){if(!voiceOn||!('speechSynthesis'in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.rate=1;u.pitch=1.04;u.onstart=()=>{speaking=true;document.querySelector('#voiceState').textContent='SPEAKING';};u.onend=()=>{speaking=false;document.querySelector('#voiceState').textContent='READY';};speechSynthesis.speak(u);}
async function ask(q){addMessage('user',q);document.querySelector('#coreState').textContent='THINKING';send.disabled=true;const wait=document.createElement('div');wait.className='message bot waiting';wait.textContent='Thinking through the holographic core...';messages.append(wait);try{const res=await fetch('/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:q})});const data=await res.json();if(!res.ok)throw new Error(data.error||'AI request failed');wait.remove();addMessage('bot',data.reply);speak(data.reply);}catch(e){wait.remove();addMessage('bot','Connection issue: '+e.message+'. Check the server and your GROQ_API_KEY configuration.');}finally{document.querySelector('#coreState').textContent='STANDBY';send.disabled=false;}}
form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;input.value='';ask(q);});
document.querySelectorAll('[data-prompt]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.prompt;form.requestSubmit();}));
document.querySelector('#soundToggle').addEventListener('click',()=>{voiceOn=!voiceOn;if(!voiceOn)speechSynthesis.cancel();document.querySelector('#soundToggle').textContent=voiceOn?'◖))':'◖×';});
