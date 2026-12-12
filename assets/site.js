'use strict';
const experiments = [
  {id:'ball',name:'The bouncing ball',category:'classical',label:'CLASSICAL MECHANICS',description:'Gravity, a floor, and the art of bouncing back.',path:'Bouncing Ball/bouncing_ball.html',visual:'bounce',color:'#c6f48b'},
  {id:'lorentz',name:'Dancing in a magnetic field',category:'classical',label:'ELECTROMAGNETISM',description:'A charged particle meets electric and magnetic fields.',path:'Lorentz Force/lorentz_force.html',visual:'orbit',color:'#c5adf1'},
  {id:'tokamak',name:'Inside a tokamak',category:'classical',label:'CHARGED PARTICLE DYNAMICS',description:'Follow an orbit through a simplified toroidal vessel.',path:'Lorentz Force/tokamak.html',visual:'torus',color:'#c6f48b'},
  {id:'vicsek',name:'When particles flock',category:'collective',label:'COLLECTIVE MOTION',description:'Simple alignment rules. Surprisingly collective behaviour.',path:'Vicsek model/vicsek.html',visual:'flock',color:'#b4d8f0'},
  {id:'vicsek3d',name:'Flocking beyond the plane',category:'collective',label:'COLLECTIVE MOTION · 3D',description:'Give the flock another dimension to explore.',path:'Vicsek model/vicsek_3d.html',visual:'flock',color:'#d1b5ed'},
  {id:'sphere',name:'A flock inside a sphere',category:'collective',label:'CONFINED COLLECTIVE MOTION',description:'Alignment, boundaries, and reflections in a sphere.',path:'Vicsek model/vicsek_sphere.html',visual:'sphere',color:'#afdcc3'},
  {id:'mips',name:'Order from active chaos?',category:'collective',label:'REPULSIVE ACTIVE PARTICLES',description:'Explore how propulsion, repulsion, and noise compete.',path:'MIPS/mips.html',visual:'cluster',color:'#e8bd83'},
  {id:'brownian',name:'The persistent random walk',category:'stochastic',label:'ACTIVE BROWNIAN MOTION',description:'A particle with a heading, and noise with other plans.',path:'Active Brownian Motion/active_brownian.html',visual:'walk',color:'#c2d8a5'},
  {id:'transport',name:'Journeys inside a cell',category:'stochastic',label:'INTRACELLULAR TRANSPORT',description:'Compare diffusion, directed drift, and noisy transport.',path:'Active Brownian Motion/intracellular_transport.html',visual:'walk',color:'#a8dce4'},
  {id:'spring',name:'A spring caught in the flow',category:'stochastic',label:'STOCHASTIC DYNAMICS',description:'Spring relaxation, shear, and one noisy direction.',path:'Bead Spring in Shear Flow/bead_spring.html',visual:'spring',color:'#d3b1de'},
  {id:'mrna',name:'The noise of being alive',category:'stochastic',label:'GENE EXPRESSION',description:'Watch transcription, degradation, and promoter switching.',path:'m-RNA/mrna_production.html',visual:'gene',color:'#edb294'},
  {id:'microtubules',name:'Growing. Shrinking. Living.',category:'stochastic',label:'MICROTUBULE DYNAMICS',description:'A filament built one stochastic event at a time.',path:'Microtubule/microtubules.html',visual:'filament',color:'#b6d89d'}
];
function drawing(type,color){
  let marks='';
  const random=n=>{const x=Math.sin(n*127.1+43.7)*43758.5453;return x-Math.floor(x)};
  if(type==='bounce'){
    marks='<path d="M25 136 H335" stroke="#65775b"/><path d="M35 37 Q79 220 125 76 Q164 202 205 102 Q235 177 265 124 Q284 150 305 134" stroke-dasharray="3 5"/>';
    [35,125,205,265,305].forEach((x,i)=>marks+=`<circle cx="${x}" cy="${[37,76,102,124,134][i]}" r="${9-i}" fill="${color}" stroke="none" opacity="${.35+i*.14}"/>`);
  }else if(type==='orbit'){
    let points=[];for(let i=0;i<260;i++){let t=i/260*7*Math.PI;points.push(`${25+i*1.15},${85+Math.sin(t)*40}`)}marks=`<polyline points="${points.join(' ')}"/>`;
    marks+='<path d="M30 135 L330 35 M30 35 L330 135" opacity=".15"/>';
  }else if(type==='torus'||type==='sphere'){
    for(let i=0;i<12;i++) marks+=`<ellipse cx="180" cy="85" rx="${type==='sphere'?70:125}" ry="${12+i*4}" transform="rotate(${type==='sphere'?i*15:-18} 180 85)" opacity=".4"/>`;
  }else if(type==='flock'){
    for(let i=0;i<40;i++){let x=25+random(i)*310,y=20+random(i+80)*130;marks+=`<path d="M-6 -4 L6 0 L-6 4 L-2 0 Z" transform="translate(${x} ${y}) rotate(${random(i+50)*65-30})" fill="${color}" opacity="${.35+random(i+10)*.65}" stroke="none"/>`}
  }else if(type==='cluster'){
    for(let i=0;i<95;i++){let a=random(i)*Math.PI*2,r=Math.sqrt(random(i+50))*52;marks+=`<circle cx="${180+Math.cos(a)*r*1.7}" cy="${85+Math.sin(a)*r}" r="3" fill="${color}" opacity="${.3+random(i+100)*.65}" stroke="none"/>`}
  }else if(type==='walk'){
    for(let j=0;j<5;j++){let x=150,y=85,pts=[`${x},${y}`];for(let i=0;i<65;i++){x+=(random(i+j*75)-.48)*22;y+=(random(i+j*75+500)-.5)*20;pts.push(`${x},${y}`)}marks+=`<polyline points="${pts.join(' ')}" opacity="${.25+j*.15}"/>`}
  }else if(type==='spring'){
    let pts=[];for(let i=0;i<200;i++){let t=i/200*Math.PI*20;pts.push(`${40+i*1.35},${85+Math.sin(t)*20}`)}marks=`<polyline points="${pts.join(' ')}"/><circle cx="318" cy="85" r="10" fill="${color}"/><path d="M20 30 H330 M20 140 H330" opacity=".2" stroke-dasharray="8 7"/>`;
  }else if(type==='gene'){
    for(let j=0;j<2;j++){let pts=[];for(let i=0;i<300;i++)pts.push(`${30+i},${85+Math.sin(i/25+j*Math.PI)*35}`);marks+=`<polyline points="${pts.join(' ')}"/>`}
    for(let i=0;i<20;i++){let x=30+i*15,d=Math.sin(i*15/25)*35;marks+=`<path d="M${x} ${85-d}V${85+d}" opacity=".35"/>`}
  }else{
    for(let row=0;row<4;row++)for(let i=0;i<18-row*2;i++)marks+=`<rect x="${35+i*16}" y="${48+row*20}" width="13" height="16" rx="4" fill="${i>12-row*2?'#dcc082':color}" opacity="${.4+row*.15}" stroke="none"/>`;
  }
  return `<svg viewBox="0 0 360 170" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width="1.4">${marks}</g></svg>`;
}
const experimentNotes = {
  "ball": [
    "A ball falls under gravity and rebounds from a frictionless floor. The restitution coefficient sets how much vertical speed remains after an impact.",
    "Set restitution to zero, then add horizontal velocity. The ball settles vertically while continuing to slide.",
    "Impacts are handled at discrete time steps. Even restitution of one does not guarantee exact numerical energy conservation.",
    "Bouncing Ball/Newton_laws.ipynb"
  ],
  "lorentz": [
    "A charged particle responds to electric and magnetic fields through the Lorentz force. Magnetic forces turn the velocity; electric forces can change its speed.",
    "Turn off the electric field, then reverse the sign of charge-to-mass ratio. Watch the direction of rotation reverse.",
    "Nonrelativistic motion in uniform, prescribed fields and normalized units. The Boris velocity rotation preserves speed in a magnetic-only field to roundoff.",
    "Lorentz Force/Lorentz_force.ipynb"
  ],
  "tokamak": [
    "A single particle moves through a prescribed toroidal magnetic field. Electric forcing, gyromotion, and drifts can all shape the orbit.",
    "Change the magnetic twist, rotate the view, and compare the orbit with the R–Z cross-section.",
    "A simplified test-particle model, not a self-consistent plasma or an engineering equilibrium. Magnetic field lines on toroidal surfaces do not guarantee particle confinement. Wall crossing is resolved at sampled time steps.",
    "Lorentz Force/tokamak.ipynb"
  ],
  "vicsek": [
    "Particles move at fixed propulsion speed and align their headings with nearby neighbours, with angular noise added at each step.",
    "Compare a low-noise run with a high-noise run. Follow the alignment chart as the flock evolves.",
    "Periodic boundaries and synchronous updates. Noise is an angular-rate width multiplied by the time step. Finite runs show order/disorder diagnostics, not an exact transition boundary.",
    "Vicsek model/Viscek.ipynb"
  ],
  "vicsek3d": [
    "The flock can now explore three dimensions. Neighbour alignment still competes with directional noise.",
    "Rotate the view and compare the group at different noise widths. Look for coherent motion from more than one angle.",
    "Fixed-speed Vicsek dynamics in a periodic box. Browser and NumPy random-number generators differ, so identical seeds do not imply identical trajectories.",
    "Vicsek model/Viscek.ipynb"
  ],
  "sphere": [
    "A flock moves inside a sphere. Near-wall damping and reflection interact with neighbour alignment.",
    "Compare weak and strong wall-layer damping. Watch particles arriving at, and leaving, the boundary.",
    "Contact reflects outward radial velocity while preserving tangential velocity. Wall-layer damping can reduce speed. Contact is sampled at time steps, and there is no pair repulsion.",
    "Vicsek model/Visceksphere.ipynb"
  ],
  "mips": [
    "Self-propelled particles repel through a Yukawa interaction while their headings diffuse. Crowding and persistence compete in the resulting motion.",
    "Compare low and high rotational diffusion. Use the synchronized velocity-field view to inspect collective patterns.",
    "Overdamped active particles with periodic nearest-image repulsion. The potential has no fixed disk diameter; a short run or visible cluster alone is not proof of a phase boundary or MIPS.",
    "MIPS/Mips.ipynb"
  ],
  "brownian": [
    "A particle propels itself along a heading that changes through angular diffusion. Persistence creates a crossover between directed-looking and diffusive motion.",
    "Increase rotational diffusion while holding propulsion speed fixed. Compare how quickly the paths lose their initial direction.",
    "The model omits translational Brownian noise. Position uses the old heading before the angular-diffusion update. The browser uses a smaller ensemble than the notebook.",
    "Active Brownian Motion/Active_brownian.ipynb"
  ],
  "transport": [
    "Three simplified transport mechanisms are compared: Brownian diffusion, constant directed drift, and a correlated environmental velocity.",
    "Compare mean displacement with random spread. A large mean-square displacement need not mean a large centred variance.",
    "An illustrative comparison, not a detailed model of a cell. The fluctuating environmental velocity follows a stationary-initialized Ornstein–Uhlenbeck process.",
    "Active Brownian Motion/Active_brownian.ipynb"
  ],
  "spring": [
    "A bead relaxes in a spring potential while shear couples its vertical displacement into horizontal motion. Random forcing acts only along y.",
    "Change shear strength and watch the joint distribution tilt. Compare the noisy y motion with the shear-driven x response.",
    "A linear Langevin model with noise only in y. The finite browser ensemble is sampled independently from the notebook ensemble.",
    "Bead Spring in Shear Flow/Bead_spring_in_Shear_flow.ipynb"
  ],
  "mrna": [
    "Transcription creates mRNA, degradation removes it, and a switching promoter can turn production on or off. The player compares constitutive and regulated expression.",
    "Vary promoter switching and compare fluctuations at matched stationary mean production.",
    "A Gillespie birth–death model with total degradation rate proportional to molecule count. It is a simplified gene-expression model with illustrative rates.",
    "m-RNA/m_RNA.ipynb"
  ],
  "microtubules": [
    "A filament grows and shrinks at its tip while GTP-bound subunits can hydrolyse throughout its length. The full T/D sequence evolves through stochastic events.",
    "Change concentration or hydrolysis rate, then compare the length trace with the T/D kymograph.",
    "A one-dimensional Gillespie model with tip-dependent event rates and independent random hydrolysis. At zero length, only addition is possible. It does not reproduce a full microtubule phase-transition analysis.",
    "Microtubule/Microtubule.ipynb"
  ]
};

