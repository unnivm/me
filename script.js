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


// Video catalogue is maintained separately in videos.json for easy bulk updates.
const videoGrid = document.querySelector('#videoGrid');
const videoSearch = document.querySelector('#videoSearch');
const videoCategory = document.querySelector('#videoCategory');
const videoPagination = document.querySelector('#videoPagination');
const videosPerPage = 12;
// Keep a built-in first video so the gallery still works if videos.json cannot be fetched.
let allVideos = [
  { videoId: 'xPy4S8XfDJQ', title: 'Technical video 1', topic: 'Technical', description: 'Watch this video on YouTube.' },
  { videoId: 'KqaOkv4os4w', title: 'Technical video 2', topic: 'Technical', description: 'Watch this video on YouTube.' }
];
let currentVideoPage = 1;

function renderVideos() {
  const term = (videoSearch?.value || '').trim().toLowerCase();
  const category = videoCategory?.value || 'all';
  const filtered = allVideos.filter(video => {
    const text = `${video.title || ''} ${video.topic || ''} ${video.description || ''}`.toLowerCase();
    return text.includes(term) && (category === 'all' || (video.topic || 'Other') === category);
  });
  const pageCount = Math.max(1, Math.ceil(filtered.length / videosPerPage));
  currentVideoPage = Math.min(currentVideoPage, pageCount);
  const visible = filtered.slice((currentVideoPage - 1) * videosPerPage, currentVideoPage * videosPerPage);

  videoGrid.innerHTML = visible.length ? visible.map(video => {
    const id = encodeURIComponent(video.videoId);
    const title = video.title || 'Technical video';
    const url = `https://www.youtube.com/watch?v=${id}`;
    return `<article class="video-card">
      <a class="video-frame" href="${url}" target="_blank" rel="noreferrer" aria-label="Watch ${title.replace(/"/g, '&quot;')} on YouTube">
        <img src="https://img.youtube.com/vi/${id}/hqdefault.jpg" alt="Thumbnail for ${title.replace(/"/g, '&quot;')}" loading="lazy">
        <span class="video-play"><i data-lucide="play"></i></span>
      </a>
      <div class="video-copy"><span class="video-topic">${video.topic || 'TECHNICAL VIDEO'}</span><h3>${title}</h3><p>${video.description || ''}</p><a class="video-watch" href="${url}" target="_blank" rel="noreferrer">Watch on YouTube <i data-lucide="arrow-up-right"></i></a></div>
    </article>`;
  }).join('') : `<div class="video-empty"><div class="video-empty-icon"><i data-lucide="youtube"></i></div><div><h3>${allVideos.length ? 'No matching videos' : 'Your videos will appear here'}</h3><p>${allVideos.length ? 'Try another search or topic.' : 'Add your YouTube videos to videos.json in the repository root.'}</p></div></div>`;

  videoPagination.innerHTML = pageCount > 1 ? `<button class="video-page-button" data-page="${currentVideoPage - 1}" ${currentVideoPage === 1 ? 'disabled' : ''}>Previous</button><span>Page ${currentVideoPage} of ${pageCount} · ${filtered.length} videos</span><button class="video-page-button" data-page="${currentVideoPage + 1}" ${currentVideoPage === pageCount ? 'disabled' : ''}>Next</button>` : `<span>${filtered.length} video${filtered.length === 1 ? '' : 's'}</span>`;
  window.lucide?.createIcons();
}

async function loadVideos() {
  try {
    const response = await fetch('./videos.json');
    if (!response.ok) throw new Error(`Could not load videos.json (${response.status})`);
    const data = await response.json();
    allVideos = Array.isArray(data) ? data.filter(v => v.videoId) : [];
    const categories = [...new Set(allVideos.map(v => v.topic || 'Other'))].sort();
    videoCategory.innerHTML = '<option value="all">All topics</option>' + categories.map(c => `<option value="${c.replace(/"/g, '&quot;')}">${c}</option>`).join('');
  } catch (error) {
    // videos.json is optional; retain the built-in video entry as a fallback.
    console.warn('Using built-in video list because videos.json could not be loaded.', error);
  }
  renderVideos();
}
videoSearch?.addEventListener('input', () => { currentVideoPage = 1; renderVideos(); });
videoCategory?.addEventListener('change', () => { currentVideoPage = 1; renderVideos(); });
videoPagination?.addEventListener('click', event => {
  const button = event.target.closest('[data-page]');
  if (!button || button.disabled) return;
  currentVideoPage = Number(button.dataset.page);
  renderVideos();
  document.querySelector('#videos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
});
loadVideos();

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
async function createNetworkScene() {
  const container = document.querySelector('#networkScene');
  if (!container) return;
  let THREE;
  try {
    // Load Three.js independently so a CDN/WebGL problem cannot stop the video gallery.
    THREE = await import('https://cdn.jsdelivr.net/npm/three@0.178.0/build/three.module.js');
  } catch (error) {
    console.warn('Three.js could not be loaded; continuing without the 3D scene.', error);
    return;
  }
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
