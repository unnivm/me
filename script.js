import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.178.0/build/three.module.js';

const projects = [
  { number:'01', tag:'PERFORMANCE ENGINEERING', title:'Spring Boot Performance Lab', description:'A reproducible environment for finding the limits of a Java backend: connection pool pressure, slow queries, thread contention and JVM memory behaviour.', stack:['Java','Spring Boot','PostgreSQL','JFR','k6'], status:'IN PROGRESS', icon:'activity', outcomes:['Baseline throughput and tail latency','Profile CPU, allocation and lock contention','Publish measured before / after results'] },
  { number:'02', tag:'EVENT-DRIVEN ARCHITECTURE', title:'Distributed Order Processing', description:'A reference architecture exploring asynchronous workflows, idempotency, eventual consistency and recovery from partial failures.', stack:['Kafka','Spring Boot','Redis','PostgreSQL'], status:'PLANNED', icon:'workflow', outcomes:['Document saga and transaction boundaries','Exercise retries, duplicates and dead letters','Measure consumer lag and recovery behaviour'] },
  { number:'03', tag:'OBSERVABILITY', title:'TraceLM · LLM Telemetry', description:'An application-level Java instrumentation project for observing LLM interactions, latency, prompts, responses and token usage.', stack:['ByteBuddy','Java','LangChain4j','Quarkus'], status:'EXISTING PROJECT', icon:'network', outcomes:['Non-intrusive Java instrumentation','Trace and latency visibility','Foundation for a scalable telemetry pipeline'], link:'https://github.com/unnivm/tracelm-java-agent' }
];
const services = [
  {icon:'activity',title:'Backend performance audit',text:'Find the real cause of slow APIs, rising latency, JVM pressure and database saturation.',deliver:'Profiling · load testing · prioritized fixes'},
  {icon:'boxes',title:'Architecture assessment',text:'Review service boundaries, data flows, failure modes and scalability risks before they become expensive.',deliver:'Architecture review · risk register · roadmap'},
  {icon:'network',title:'Distributed systems design',text:'Design practical event-driven systems with clear consistency, resilience and operational trade-offs.',deliver:'Target architecture · ADRs · implementation plan'}
];
const principles = [
  ['Measure before optimizing','Start with evidence: workload, latency distribution, saturation and traces.'],
  ['Design for partial failure','Timeouts, retries, idempotency and backpressure are architectural concerns.'],
  ['Make trade-offs explicit','Consistency, availability, cost and complexity must be discussed—not hidden.']
];

const projectList = document.querySelector('#projectList');
projectList.innerHTML = projects.map(p => `
  <article class="project-card">
    <div class="project-top"><span class="project-number">/${p.number}</span><span class="project-tag">${p.tag}</span><span class="project-status">${p.status}</span></div>
    <div class="project-main"><div class="project-icon"><i data-lucide="${p.icon}"></i></div><div class="project-content"><h3>${p.title}</h3><p>${p.description}</p><div class="chips">${p.stack.map(s=>`<span>${s}</span>`).join('')}</div></div><button class="expand-button" aria-label="Toggle details for ${p.title}" aria-expanded="false"><i data-lucide="arrow-up-right"></i></button></div>
    <div class="project-details" hidden><strong>WHAT THIS WORK DEMONSTRATES</strong><ul>${p.outcomes.map(o=>`<li><i data-lucide="check"></i>${o}</li>`).join('')}</ul>${p.link?`<a href="${p.link}" target="_blank" rel="noreferrer">View repository <i data-lucide="arrow-up-right"></i></a>`:''}</div>
  </article>`).join('');

document.querySelector('#serviceGrid').innerHTML = services.map((s,i)=>`<article class="service-card"><div class="service-number">0${i+1}</div><i class="service-icon" data-lucide="${s.icon}"></i><h3>${s.title}</h3><p>${s.text}</p><div class="service-deliver"><span>DELIVERABLES</span>${s.deliver}</div></article>`).join('');
document.querySelector('#principles').innerHTML = principles.map(([title,desc],i)=>`<div class="principle"><span class="principle-index">0${i+1}</span><div><h3>${title}</h3><p>${desc}</p></div><i data-lucide="chevron-right"></i></div>`).join('');