if (document.querySelector('#experiments')) {
let category='all';
const grid=document.querySelector('#experiments');
function render(){
  const term=document.querySelector('#search').value.trim().toLowerCase();
  const visible=experiments.filter(e=>(category==='all'||e.category===category)&&`${e.name} ${e.label} ${e.description}`.toLowerCase().includes(term));
  grid.innerHTML=visible.map(e=>`<button class="experiment" data-sim="${e.id}" aria-label="Launch ${e.name}"><div class="experiment-visual">${drawing(e.visual,e.color)}</div><div class="experiment-copy"><div class="experiment-meta"><span>${e.label}</span><span>LIVE</span></div><h3>${e.name}</h3><p>${e.description}</p><span class="experiment-open">Launch experiment</span></div></button>`).join('');
  document.querySelector('#empty').hidden=visible.length>0;
  document.querySelector('#results').textContent=`${visible.length} experiment${visible.length===1?'':'s'} to get lost in.`;
}
document.querySelector('#search').addEventListener('input',render);
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
  category=button.dataset.filter;
  document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});render();
}));
render();
const dialog=document.querySelector('#simulation-dialog'),frame=document.querySelector('#simulation-frame');
let lastTrigger;
let currentExperiment = null;
const loading = document.querySelector('#simulation-loading');
function openExperiment(experiment, trigger, updateAddress = true) {
  if (!experiment) return;
  lastTrigger = trigger || document.querySelector(`[data-sim="${experiment.id}"]`);
  currentExperiment = experiment;
  const path = 'Physics%20I%20can%20see/' + experiment.path.split('/').map(encodeURIComponent).join('/');
  const notes = experimentNotes[experiment.id];
  document.querySelector('#simulation-title').textContent = experiment.name;
  document.querySelector('#experiment-explanation').textContent = notes[0];
  document.querySelector('#experiment-prompt').textContent = notes[1];
  document.querySelector('#experiment-limits').textContent = notes[2];
  document.querySelector('#experiment-source').href = 'https://github.com/AnkanMan/Physics-I-can-see/blob/main/' + notes[3].split('/').map(encodeURIComponent).join('/');
  document.querySelector('#copy-status').textContent = '';
  document.querySelector('#copy-experiment-link').textContent = 'Copy experiment link';
  document.querySelector('#standalone').href = path;
  frame.title = experiment.name + ' — interactive simulation';
  document.querySelectorAll('.experiment-context details').forEach(d => { d.open = false; });
  loading.hidden = false;
  if (!dialog.open) dialog.showModal();
  document.body.classList.add('modal-open');
  frame.src = path;
  if (updateAddress) history.pushState(null, '', '#experiment=' + experiment.id);
}
frame.addEventListener('load', () => { if (frame.hasAttribute('src')) loading.hidden = true; });
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-sim]');
  if (trigger) openExperiment(experiments.find(e => e.id === trigger.dataset.sim), trigger);
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
});
dialog.addEventListener('close', () => {
  frame.removeAttribute('src');
  document.body.classList.remove('modal-open');
  currentExperiment = null;
  if (location.hash.startsWith('#experiment=')) history.replaceState(null, '', location.pathname + location.search);
  if (lastTrigger?.isConnected) lastTrigger.focus();
});
document.querySelector('#copy-experiment-link').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  if (location.protocol === 'file:') {
    status.textContent = 'This becomes a shareable web link after hosting. The current link opens on this computer.';
  }
  try {
    await navigator.clipboard.writeText(location.href);
    document.querySelector('#copy-experiment-link').textContent = 'Link copied';
    if (location.protocol !== 'file:') status.textContent = 'Ready to share.';
  } catch {
    status.textContent = 'Copy the link from your browser’s address bar.';
  }
});
function syncExperimentWithAddress() {
  const id = location.hash.startsWith('#experiment=') ? location.hash.slice(12) : null;
  const experiment = experiments.find(e => e.id === id);
  if (experiment && currentExperiment?.id !== id) openExperiment(experiment, null, false);
  else if (!experiment && dialog.open) dialog.close();
}
window.addEventListener('popstate', syncExperimentWithAddress);
window.addEventListener('hashchange', syncExperimentWithAddress);
syncExperimentWithAddress();
// A static torus illustration for the featured experiment. The real solver opens on demand.
const torus=document.querySelector('#torus-lines');
for(let i=0;i<24;i++){
  const a=i/24*Math.PI*2,points=[];
  for(let j=0;j<=80;j++){
    const b=j/80*Math.PI*2,r=145+50*Math.cos(b),x=r*Math.cos(a),y=r*Math.sin(a),z=50*Math.sin(b);
    points.push(`${300+x*.96-y*.25},${165+y*.42+z*.9+x*.1}`);
  }
  torus.insertAdjacentHTML('beforeend',`<polyline points="${points.join(' ')}"/>`);
}
}

if (document.querySelector('#universe')) {
// Decorative geometry; this canvas is not presented as a numerical physics solver.
const canvas=document.querySelector('#universe'),ctx=canvas.getContext('2d');
const motion=document.querySelector('#motion'),reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let paused=reduced.matches,phase=0,raf=null,lastTime=0,width=0,height=0;
function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(window.devicePixelRatio||1,2);canvas.width=width*dpr;canvas.height=height*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);draw()}
function draw(){
  ctx.clearRect(0,0,width,height);const cx=width*.53,cy=height*.48,scale=Math.min(width,height)*.36;
  const light=document.body.classList.contains('light');
  const glow=ctx.createRadialGradient(cx,cy,5,cx,cy,scale*1.5);glow.addColorStop(0,light?'#4260ff0a':'#a4e7800c');glow.addColorStop(1,light?'#4260ff00':'#a4e78000');ctx.fillStyle=glow;ctx.fillRect(0,0,width,height);
  ctx.strokeStyle=light?'#5369cd20':'#829a6b22';ctx.lineWidth=.7;
  ctx.beginPath();ctx.moveTo(cx-scale*1.4,cy+scale*.8);ctx.lineTo(cx+scale*1.3,cy-scale*.6);ctx.moveTo(cx-scale*1.3,cy-scale*.6);ctx.lineTo(cx+scale*1.35,cy+scale*.8);ctx.stroke();
  const dots=[];
  for(let ring=0;ring<42;ring++)for(let j=0;j<65;j++){
    const a=j/65*Math.PI*2+phase*.14,b=ring/42*Math.PI*2+phase*.22;
    const r=1+.36*Math.cos(b);let x=r*Math.cos(a),y=r*Math.sin(a),z=.36*Math.sin(b);
    const rot=phase*.09+.45,xx=x*Math.cos(rot)-y*Math.sin(rot),yy=x*Math.sin(rot)+y*Math.cos(rot);
    const zz=yy*.5+z*.86,screenY=yy*.64-z*.72;dots.push({x:cx+xx*scale,y:cy+screenY*scale,z:zz,ring,j});
  }
  dots.sort((a,b)=>a.z-b.z);
  for(const p of dots){const alpha=.16+(p.z+1.1)/2.4*.72;ctx.fillStyle=`rgba(${light?(p.ring%9===0?'237,104,83':'51,79,211'):(p.ring%9===0?'211,179,235':'183,230,137')},${Math.min(.95,alpha)})`;ctx.beginPath();ctx.arc(p.x,p.y,p.ring%9===0?1.25:.85,0,Math.PI*2);ctx.fill()}
  ctx.font='10px monospace';ctx.fillStyle=light?'#5d6b9c':'#76886a';ctx.fillText('x',cx+scale*1.28,cy-scale*.6);ctx.fillText('y',cx+scale*1.35,cy+scale*.8);
}
function animate(time){raf=null;if(paused||document.hidden)return;phase+=Math.min((time-lastTime)||16,40)*.0005;lastTime=time;draw();raf=requestAnimationFrame(animate)}
function updateMotion(){motion.textContent=paused?'Resume motion':'Pause motion';motion.setAttribute('aria-pressed',String(paused));if(raf!==null)cancelAnimationFrame(raf);raf=null;if(!paused&&!document.hidden){lastTime=0;raf=requestAnimationFrame(animate)}}
motion.addEventListener('click',()=>{paused=!paused;updateMotion()});
reduced.addEventListener('change',()=>{paused=reduced.matches;updateMotion()});
document.addEventListener('visibilitychange',updateMotion);
new ResizeObserver(resize).observe(canvas);updateMotion();

}