// Expand/collapse project details without a framework.
projectList.addEventListener('click', event => {
  const button = event.target.closest('.expand-button');
  if (!button) return;
  const details = button.closest('.project-card').querySelector('.project-details');
  details.hidden = !details.hidden;
  button.setAttribute('aria-expanded', String(!details.hidden));
  button.innerHTML = `<i data-lucide="${details.hidden ? 'arrow-up-right' : 'arrow-down-right'}"></i>`;
  window.lucide?.createIcons();
});

// Mobile navigation.
const menuToggle = document.querySelector('#menuToggle');
const mainNav = document.querySelector('#mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('nav-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
  window.lucide?.createIcons();
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('nav-open'); menuToggle.setAttribute('aria-expanded','false');
  menuToggle.innerHTML = '<i data-lucide="menu"></i>'; window.lucide?.createIcons();
}));
window.lucide?.createIcons();

// Three.js animated network sphere. If WebGL is unavailable, the rest of the portfolio still works.
function createNetworkScene() {
  const container = document.querySelector('#networkScene');
  if (!container) return;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ alpha:true, antialias:true, powerPreference:'low-power' }); }
  catch (error) { console.warn('WebGL is unavailable; showing the static portfolio background.', error); return; }
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0,0,9);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
  renderer.setClearColor(0x000000,0);
  container.appendChild(renderer.domElement);
  const root = new THREE.Group(); scene.add(root);
  const count = 82, points = [], positions = new Float32Array(count*3);
  for (let i=0;i<count;i++) {
    const phi=Math.acos(-1+(2*i)/count), theta=Math.sqrt(count*Math.PI)*phi;
    const p=new THREE.Vector3(2.55*Math.cos(theta)*Math.sin(phi),2.55*Math.sin(theta)*Math.sin(phi),2.55*Math.cos(phi));
    points.push(p); positions.set([p.x,p.y,p.z],i*3);
  }
  const nodeGeo=new THREE.BufferGeometry(); nodeGeo.setAttribute('position',new THREE.BufferAttribute(positions,3));
  root.add(new THREE.Points(nodeGeo,new THREE.PointsMaterial({color:0x83f3d0,size:0.055,transparent:true,opacity:0.95,sizeAttenuation:true})));
  const linePositions=[];
  for(let i=0;i<points.length;i++) for(let j=i+1;j<points.length;j++) if(points[i].distanceTo(points[j])<0.92) linePositions.push(...points[i].toArray(),...points[j].toArray());
  const lineGeo=new THREE.BufferGeometry(); lineGeo.setAttribute('position',new THREE.Float32BufferAttribute(linePositions,3));
  root.add(new THREE.LineSegments(lineGeo,new THREE.LineBasicMaterial({color:0x5b8caa,transparent:true,opacity:0.22})));
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.13,2),new THREE.MeshBasicMaterial({color:0x142a37,wireframe:true,transparent:true,opacity:0.48})); root.add(core);
  const ring1=new THREE.Mesh(new THREE.TorusGeometry(3.05,0.008,8,180),new THREE.MeshBasicMaterial({color:0x8d79ff,transparent:true,opacity:0.42,side:THREE.DoubleSide})); ring1.rotation.x=1.05; ring1.rotation.y=0.35; root.add(ring1);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(3.28,0.006,8,180),new THREE.MeshBasicMaterial({color:0x79e7d0,transparent:true,opacity:0.28})); ring2.rotation.x=0.35; ring2.rotation.y=1.1; root.add(ring2);
  const resize=()=>{const w=Math.max(container.clientWidth,1),h=Math.max(container.clientHeight,1);camera.aspect=w/h;camera.position.z=w<600?10.6:9;camera.updateProjectionMatrix();renderer.setSize(w,h);};
  resize(); const observer=new ResizeObserver(resize); observer.observe(container);
  const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches; let frame=0;
  const animate=()=>{frame=requestAnimationFrame(animate);if(!reduceMotion){root.rotation.y+=0.0017;root.rotation.x=Math.sin(performance.now()*0.00022)*0.08;ring1.rotation.z+=0.0008;ring2.rotation.z-=0.00055;core.rotation.x+=0.0012;core.rotation.y+=0.0016;}renderer.render(scene,camera);}; animate();
  window.addEventListener('pagehide',()=>{cancelAnimationFrame(frame);observer.disconnect();scene.traverse(o=>{o.geometry?.dispose();if(Array.isArray(o.material))o.material.forEach(m=>m.dispose());else o.material?.dispose();});renderer.dispose();},{once:true});
}
createNetworkScene();
