import{$h as e,$m as t,Am as n,Bm as r,Cf as i,Dt as a,F as o,Gh as s,Hh as c,Hm as l,Ih as u,Im as d,Lh as f,Lm as p,Oh as m,Om as h,Pt as g,Qh as _,Qp as v,R as ee,Rh as te,Rt as ne,T as re,Wh as ie,Yh as ae,_n as oe,_t as y,ah as b,bt as se,ch as ce,gt as x,hh as le,ht as S,ih as ue,jm as de,km as C,l as et,ld as tt,lh as nt,m as rt,mh as w,mm as it,mt as at,nh as ot,ph as T,pp as st,qm as ct,rh as E,rm as D,vt as O,x as lt,xt as ut}from"./ship-4DWgGaCo.js";import{Ar as dt,Di as en,Dr as tn,Fr as k,Mr as A,Or as nn,Pr as rn,St as an,bt as on,jr as j,jt as sn,kr as cn,qi as ln,r as un,s as M,vn as N,wn as dn,xn as er,yt as tr}from"./rig-BlcomSmW.js";var nr=15,rr=.38,ir=new _,ar=new _,or=new _,sr=new m,cr=class{high=0;rises=0;over=0;turns=0;about=0;count=0;on=!1;begins(e){this.on=!0;let t=Math.min(1,e/.8);this.rises=3.4-1.6*t,this.high=.001,this.count++,this.about=this.count*2.4,this.over=(this.count%2?1:-1)*(e<.55?Math.PI*2:.7),this.turns=0}stops(){this.on=!1,this.high=this.over=this.turns=this.rises=0}put(e,t,n,r,i,a){if(!this.on)e.position.set(0,0,0),e.quaternion.identity();else{for(let e=Math.min(a,.1);e>0;e-=1/120){let t=Math.min(e,1/120),n=this.high>0;n&&(this.rises-=nr*t,this.high+=this.rises*t,this.high<=0&&(this.high=0,this.rises=this.rises<-.8?-this.rises*rr:0,this.rises&&(this.high=1e-4),this.turns*=.6)),this.turns+=(-(n?45:70)*this.over-(n?11:9)*this.turns)*t,this.over+=this.turns*t}!this.high&&Math.abs(this.over)<.004&&Math.abs(this.turns)<.02&&this.stops(),ir.copy(t).addScaledVector(n,i),or.crossVectors(n,r).normalize(),ar.copy(r).multiplyScalar(Math.cos(this.about)).addScaledVector(or,Math.sin(this.about)),e.quaternion.copy(sr.setFromAxisAngle(ar,this.over)),e.position.copy(ir).negate().applyQuaternion(sr).add(ir).addScaledVector(n,this.high)}}},lr=16,ur=4,dr=60,P=[[-.8,.03,0],[-.3,.09,.4],[0,.32,.7],[.07,.22,.8],[.14,.1,.9],[.36,.04,1]],ei=new _,ti=new _,ni=new _,F=new _,ri=new _,ii=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function ai(e,t){return new u({vertexShader:e,fragmentShader:t,uniforms:{uTime:y.uTime},transparent:!0,depthWrite:!1,side:2,blending:5,blendEquation:100,blendSrc:201,blendDst:205,blendSrcAlpha:200,blendDstAlpha:205})}var oi=`
attribute vec4 ball;
attribute vec3 trail;
varying vec2 vAt;
varying float vLength;
varying float vSize;
void main() {
  vec3 head = ( viewMatrix * vec4( ball.xyz, 1.0 ) ).xyz;
  vec3 end = ( viewMatrix * vec4( trail, 1.0 ) ).xyz;
  // A card that faces the camera and reaches from the ball to the end of its trail.
  vec2 along = end.xy - head.xy;
  float len = length( along );
  along = len > 0.001 ? along / len : vec2( 1.0, 0.0 );
  float reach = ball.w * 3.2;
  vAt = vec2( mix( -reach, max( reach, len + ball.w ), position.x ), position.y * reach );
  vLength = max( len, 0.001 );
  vSize = ball.w;
  vec3 at = head + vec3( along * vAt.x + vec2( -along.y, along.x ) * vAt.y, 0.0 );
  at.z = mix( head.z, end.z, clamp( vAt.x / vLength, 0.0, 1.0 ) );
  // A little towards the camera, so the ground does not cut the halo.
  at *= 1.0 - ball.w * 1.6 / max( 1.0, -at.z );
  gl_Position = projectionMatrix * vec4( at, 1.0 );
}`,si=`
uniform float uTime;
uniform vec3 uTint;
varying vec2 vAt;
varying float vLength;
varying float vSize;
void main() {
  // One that is still gathering has no trail yet and is round.
  float t = clamp( vAt.x / vLength, 0.0, 1.0 ) * smoothstep( 0.3, 1.0, vLength / vSize );
  float d = length( vec2( vAt.x - t * vLength, vAt.y ) ) / vSize;
  float angle = atan( vAt.y, vAt.x );
  float wobble = 0.08 * sin( angle * 5.0 + uTime * 23.0 ) + 0.05 * sin( angle * 3.0 - uTime * 31.0 );
  float ribbon = ( 1.0 - t ) * ( 0.8 + 0.2 * sin( vAt.x * 30.0 + uTime * 40.0 ) );
  float wide = mix( 1.0, 0.75 * ribbon, smoothstep( 0.0, 0.15, t ) );
  float body = 1.0 - smoothstep( 0.8, 1.05, d / max( 0.02, wide ) + wobble );
  float core = 1.0 - smoothstep( 0.2, 0.75, d / max( 0.02, wide ) - wobble );
  float halo = pow( max( 0.0, 1.0 - d / 3.0 ), 2.2 ) * ( 1.0 - t );
  vec3 color = mix( uTint, vec3( 1.0, 0.95, 1.0 ), core );
  float solid = body * ( 1.0 - 0.75 * t );
  gl_FragColor = vec4( color * solid + uTint * halo * 0.75 * ( 1.0 - solid ), max( solid, halo * 0.45 ) );
}`,ci=`
attribute vec3 place;
varying vec3 vPlace;
void main() {
  vPlace = place;
  gl_Position = projectionMatrix * viewMatrix * vec4( position, 1.0 );
}`,li=`
uniform float uTime;
varying vec3 vPlace;
void main() {
  float across = vPlace.y;
  // Tongues of light in the wall and clumps of dust dragged behind it.
  float ragged = 0.5 + 0.3 * sin( vPlace.x * 7.0 + uTime * 9.0 ) + 0.2 * sin( vPlace.x * 17.0 - uTime * 13.0 );
  float clump = 0.55 + 0.45 * sin( vPlace.x * 4.0 + across * 9.0 ) * sin( vPlace.x * 9.0 - across * 6.0 + uTime * 2.0 );
  float foot = smoothstep( 0.74, 0.88, across ) * ( 1.0 - smoothstep( 0.9, 0.97, across ) );
  float crest = smoothstep( 0.56, 0.7, across ) * ( 1.0 - smoothstep( 0.76, 0.86, across ) );
  float dust = smoothstep( 0.0, 0.42, across ) * ( 1.0 - smoothstep( 0.62, 0.72, across ) );
  float halo = 1.0 - smoothstep( 0.88, 1.0, across );
  vec3 color = vec3( 0.0 );
  float solid = 0.0;
  color += vec3( 1.0, 0.94, 0.86 ) * dust * clump * 0.5;
  solid += dust * clump * 0.5;
  float wall = crest * ( 0.55 + 0.4 * ragged );
  color = mix( color, vec3( 0.25, 0.98, 0.86 ), wall );
  solid = mix( solid, 1.0, wall );
  color = mix( color, vec3( 0.95, 1.0, 1.0 ), foot );
  solid = mix( solid, 1.0, foot );
  color += vec3( 0.1, 0.8, 0.75 ) * halo * smoothstep( 0.88, 0.92, across ) * 0.4;
  gl_FragColor = vec4( color, solid ) * vPlace.z;
}`,ui=class{group=new t;shots;rings;balls=new E(new Float32Array(64),4);trails=new E(new Float32Array(48),3);count=0;constructor(){let e=new ue;e.setAttribute(`position`,new C(new Float32Array([0,-1,0,1,-1,0,1,1,0,0,1,0]),3)),e.setIndex([0,1,2,0,2,3]),e.setAttribute(`ball`,this.balls.setUsage(ct)),e.setAttribute(`trail`,this.trails.setUsage(ct)),this.shots=new w(e,ai(oi,si)),this.shots.material.uniforms.uTint={value:new d};let t=new n,r=244*P.length;t.setAttribute(`position`,new C(new Float32Array(r*3),3).setUsage(ct)),t.setAttribute(`place`,new C(new Float32Array(r*3),3).setUsage(ct));let i=[];for(let e=0;e<ur;e++)for(let t=0;t<dr;t++)for(let n=0;n<P.length-1;n++){let r=(e*61+t)*P.length+n;i.push(r,r+1,r+P.length,r+P.length,r+1,r+P.length+1)}t.setIndex(i),this.rings=new w(t,ai(ci,li));for(let e of[this.rings,this.shots])e.frustumCulled=!1,e.visible=!1,e.renderOrder=4,this.group.add(e)}begin(e){this.shots.material.uniforms.uTint.value.copy(e),this.count=0}shot(e,t,n){this.count>=lr||(this.balls.setXYZW(this.count,e.x,e.y,e.z,t),this.trails.setXYZ(this.count++,n.x,n.y,n.z))}finish(e,t,n){let r=0;for(let i of e)i.live&&i.world===n&&(i.kind===`ring`?r<ur&&this.ring(r++,i,t[i.world]):(ri.copy(i.position).addScaledVector(i.heading,-Math.min(1.1,.1+i.age*5)),this.shot(i.position,i.size*(.95+.08*Math.sin(i.age*40))*Math.min(1,(1.85-i.age)*6),ri)));this.shots.visible=this.count>0,this.shots.geometry.instanceCount=this.count,this.balls.needsUpdate=this.trails.needsUpdate=this.count>0,this.rings.visible=r>0,this.rings.geometry.setDrawRange(0,r*dr*(P.length-1)*6),r&&(this.rings.geometry.getAttribute(`position`).needsUpdate=this.rings.geometry.getAttribute(`place`).needsUpdate=!0)}ring(e,t,n){let r=this.rings.geometry.getAttribute(`position`),i=this.rings.geometry.getAttribute(`place`);ei.set(t.up.y,t.up.z,t.up.x).cross(t.up).normalize(),ti.crossVectors(t.up,ei);let a=t.size/oe,o=Math.min(1,t.age*12)*(1-.85*ii(.8,1,a)),s=e*61*P.length;for(let e=0;e<=dr;e++){let c=e/dr*Math.PI*2;ni.copy(ei).multiplyScalar(Math.cos(c)).addScaledVector(ti,Math.sin(c));let l=this.surface(t,n,t.size-.6),u=this.surface(t,n,t.size+.25);for(let[e,d,f]of P){let p=Math.max(.02,t.size+e);this.aim(t,n,p);let m=l+(u-l)*Math.min(1,Math.max(0,(e+.6)/.85)),h=d>.1?1-.35*a+.12*Math.sin(c*11+t.age*14):1;F.multiplyScalar(m+.02+d*h).add(n.center),r.setXYZ(s,F.x,F.y,F.z),i.setXYZ(s++,c*Math.round(t.enemy%2?3:4),f,o)}}}aim(e,t,n){let r=n/t.radius;return F.copy(e.up).multiplyScalar(Math.cos(r)).addScaledVector(ni,Math.sin(r))}surface(e,t,n){return this.aim(e,t,Math.max(.02,n)),Math.max(t.ground(F),t.waterSurface(F))}},di=new T,ea=new T,ta=new _,I=new _,L=new _,R=new _,z=new _,B=new _,V=(e,t,n,r)=>e+(t-e)*(1-Math.exp(-n*r));function na(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);return t.font=`900 58px system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.lineWidth=8,t.strokeStyle=`#3a0d1a`,t.strokeText(`!`,32,35),t.fillStyle=`#ffd23f`,t.fillText(`!`,32,35),new de(e)}function ra(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`);return t.beginPath(),t.moveTo(32,55),t.bezierCurveTo(2,34,8,9,22,9),t.bezierCurveTo(28,9,32,14,32,19),t.bezierCurveTo(32,14,36,9,42,9),t.bezierCurveTo(56,9,62,34,32,55),t.closePath(),t.lineWidth=7,t.lineJoin=`round`,t.strokeStyle=`#ffffff`,t.stroke(),t.fillStyle=`#ff6f9c`,t.fill(),new de(e)}var ia=new d(`#ff9a1f`),aa=new d(`#ff1f4b`),oa=class{enemy;root=new t;alarm;alarmTime=0;get marked(){return this.enemy.foe.friendly?1.8:.9}puff=0;flung=new t;toss=new cr;down=!1;tossed(e){let{state:t,foe:n,fed:r,position:i,up:a,heading:o}=this.enemy,s=t===`out`&&!r;s&&!this.down&&!n.swims&&this.toss.begins(n.radius),!s&&this.down&&this.toss.stops(),this.down=s,this.toss.put(this.flung,i,a,o,n.radius,e)}constructor(e,t,n){this.enemy=n,this.alarm=new ie(e),this.alarm.position.y=t,this.alarm.visible=!1,this.alarm.renderOrder=5,this.root.add(this.alarm),this.flung.add(this.root)}notice(){this.alarmTime=this.marked}muzzle(e){let t=this.enemy;return t.foe.attack!==`shoot`||t.state!==`windup`?0:(e.copy(t.position).addScaledVector(t.up,.5).addScaledVector(t.heading,.42),.17*this.charge*(.9+.1*Math.sin(this.time*45)))}signs(e,t,n){this.alarmTime=Math.max(0,this.alarmTime-e),this.alarm.visible=this.alarmTime>0,this.alarm.scale.setScalar(.55*Math.min(1,(this.marked-this.alarmTime)*9)*Math.min(1,this.alarmTime*6)),n&&this.trail(e,t)}trail(e,t){let n=this.enemy,r=!!n.foe.swims,i=n.kind===`cinder`,a=n.state===`dash`||n.state===`chase`&&r||i&&n.state!==`dazed`;if(this.puff-=e*(n.state===`dash`?1:n.state===`windup`?.5:r?.3:.1),!a||this.puff>0)return;this.puff=.03;let o=e=>(Math.random()-.5)*e;z.copy(n.position).addScaledVector(n.up,r?.05:i?.55:.08).addScaledVector(n.heading,-.2).addScaledVector(I,o(.3)),B.copy(n.up).multiplyScalar(r?1.8:i?1.1:.5).addScaledVector(n.heading,o(.6)).addScaledVector(I,o(r?1.6:.8)),r?t.emit(z,B,{size:.05,life:.4,color:`#e8fbff`,weight:9,drag:.6}):i?t.emit(z,B,{size:.035,life:.6,color:Math.random()<.5?`#ffb02a`:`#ff5a1c`,drag:1.5}):t.emit(z,B,{size:.09,life:.4,color:`#ffe0ac`})}},sa=class extends oa{body;look;paint;pose=new et;mood={time:0,steps:0,walk:0,anger:0,wind:0,charge:0,dash:0,rest:0,daze:0,hit:0};spin=0;lies=0;constructor(e,t,n,r){super(t,M().FOE_LOOKS[n.kind].alarm,n),this.look=M().FOE_LOOKS[n.kind],this.paint=rt(this.look,this.pose,r),this.body=new w(e,this.paint.material),this.body.rotation.order=`YXZ`,this.body.castShadow=!0,this.body.customDepthMaterial=this.paint.shadow,this.root.add(this.body)}get charge(){return this.mood.charge}get time(){return this.mood.time}strike(){this.mood.hit=1}update(e,t,n,r){let i=this.enemy,a=this.mood,o=this.pose,{foe:s,state:c}=i,{gait:l}=this.look;I.crossVectors(i.up,i.heading).normalize(),this.root.position.copy(i.position),this.root.quaternion.setFromRotationMatrix(ea.makeBasis(I,i.up,i.heading));let u=e=>+!!e,d=c===`windup`;if(a.time=t+i.home.x*9+i.home.y*5,a.walk=V(a.walk,Math.min(1,i.speed/1.1),10,e),a.anger=V(a.anger,u(c===`chase`||c===`dash`||d),6,e),a.charge=d?Math.min(1,Math.max(0,1-i.timer/s.windup)):0,a.wind=V(a.wind,u(d),d?13:24,e),a.dash=V(a.dash,u(c===`dash`),c===`dash`?26:9,e),a.rest=V(a.rest,u(c===`rest`),6,e),a.daze=V(a.daze,u(c===`dazed`||c===`out`),8,e),this.lies=V(this.lies,u(c===`out`),7,e),a.hit=Math.max(0,a.hit-e*3),a.steps+=e*(l===`hop`?4+i.speed*2.6:l===`walk`?2+i.speed*(s.radius>.5?2.4:5.5):3+i.speed*2+a.wind*a.charge*30),o.reset(),o.side=.032*(a.wind*(.35+.65*a.charge))*Math.sin(t*57),l===`hop`){let e=Math.abs(Math.sin(a.steps));o.lift=e*(.06+.07*a.anger)*a.walk*(1-a.wind)*(1-a.dash),o.tall=1+(e*.16-.08)*a.walk}if(o.tall*=1+Math.sin(a.time*2.4)*.025+a.rest*(.075*Math.sin(a.time*13)-.06),o.pitch=.14*a.anger*(1-a.wind)+.12*a.rest,o.roll=a.daze*Math.sin(a.time*7)*.22,s.attack===`dash`?(o.tall*=1-.32*a.wind-.2*a.dash,o.ahead=-.16*a.wind,o.pitch+=.12*a.wind+.1*a.dash,o.long=1+.4*a.dash,o.lift+=.1*a.dash):s.attack===`stomp`&&(o.pitch+=-.3*a.wind+.3*a.hit,o.lift+=.07*a.wind,o.tall*=1+.07*a.wind-.24*a.hit),this.look.pose(o,a),this.lies>.01){let e=this.lies,t=Math.sin(a.time*2.6);o.roll*=1-e,s.weak===`stomp`?o.tall*=1-(.52-.04*t)*e:s.weak===`laser`?(o.roll+=(Math.PI+.12*t)*e,o.lift+=s.radius*(s.swims?.5:1.45)*e):i.kind===`turtle`?(o.roll+=(Math.PI+.16*t)*e,o.lift+=s.radius*1.15*e):s.shield?(o.pitch+=(.42+.03*t)*e,o.tall*=1-.2*e):(o.lift-=.2*e,o.roll+=.55*e,o.pitch+=.3*e)}this.spin=c===`dazed`?this.spin+e*9:V(this.spin%(Math.PI*2),0,8,e);let f=1+a.anger*.07-a.daze*.12,p=f*o.wide/Math.sqrt(o.tall*o.long);this.body.position.set(o.side,o.lift,o.ahead),this.body.rotation.set(o.pitch,o.yaw+this.spin,o.roll),this.body.scale.set(p,f*o.tall,p*o.long*Math.sqrt(o.long)),this.paint.shine.value=o.shine,this.paint.heat.value=o.heat;let{material:m}=this.paint,h=s.attack===`shoot`?.3:.45;m.emissive.copy(aa).lerp(ia,a.wind),m.emissiveIntensity=h*(a.anger*(1-a.wind)*(.3+.12*Math.sin(t*14))+a.wind*(.4-.4*Math.cos(a.charge*s.windup*38))),this.signs(e,n,r)}},ca=13,la=new n().setAttribute(`position`,new C(new Float32Array,3)),ua=class extends oa{level;sim;tuning;body;around;driver;gaze=new _;waited=0;turn=0;constructor(e,t,n,r,i,a,o,s,c){super(r,e.alarm,i),this.level=n,this.sim=o,this.tuning=s,this.body=new lt(e,la,t,un[n],c,ee[i.kind]),this.root.add(this.body.root),this.body.root.add(this.alarm),this.body.mesh.visible=!1,this.around={ground:i.foe.swims?e=>a.waterSurface(e):e=>this.rides?this.enemy.position.distanceTo(a.center):a.ground(e),center:a.center,gaze:null,curious:!1,lost:!1,habit:-1};let l=i;this.driver={position:l.position,up:l.up,heading:l.heading,foe:l.foe,state:l.state,timer:l.timer,speed:0}}get rides(){return this.sim.riders.rider===this.enemy}strike(){this.body.strike()}get charge(){return this.body.m.charge}get time(){return this.body.m.time}update(e,t,n,r,i,a){let s=this.enemy,c=i.distanceTo(s.position)>ca,l=sn(s.kind,0),u=!c&&l&&sn(s.kind,this.level)||l,{mesh:d}=this.body;if(d.visible=!!u,u){if(d.geometry=u,this.waited+=e,r||!c||++this.turn%4==0){Object.assign(this.driver,{state:s.state,timer:s.timer,speed:s.speed*this.tuning.foePace});let{around:e,gaze:n}=this,i=a.player,c=s.state===`chase`||s.state===`windup`||s.state===`rest`||s.curious>0||this.body.dread&&s.position.distanceTo(i.position)<o.sees;e.gaze=r&&c?n.copy(i.position).addScaledVector(i.up,a.friends.greets(s)?.3:.9):s.friend?n.copy(s.friend.chest):null,e.curious=s.curious>0||!!s.friend,e.lost=s.lost>0,e.stone=s.frozen>0,e.fed=s.fed,this.body.update(Math.min(.1,this.waited),t,this.driver,e),this.waited=0}I.crossVectors(s.up,s.heading).normalize(),this.signs(e,n,r)}}},da=class{worlds;particles;group=new t;creatures;hazards;shots;skins=null;constructor(e,t,n,r,i,a){this.worlds=n,this.particles=r;let{enemies:o}=t;this.hazards=new ui,this.shots=n.map((e,t)=>new d(o.filter(e=>e.world===t).map(e=>M().FOE_LOOKS[e.kind].shot).find(Boolean)??`#ff50d4`));let c=new Map,l=e=>{if(!c.has(e)){let t=M().FOE_LOOKS[e].shape(a?2:1);t.computeBoundingSphere(),t.boundingSphere.radius*=1.5,c.set(e,t)}return c.get(e)},u=new s({map:na(),depthWrite:!1,transparent:!0}),f=new s({map:ra(),depthWrite:!1,transparent:!0}),p=[...new Set(o.map(e=>e.kind))].filter(e=>M().DESIGNS[e]),m=un.indexOf(i);p.length&&(this.skins=re(e,p.map(e=>M().DESIGNS[e]),i));for(let e of new Set([0,m]))for(let t of p)sn(t,e);this.creatures=o.map(e=>{let r=M().DESIGNS[e.kind],i=e.foe.friendly?f:u;return r?new ua(r,this.skins,m,i,e,n[e.world],t,t.tuning,a):new sa(l(e.kind),i,e,a)});for(let e of this.creatures)this.group.add(e.flung);this.group.add(this.hazards.group)}dispose(){this.skins?.dispose()}notice(e){this.creatures[e]?.notice()}windup(e){let t=this.creatures[e];if(!t)return;let{position:n,up:r,kind:i}=t.enemy,a=i===`cinder`?`#ff8a2b`:i===`drone`?`#ff5fc8`:i===`golem`?`#8affe0`:i===`toad`?`#d6ff3e`:`#fff0c8`;this.particles.burst(z.copy(n).addScaledVector(r,.12),r,7,1.5,{size:.07,life:.4,color:a,drag:2.5,lift:.8})}strike(e){let t=this.creatures[e];if(!t)return;t.strike();let{position:n,up:r,foe:i,heading:a,kind:o}=t.enemy;i.attack===`stomp`?(z.copy(n).addScaledVector(r,.1).addScaledVector(a,.45),this.particles.burst(z,r,12,2.8,{size:.15,life:.55,color:`#f4e4d8`,drag:2.4,lift:1.4}),this.particles.burst(z,r,7,2,{size:.06,life:.7,color:`#8a78c8`,weight:9,drag:.6,lift:4})):i.attack===`shoot`?this.particles.burst(z.copy(n).addScaledVector(r,.5).addScaledVector(a,.45),r,7,1.6,{size:.05,life:.3,color:M().FOE_LOOKS[o].shot??`#ff4fc0`,drag:2.5,lift:.4}):this.particles.burst(z.copy(n).addScaledVector(r,.08),r,8,2,{size:.11,life:.4,color:o===`cinder`?`#ff8a2b`:`#ffe0ac`,drag:2.5,lift:.8})}update(e,t,n,r){let i=n.player.world;this.hazards.begin(this.shots[i]??this.shots[0]);for(let a of this.creatures){let o=a.enemy,s=this.worlds[o.world];B.subVectors(r,s.center);let c=B.length(),l=Math.acos(Math.min(1,s.radius/c))+Math.acos(s.radius/(s.radius+2.2));if(a.root.visible=n.riders.rider===o||(o.world===i||c-s.radius<25)&&B.dot(o.up)>c*Math.cos(Math.min(Math.PI,l)),!a.root.visible)continue;a.update(e,t,this.particles,o.world===i,r,n),a.tossed(e);let u=a.muzzle(z);u>0&&this.hazards.shot(z,u,z)}this.hazards.finish(n.hazards,this.worlds,i)}};function eo(e,t,n){let r=new le({vertexColors:!0,side:2});return r.onBeforeCompile=r=>{Object.assign(r.uniforms,{uTime:y.uTime}),r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
attribute float wing;
attribute float phase;`).replace(`#include <begin_vertex>`,`float flapAngle = sin( uTime * ${t.toFixed(2)} * ( 0.85 + 0.3 * fract( phase ) ) + phase ) * ${e.toFixed(2)} + ${n.toFixed(2)};
        vec3 transformed = vec3( position.x * mix( 1.0, cos( flapAngle ), wing ), position.y + abs( position.x ) * sin( flapAngle ) * wing, position.z );`)},r.customProgramCacheKey=()=>`flap-${e}-${t}-${n}`,r}function to(e){let t=new n;return t.setAttribute(`position`,new C(new Float32Array(e.flatMap(e=>e.slice(0,3))),3)),t.setAttribute(`color`,new C(new Float32Array(e.flatMap(e=>[e[3],e[3],e[3]])),3)),t.setAttribute(`wing`,new C(new Float32Array(e.map(e=>e[4])),1)),t}function no(e){return[...e,...e.map(e=>[-e[0],e[1],e[2],e[3],e[4]])]}var ro=to([...no([[.005,0,.03,1,1],[.15,0,.13,.8,1],[.13,0,-.01,1,1],[.005,0,.03,1,1],[.13,0,-.01,1,1],[.005,0,-.02,1,1],[.005,0,-.02,1,1],[.11,0,-.03,1,1],[.08,0,-.13,.75,1]]),[0,.012,.07,.12,0],[.012,0,-.07,.12,0],[-.012,0,-.07,.12,0]]),io=to([...no([[.03,.01,.1,1,1],[.46,.01,-.02,.35,1],[.03,.01,-.1,.9,1],[.03,.01,-.1,.9,1],[.46,.01,-.02,.35,1],[.3,.01,-.12,.5,1]]),[0,.05,.02,1,0],[.05,0,-.02,.9,0],[0,0,.22,1,0],[0,.05,.02,1,0],[0,0,.22,1,0],[-.05,0,-.02,.9,0],[.05,0,-.02,.9,0],[-.05,0,-.02,.9,0],[0,0,.22,.8,0],[0,.05,.02,1,0],[-.05,0,-.02,.9,0],[0,.01,-.26,.4,0],[0,.05,.02,1,0],[0,.01,-.26,.4,0],[.05,0,-.02,.9,0]]),ao=class{world;group=new t;butterflies;birds;flock=[];high=[];constructor(e,t){this.world=e;let n=D(77),r=e=>new E(new Float32Array(Array.from({length:e},()=>n()*40)),1);this.butterflies=new b(ro.clone(),eo(1.05,17,.25),t.butterflies),this.butterflies.geometry.setAttribute(`phase`,r(t.butterflies));let i=e.def.palette.flowers.concat([`#ffb13d`,`#7fd8ff`]).map(e=>new d(e)),a=new _;for(let r=0;r<t.butterflies;r++){for(let t=0;t<60&&(x(n,a),!(e.noise(a,4.1)>.18&&e.sandAmount(a)<.1&&e.waterDepth(a)<-.05));t++);let t=new _(a.y,a.z,a.x).cross(a).normalize().applyAxisAngle(a,n()*6.3);this.flock.push({home:a.clone(),a:t,b:new _().crossVectors(a,t),reach:.5+n()*.9,rate:.5+n()*.5,phase:n()*40,last:new _,facing:t.clone(),scare:new _}),this.butterflies.setColorAt(r,i[r%i.length])}this.birds=new b(io.clone(),eo(.55,7.5,.12),t.birds),this.birds.geometry.setAttribute(`phase`,r(t.birds));let o=[`#ffffff`,`#ffe9c4`,`#cfe8ff`].map(e=>new d(e)),s=x(n,new _);for(let e=0;e<t.birds;e++){let t=s.clone().add(x(n,B).multiplyScalar(.12)).normalize(),r=new _(t.y,t.z,t.x).cross(t).normalize().applyAxisAngle(t,e*.16+n()*.1);this.high.push({axis:t,start:r,rate:.36+n()*.03,height:4.6+n()*1.3,phase:n()*40}),this.birds.setColorAt(e,o[e%o.length])}for(let e of[this.butterflies,this.birds])e.frustumCulled=!1,this.group.add(e)}update(e,t,n){let r=this.world;this.flock.forEach((i,a)=>{let o=t*i.rate+i.phase;R.copy(i.home).addScaledVector(i.a,Math.cos(o)*i.reach/r.radius).addScaledVector(i.b,Math.sin(o*1.7+i.phase)*i.reach*.7/r.radius).addScaledVector(i.scare,1/r.radius).normalize(),z.copy(r.center).addScaledVector(R,r.ground(R)+.55+.25*Math.sin(o*2.3)+.08*Math.sin(t*9+i.phase)+i.scare.length()*.35),B.subVectors(z,n);let s=B.length();s<1.5&&i.scare.addScaledVector(B.addScaledVector(R,-B.dot(R)).normalize(),(1.5-s)*9*e),i.scare.multiplyScalar(Math.exp(-.9*e)),i.scare.length()>2.2&&i.scare.setLength(2.2),L.subVectors(z,i.last).addScaledVector(R,-L.dot(R)),L.lengthSq()>1e-8&&i.facing.lerp(L.normalize(),Math.min(1,6*e)),L.copy(i.facing).addScaledVector(R,-i.facing.dot(R)).normalize(),i.last.copy(z),I.crossVectors(R,L),this.butterflies.setMatrixAt(a,di.makeBasis(I,R,L).setPosition(z))}),this.butterflies.instanceMatrix.needsUpdate=!0,this.high.forEach((e,n)=>{R.copy(e.start).applyAxisAngle(e.axis,t*e.rate),L.crossVectors(e.axis,R).normalize(),z.copy(r.center).addScaledVector(R,r.radius+e.height+Math.sin(t*.5+e.phase)*.4),I.crossVectors(R,L).addScaledVector(R,-.18).normalize(),B.crossVectors(L,I),this.birds.setMatrixAt(n,di.makeBasis(I,B,L).scale(ta.setScalar(1.15)).setPosition(z))}),this.birds.instanceMatrix.needsUpdate=!0}},oo={orbs:0,speed:0,chased:!1,swimming:!1,hole:0,menu:!1,talking:!1,warned:!1,fight:null},so=.94,co=0;function lo(e){co=Math.max(co,Math.min(1,e))}var uo=()=>co;function es(){let e=Math.round(co*12)/12;return co=0,e}function ts({orbs:e,speed:t,chased:n,warned:r,fight:i}){if(i)return i.open?{bed:0,melody:0,rhythm:0,sparkle:1,danger:0,drive:0}:{bed:+(i.round>1),melody:+(i.round>0),rhythm:1,sparkle:0,danger:1,drive:0};let a=e>=1,o=Math.floor(Math.min(1,e)*3+1e-6);return{bed:1,melody:r?.15:n?.35:a?1:.85,rhythm:[.35,.55,.75,1][o],sparkle:a?n?.3:1:0,danger:+!!n,drive:Math.max(0,(t-.5)/.5)}}function ns({swimming:e,hole:t,menu:n,talking:r,still:i=0}){let a=18e3;return e&&(a=520),n&&(a=Math.min(a,750)),t>0&&(a=Math.min(a,9e3*.035**t)),{cutoff:a,bend:-900*t**1.5,volume:(n?.5:1)*(r?.34:1)*(1-so*i)}}var rs=24,is=10,as=22,os=`
  float web( vec3 p ) {
    return abs( dot( sin( p ), cos( p.yzx ) ) );
  }`,ss=`
  float swell( vec3 p, float calm, float time ) {
    return ( sin( dot( p, vec3( 0.9, 0.5, -0.7 ) ) + time * 1.1 ) + sin( dot( p, vec3( -0.6, 1.1, 0.8 ) ) - time * 0.8 ) ) * 0.022 * calm;
  }`;function cs(e,t){let n=new ot(1,t);n.deleteAttribute(`uv`),n.deleteAttribute(`normal`);let r=se(n,1e-4),i=r.getAttribute(`position`),a=new Float32Array(i.count),o=new _,s=e.def.sea.level;for(let t=0;t<i.count;t++)o.fromBufferAttribute(i,t).normalize(),a[t]=s-e.height(o),o.multiplyScalar(e.radius+s),i.setXYZ(t,o.x,o.y,o.z);r.setAttribute(`depth`,new C(a,1));let c=r.getIndex(),l=[];for(let e=0;e<c.count;e+=3){let[t,n,r]=[c.getX(e),c.getX(e+1),c.getX(e+2)];Math.max(a[t],a[n],a[r])>-.12&&l.push(t,n,r)}return r.setIndex(l),r.computeBoundingSphere(),r}function ls(e,t,n,r){return us(e,new u({transparent:!0,depthWrite:!1,side:0,uniforms:{uTime:y.uTime,uShallow:{value:new d(e.def.palette.waterShallow)},uDeep:{value:new d(e.def.palette.waterDeep)},uSky:{value:new d(`#a8e6ff`)},uSun:{value:t},uRipples:{value:r},uEnv:{value:n},uCentre:{value:e.center}},vertexShader:`
      uniform float uTime;
      attribute float depth;
      varying float vDepth;
      varying vec3 vWorld;
      ${ss}
      void main() {
        vDepth = depth;
        vec3 up = normalize( position );
        vec4 world = modelMatrix * vec4( position + up * swell( position, smoothstep( 0.05, 0.6, depth ), uTime ), 1.0 );
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      uniform float uTime;
      uniform vec3 uShallow;
      uniform vec3 uDeep;
      uniform vec3 uSky;
      uniform vec3 uSun;
      uniform vec4 uRipples[ ${r.length} ];
      uniform samplerCube uEnv;
      uniform vec3 uCentre;
      varying float vDepth;
      varying vec3 vWorld;
      ${os}
      void main() {
        vec3 at = vWorld - uCentre;
        vec3 up = normalize( at );
        vec3 away = cameraPosition - vWorld;
        float gap = length( away );
        vec3 view = away / gap;
        // Fine lines would only flicker from afar.
        float near = 1.0 - smoothstep( 9.0, 26.0, gap );

        vec3 drift = vec3( 0.21, -0.17, 0.13 ) * uTime;
        float wide = dot( sin( at * 1.3 + drift ), cos( at.yzx * 1.7 - drift ) );
        float lace = web( at * 5.5 + wide * 0.8 + drift );

        vec3 middle = mix( uShallow, uDeep, 0.45 ) * vec3( 0.75, 1.1, 1.08 );
        vec3 color = mix( uShallow, middle, smoothstep( 0.04, 0.42, vDepth ) );
        color = mix( color, uDeep, smoothstep( 0.4, 1.0, vDepth + wide * 0.08 ) );
        float alpha = mix( 0.24, 0.78, smoothstep( 0.0, 0.95, vDepth ) );

        // Broken pale lines wander over the open water.
        float crest = ( 1.0 - smoothstep( 0.02, 0.08, web( at * 3.1 + vec3( wide * 0.7 ) - drift * 2.0 ) ) ) * smoothstep( 0.3, 0.75, sin( dot( at, vec3( 2.3, -1.9, 2.7 ) ) + wide * 2.0 ) );
        color += vec3( 0.24, 0.32, 0.3 ) * crest * near * smoothstep( 0.2, 0.5, vDepth );

        float rings = 0.0;
        for ( int i = 0; i < ${r.length}; i++ ) {
          float age = uTime - uRipples[ i ].w;
          if ( age < 0.0 || age > 1.8 ) continue;
          float d = distance( vWorld, uRipples[ i ].xyz );
          rings += smoothstep( 0.09, 0.0, abs( d - age * 1.1 - 0.15 ) ) * ( 1.0 - age / 1.8 );
        }
        rings = min( rings, 1.0 );

        // Foam lies along the beach, and small waves keep rolling in to join it.
        float edge = vDepth + wide * 0.025 + sin( uTime * 1.1 + wide * 3.0 ) * 0.015;
        float shore = 1.0 - smoothstep( 0.035, 0.075, edge + ( 0.35 - lace ) * 0.05 * near );
        float roll = fract( uTime * 0.16 + wide * 0.35 );
        float wash = 1.0 - smoothstep( 0.0, 0.028, abs( edge - 0.3 * ( 1.0 - roll ) - 0.03 ) );
        wash *= smoothstep( 0.0, 0.3, roll ) * smoothstep( 0.08, 0.35, lace + roll * 0.4 );
        float foam = max( max( shore, wash * 0.75 ), rings * 0.8 );

        float light = clamp( ( dot( up, uSun ) + 0.4 ) / 1.4, 0.0, 1.0 );
        color *= mix( vec3( 0.42, 0.5, 0.78 ), vec3( 1.08 ), light );

        // It mirrors a bright sky of its own with a little of the real one, more strongly at a shallow angle.
        vec3 slope = vec3(
          sin( dot( at, vec3( 4.1, 1.3, -2.9 ) ) + uTime * 1.3 ),
          sin( dot( at, vec3( -2.3, 3.7, 3.1 ) ) - uTime * 1.1 ),
          sin( dot( at, vec3( 1.9, -3.3, 4.3 ) ) + uTime * 0.9 ) );
        vec3 normal = normalize( up + slope * ( 0.05 + rings * 0.2 ) );
        float facing = max( dot( normal, view ), 0.0 );
        vec3 bounced = reflect( -view, normal );
        float slant = pow( 1.0 - facing, 3.0 );
        float mirror = 0.05 + 0.6 * slant;
        vec3 sky = textureCube( uEnv, bounced, 2.0 ).rgb;
        sky = mix( vec3( dot( sky, vec3( 0.33 ) ) ), sky, 0.4 ) * 0.4 + uSky * mix( 0.35, 0.8, light );
        color = mix( color, sky, mirror * ( 1.0 - foam ) );
        float glint = pow( max( dot( bounced, uSun ), 0.0 ), 90.0 );
        color += vec3( 1.0, 0.95, 0.8 ) * ( glint * 0.9 + smoothstep( 0.5, 0.9, glint * ( 0.6 + lace ) ) * 0.6 );
        // Towards the horizon nothing shows through it.
        alpha = max( mix( alpha, 1.0, smoothstep( 0.03, 0.3, pow( 1.0 - max( dot( up, view ), 0.0 ), 3.0 ) ) * smoothstep( 0.05, 0.45, vDepth ) ), glint );

        color = mix( color, mix( vec3( 0.66, 0.74, 0.98 ), vec3( 1.0 ), light ), foam );
        alpha = mix( alpha, 0.95, foam );
        gl_FragColor = vec4( color, alpha );
        #include <colorspace_fragment>
      }`}))}function us(e,t){let n=cs(e,rs),r=cs(e,is),i=new w(n,t);i.position.copy(e.center),i.renderOrder=1;let a=new w(r,new le({colorWrite:!1}));return a.material.transparent=!0,a.scale.setScalar(.997),a.renderOrder=3.5,i.add(a),i.onBeforeRender=(t,a,o)=>{i.geometry=o.position.distanceTo(e.center)-e.radius>as?r:n},i}var ds={uBelow:{value:new _(0,1,0)},uBelowWay:{value:new _(0,0,1)},uBelowSeen:{value:0},uBelowEye:{value:0}};function ec(e,t){return us(e,new u({transparent:!0,depthWrite:!1,side:0,uniforms:{...a,...ds,uTime:y.uTime,uRipples:{value:t},uCentre:{value:e.center},uRound:{value:e.radius},uInk:{value:new d(e.def.palette.waterDeep)},uCold:{value:new d(e.def.palette.waterShallow)}},vertexShader:`
      uniform float uTime;
      attribute float depth;
      varying float vDepth;
      varying vec3 vWorld;
      ${ss}
      void main() {
        vDepth = depth;
        vec3 up = normalize( position );
        vec4 world = modelMatrix * vec4( position + up * swell( position, smoothstep( 0.05, 0.6, depth ), uTime ), 1.0 );
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      ${ut}
      ${os}
      uniform float uTime, uRound, uBelowSeen, uBelowEye;
      uniform vec3 uCentre, uInk, uCold, uBelow, uBelowWay;
      uniform vec4 uRipples[ ${t.length} ];
      varying float vDepth;
      varying vec3 vWorld;

      /** How far inside its outline a point is, in metres. x runs from its tail to its head and y across it. */
      float outline( vec2 p ) {
        float t = clamp( ( p.x + 5.6 ) / 11.2, 0.0, 1.0 );
        // A blunt head, a long back and a thin root to the tail.
        float wide = 1.75 * pow( t, 0.8 ) * pow( max( 0.0, 1.0 - t * t * t * t * t ), 0.5 ) + 0.1;
        float d = wide - abs( p.y );
        if ( p.x < -5.6 || p.x > 5.6 ) d = -1.0 - abs( abs( p.x ) - 5.6 );
        // Two long arms, swept back, and the fluke.
        vec2 q = vec2( p.x - 2.0 + abs( p.y ) * 0.9, abs( p.y ) );
        d = max( d, ( 0.62 - 0.15 * q.y ) - abs( q.x ) - 9.0 * max( 0.0, q.y - 3.5 ) );
        vec2 f = vec2( p.x + 5.3 + abs( p.y ) * 0.75, abs( p.y ) );
        return max( d, ( 0.5 - 0.22 * f.y ) - abs( f.x ) - 9.0 * max( 0.0, f.y - 2.0 ) );
      }

      void main() {
        vec3 at = vWorld - uCentre;
        vec3 up = normalize( at );
        vec3 across = cameraPosition - vWorld;
        float gap = length( across );
        vec3 view = across / gap;
        float near = 1.0 - smoothstep( 9.0, 26.0, gap );
        vec3 drift = vec3( 0.21, -0.17, 0.13 ) * uTime;
        float wide = dot( sin( at * 1.3 + drift ), cos( at.yzx * 1.7 - drift ) );

        float rings = 0.0;
        for ( int i = 0; i < ${t.length}; i++ ) {
          float age = uTime - uRipples[ i ].w;
          if ( age < 0.0 || age > 2.6 ) continue;
          float d = distance( vWorld, uRipples[ i ].xyz );
          rings += smoothstep( 0.12, 0.0, abs( d - age * 1.1 - 0.15 ) ) * ( 1.0 - age / 2.6 );
        }
        rings = min( rings, 1.0 );

        // Nearly still, so that what it mirrors stays whole.
        vec3 slope = vec3(
          sin( dot( at, vec3( 2.1, 0.8, -1.5 ) ) + uTime * 0.7 ),
          sin( dot( at, vec3( -1.2, 1.9, 1.6 ) ) - uTime * 0.6 ),
          sin( dot( at, vec3( 1.0, -1.7, 2.2 ) ) + uTime * 0.5 ) );
        vec3 normal = normalize( up + slope * ( 0.016 + rings * 0.14 ) );
        float facing = max( dot( normal, view ), 0.0 );
        vec3 bounced = reflect( -view, normal );
        float shine = 0.05 + 0.62 * pow( 1.0 - facing, 3.2 );

        // What passes under him.
        vec2 body = vec2( atan( dot( up, uBelowWay ), dot( up, uBelow ) ), asin( clamp( dot( up, cross( uBelow, uBelowWay ) ), -1.0, 1.0 ) ) ) * uRound;
        float loose = smoothstep( 3.0, -6.0, body.x );
        body.y += sin( body.x * 0.55 + uTime * 1.5 ) * 0.75 * loose * loose;
        float inside = uBelowSeen > 0.001 ? outline( body ) + 0.05 * wide : -9.0;
        float under = smoothstep( -0.12, 0.3, inside ) * uBelowSeen;

        vec3 c = mix( uInk, airAt( bounced ), shine * ( 1.0 - 0.8 * under ) );
        // The star, larger than it is in the sky, and torn into a path of light where the water moves. The sea is so round that it would
        // be a mere point. So it is mirrored as if by a flatter one, and he sees it lie in the water ahead of him.
        vec3 calm = normalize( mix( normalize( uAirLamp.xyz - uCentre ), up, 0.42 ) + slope * ( 0.02 + rings * 0.16 ) );
        vec3 low = reflect( -view, calm );
        vec3 flatStar = normalize( uAirStarDir - up * dot( uAirStarDir, up ) );
        float off = acos( clamp( dot( low, uAirStarDir ), -1.0, 1.0 ) );
        // Slow water pulls its rim about and lays dark bars across it.
        off += 0.016 * sin( dot( at, vec3( 5.3, 7.1, -4.4 ) ) + uTime * 0.9 ) + 0.012 * sin( dot( at, vec3( -8.7, 4.9, 9.3 ) ) - uTime * 1.3 );
        float bars = 0.45 + 0.55 * smoothstep( -0.55, 0.35, sin( dot( at, flatStar ) * 15.0 + 1.4 * wide + uTime * 0.8 ) );
        float here = uAirStarry * smoothstep( -0.05, 0.2, dot( up, uAirStarDir ) + 0.35 ) * ( 1.0 - 0.95 * under );
        c += vec3( 1.0, 0.95, 0.8 ) * here * ( smoothstep( 0.075, 0.012, off ) * bars * 0.85 + 0.13 * exp( -off * 5.5 ) );
        // Short broken glints, long across his line of sight.
        vec3 athwart = cross( up, flatStar );
        vec3 stretched = at * 5.0 - athwart * dot( at, athwart ) * 3.9;
        float torn = web( stretched * 1.7 + sin( at.zxy * 2.3 + uTime * 0.35 ) * 1.3 + drift * 1.5 ) + 0.12 * wide;
        float path = abs( dot( normalize( vWorld - uAirLamp.xyz ), athwart ) );
        c += uAirGlow * here * smoothstep( 0.1, 0.0, torn ) * smoothstep( 0.1, 0.7, sin( dot( at, vec3( 6.1, -7.3, 5.1 ) ) + uTime * 0.6 ) * sin( dot( at, vec3( -5.7, 4.3, 7.9 ) ) - uTime * 0.5 ) ) * exp( -path * 7.0 - off * 1.6 ) * 0.5 * near;

        // His lamp.
        vec3 lamp = uAirLamp.xyz - vWorld;
        float pass = length( lamp - bounced * max( 0.0, dot( lamp, bounced ) ) );
        c += vec3( 1.0, 0.55, 0.2 ) * uAirLamp.w * ( 0.06 * exp( -pass * pass * 26.0 ) + 0.010 * exp( -pass * 2.5 ) );
        float post = length( uAirPost.xyz - vWorld );
        c += vec3( 1.0, 0.56, 0.22 ) * uAirPost.w * 0.02 * exp( -post * 0.7 );

        // Tiny things in the water shine for a moment when they are stirred.
        vec3 cell = at * 7.0;
        vec3 id = floor( cell );
        vec3 lot = fract( sin( vec3( dot( id, vec3( 12.7, 31.1, 7.4 ) ), dot( id, vec3( 26.9, 18.3, 24.6 ) ), dot( id, vec3( 11.3, 27.1, 12.4 ) ) ) ) * 4375.8 );
        float specks = smoothstep( 0.2, 0.03, distance( fract( cell ), 0.25 + 0.5 * lot ) ) * ( 0.5 + 0.5 * sin( uTime * 2.0 + lot.x * 40.0 ) );
        float stirred = rings * 0.55 + uBelowSeen * ( 0.62 * exp( -abs( inside ) * 7.0 ) + 0.16 * exp( -abs( inside ) * 1.6 ) ) * ( 0.6 + 0.4 * sin( body.x * 2.1 + wide * 2.0 - uTime * 2.0 ) );
        c += uCold * stirred * ( 0.2 + 1.5 * specks * near );
        // A row of cold spots down each side of it, and two eyes that open when it is under him.
        vec2 spots = vec2( fract( body.x * 1.15 ) - 0.5, ( abs( body.y ) - 0.62 * smoothstep( -5.6, 2.0, body.x ) ) * 1.15 );
        c += uCold * under * smoothstep( 0.17, 0.05, length( spots ) ) * step( -4.6, body.x ) * step( body.x, 2.7 ) * ( 0.2 + 0.2 * sin( body.x * 1.3 - uTime * 2.6 ) );
        // Its pupils follow him.
        vec2 eye = vec2( body.x - 3.55, abs( body.y ) - 0.86 );
        vec3 him = normalize( uAirLamp.xyz - uCentre );
        vec2 sees = vec2( atan( dot( him, uBelowWay ), dot( him, uBelow ) ) * uRound - 3.55, asin( clamp( dot( him, cross( uBelow, uBelowWay ) ), -1.0, 1.0 ) ) * uRound * sign( body.y ) - 0.86 );
        vec2 shift = 0.13 * sees / max( 1.0, length( sees ) );
        // Heavy lids, and a slit for a pupil.
        float lids = 0.27 * uBelowEye * max( 0.0, 1.0 - eye.x * eye.x / 0.24 ) - abs( eye.y );
        float slit = length( ( eye - shift ) * vec2( 1.0, 0.22 ) );
        c += mix( uCold, vec3( 0.8, 1.0, 0.9 ), 0.35 ) * under * smoothstep( 0.0, 0.05, lids ) * ( 0.1 + 0.4 * smoothstep( 0.34, 0.04, length( eye - shift ) ) ) * smoothstep( 0.03, 0.055, slit );

        // A thin pale line where it meets the land, so that the shore can always be seen.
        float edge = vDepth + wide * 0.02 + sin( uTime * 0.6 + wide * 3.0 ) * 0.012;
        float shore = 1.0 - smoothstep( 0.02, 0.06, abs( edge - 0.02 ) );
        float roll = fract( uTime * 0.09 + wide * 0.3 );
        float wash = ( 1.0 - smoothstep( 0.0, 0.02, abs( edge - 0.28 * ( 1.0 - roll ) - 0.03 ) ) ) * smoothstep( 0.0, 0.3, roll );
        c += uAirGlow * ( shore * 0.2 + wash * 0.07 ) + uCold * ( shore * 0.05 + wash * 0.03 );
        c += uAirGlow * rings * 0.07;

        // In the shallows and by his lamp the bed can be seen.
        float alpha = mix( 0.5, 0.96, smoothstep( 0.05, 0.75, vDepth ) );
        alpha = max( alpha - 0.3 * exp( -dot( lamp, lamp ) * 0.22 ) * facing, smoothstep( 0.0, 0.6, 1.0 - facing ) * smoothstep( 0.03, 0.4, vDepth ) );
        alpha = max( alpha, max( under * 0.97, max( shore, rings ) * 0.9 ) );
        gl_FragColor = vec4( mix( c, airAt( -view ), airMist( vWorld, gap ) * 0.96 ), max( alpha, airMist( vWorld, gap ) ) );
        #include <colorspace_fragment>
      }`}))}var tc=(e,t,n,r,i=0)=>Array.from({length:24},(a,o)=>{let s=o/24*Math.PI*2,[c,l]=[Math.cos(s)*n,Math.sin(s)*r];return[e+c*Math.cos(i)-l*Math.sin(i),t+c*Math.sin(i)+l*Math.cos(i)]}),nc=.274,rc=.047,ic={boot:()=>{let e=e=>e.map(([e,t])=>[e/nc,(t-rc)/nc]),{edge:t,lugs:n}=ln();return{edges:[e(t)],lugs:n.map(e)}},printFlowers:()=>({edges:[tc(0,0,.1,.1),...[0,1,2,3,4].map(e=>{let t=e/5*Math.PI*2;return tc(Math.sin(t)*.33,Math.cos(t)*.33,.16,.19,-t)})],lugs:[]}),printStars:()=>({edges:[Array.from({length:10},(e,t)=>{let n=t%2?.25:.52;return[Math.sin(t/5*Math.PI)*n,Math.cos(t/5*Math.PI)*n]})],lugs:[]}),printPaws:()=>({edges:[tc(0,-.18,.28,.23),...[[-.35,.14,.3],[-.13,.32,.1],[.13,.32,-.1],[.35,.14,-.3]].map(([e,t,n])=>tc(e,t,.095,.14,n))],lugs:[]})};function ac(e,t,n){let r=1/0;for(let i of e){let e=1/0,a=!1;for(let r=0,o=i.length-1;r<i.length;o=r++){let[[s,c],[l,u]]=[i[o],i[r]],d=Math.min(1,Math.max(0,((t-s)*(l-s)+(n-c)*(u-c))/((l-s)**2+(u-c)**2)));e=Math.min(e,Math.hypot(s+(l-s)*d-t,c+(u-c)*d-n)),c>n!=u>n&&t<s+(n-c)*(l-s)/(u-c)&&(a=!a)}r=Math.min(r,a?-e:e)}return r}var oc=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)},sc=1.3,H=128,cc=24;function lc(e){let{edges:t,lugs:n}=(ic[e]??ic.boot)();return(e,r)=>{let i=ac(t,e,r);return(n.length?.5+.5*oc(.012,-.02,ac(n,e,r)):1)*oc(.02,-.035,i)-.22*Math.exp(-(((i-.045)/.028)**2))}}var uc=new Map;function dc(e){let t=uc.get(e);if(t)return t;let n=lc(e),r=sc/H,i=Array.from({length:130**2},(e,t)=>n((t%130-.5)*r-sc/2,(Math.floor(t/130)-.5)*r-sc/2)),a=new Uint8Array(65536);for(let e=0;e<H;e++)for(let t=0;t<H;t++){let n=(e+1)*130+t+1,o=e=>Math.round(127.5+127.5*(i[n+e]-i[n-e])/(2*r*cc));a.set([o(1),o(130),255*Math.max(0,i[n]),255*oc(0,.3,i[n])],(e*H+t)*4)}let o=new l(a,H,H);return o.magFilter=ce,o.minFilter=nt,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,uc.set(e,o),o}var el=`
  // When he left it, what makes it unlike the others, and how bright it shines.
  attribute vec3 stamp;
  attribute vec3 tint;
  attribute vec2 soil;
  uniform float uClock, uLasts;
  uniform vec3 uAirStarDir;
  uniform vec4 uAirLamp;
  varying vec2 vSpot, vLight;
  varying vec3 vTint;
  varying vec4 vHow;
  void main() {
    vSpot = position.xz;
    vTint = tint;
    float age = uClock - stamp.x;
    float left = 1.0 - smoothstep( 0.45, 1.0, age / uLasts );
    vHow = vec4( soil.x * left, soil.y + 2.0 * ( 1.0 - left ), stamp.y, stamp.z * pow( clamp( 1.0 - age / uLasts, 0.0, 1.0 ), 1.3 ) );
    vec4 at = modelMatrix * instanceMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
    // Where most of the light comes from, as the print lies. His own lamp wins close to him.
    vec3 gap = uAirLamp.xyz - at.xyz;
    float d = length( gap );
    vec3 light = uAirStarDir * 0.35 + gap / max( d, 0.001 ) * uAirLamp.w * smoothstep( 5.2, 0.4, d ) / ( 1.0 + d * d * 1.1 );
    light = normalize( light * mat3( modelMatrix * instanceMatrix ) );
    // Light from below the ground is none, and very flat light would make the slopes too hard.
    vLight = light.xz / max( 0.4, light.y ) * smoothstep( -0.1, 0.25, light.y );
    vec4 view = viewMatrix * modelMatrix * instanceMatrix * vec4( position, 1.0 );
    // The mist takes it with distance.
    vHow.w *= exp( 0.055 * view.z );
    gl_Position = projectionMatrix * view;
    if ( left <= 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
  }`,tl=`
  uniform sampler2D uPicture;
  uniform vec3 uGlow;
  varying vec2 vSpot, vLight;
  varying vec3 vTint;
  varying vec4 vHow;
  float dice( vec2 p ) { return fract( 52.9829189 * fract( dot( p, vec2( 0.06711056, 0.00583715 ) ) ) ); }
  float grain( vec2 p ) {
    vec2 i = floor( p ), f = fract( p );
    f = f * f * ( 3.0 - 2.0 * f );
    return mix( mix( dice( i ), dice( i + vec2( 1.0, 0.0 ) ), f.x ), mix( dice( i + vec2( 0.0, 1.0 ) ), dice( i + 1.0 ), f.x ), f.y );
  }
  void main() {
    vec4 print = texture2D( uPicture, vSpot / ${sc.toFixed(2)} + 0.5, vHow.y );
    vec2 slope = ( print.xy * 2.0 - 1.0 ) * ${cc.toFixed(1)};
    // No ground is even: some of it gives way more, and crumbs fall back in.
    float even = 0.35 + 0.9 * grain( vSpot * 4.0 + vHow.z ) * ( 0.55 + 0.9 * grain( vSpot * 17.0 + vHow.z ) );
    #if defined( GLOWS )
      gl_FragColor = vec4( uGlow * vHow.w * print.b * print.b * even, 1.0 );
    #elif defined( CHALKED )
      gl_FragColor = vec4( vTint * print.a * even * min( 1.0, vHow.x ), 1.0 );
    #else
      // How much more or less light falls on the slopes than on the flat ground beside them, and how much less gets down into it.
      float lit = 1.0 + 0.6 * dot( slope, vLight ) * vHow.x * even;
      if ( abs( lit - 1.0 ) + print.b < 0.01 ) discard;
      vec3 pressed = mix( vec3( 1.0 ), vTint, print.b * even * min( 1.0, vHow.x * 25.0 ) );
      // Half leaves the ground as it is, and 1 makes it twice as light.
      gl_FragColor = vec4( 0.5 * pressed * clamp( lit, 0.6, 1.4 ), 1.0 );
    #endif
  }`,nl={PRESSED:[208,202],CHALKED:[201,203],GLOWS:[201,201]},U=new _,rl=new _,il=new _,al=new _,ol=new _,sl=new T,cl=new T,ll=new m,ul=class{most;lasts;meshes;clock={value:0};picture={value:dc(`boot`)};stamp;tint;soil;next=0;last=-1/0;constructor(e,t,r,i){this.most=e,this.lasts=t;let o=new n,s=sc/2;o.setAttribute(`position`,new C(new Float32Array([-.65,0,-.65,-.65,0,s,s,0,s,s,0,-.65]),3)),o.setIndex([0,1,2,0,2,3]);let c=t=>new E(new Float32Array(e*t),t).setUsage(ct);o.setAttribute(`stamp`,this.stamp=c(3)),o.setAttribute(`tint`,this.tint=c(3)),o.setAttribute(`soil`,this.soil=c(2));let l={uClock:this.clock,uLasts:{value:t},uPicture:this.picture,uGlow:{value:i},uAirStarDir:a.uAirStarDir,uAirLamp:a.uAirLamp};this.meshes=r.map(t=>{let n=new b(o,new u({uniforms:l,defines:{[t]:``},vertexShader:el,fragmentShader:tl,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,blending:5,blendSrc:nl[t][0],blendDst:nl[t][1],blendSrcAlpha:200,blendDstAlpha:201}),e);return n.frustumCulled=!1,n.renderOrder=1,n.count=0,n.visible=!1,n});for(let e of this.meshes)e.instanceMatrix=this.meshes[0].instanceMatrix}leave(e,t,n,r,i,a,o=0){let{next:s}=this;il.crossVectors(t,n).normalize();let c=e.ground(t),l=n=>(e.ground(al.copy(t).addScaledVector(n,.12/e.radius).normalize())-c)/.12,[u,d]=[l(n),l(il)];if(!(Math.abs(u)>1.2||Math.abs(d)>1.2)){U.copy(t).addScaledVector(n,-u).addScaledVector(il,-d).normalize(),rl.copy(n).addScaledVector(U,-n.dot(U)).normalize(),il.crossVectors(U,rl),ll.setFromRotationMatrix(sl.makeBasis(il,U,rl)),al.copy(t).multiplyScalar(c).add(e.center).addScaledVector(U,.015),this.meshes[0].setMatrixAt(s,cl.compose(al,ll,ol.set(r?i:-i,i,i))),this.stamp.setXYZ(s,this.clock.value,s*7.31%97,o),this.tint.setXYZ(s,a.tint.r,a.tint.g,a.tint.b),this.soil.setXY(s,a.deep,a.loose),this.meshes[0].instanceMatrix.needsUpdate=this.stamp.needsUpdate=this.tint.needsUpdate=this.soil.needsUpdate=!0,this.next=(s+1)%this.most;for(let e of this.meshes)e.count=Math.max(e.count,s+1);this.last=this.clock.value}}reshape(e){this.picture.value=dc(e),this.next=0,this.last=-1/0;for(let e of this.meshes)e.count=0}update(e){this.clock.value+=e;for(let e of this.meshes)e.visible=this.clock.value-this.last<this.lasts}},dl=110,eu=26,W=(e,t,n)=>({tint:new d(e),deep:t,loose:n}),tu={snow:W(`#ccd4e2`,.05,.6),sand:W(`#d0b8a0`,.034,2.3),salt:W(`#c8c7de`,.035,1.5),mud:W(`#9b939f`,.045,.4),ash:W(`#a199a8`,.04,.8),moon:W(`#b6b6b8`,.045,.3),earth:W(`#958b84`,.045,.5),street:W(`#c4c0bc`,.006,.8)},nu={printFlowers:W(`#5c2541`,1,0),printStars:W(`#544211`,1,0),printPaws:W(`#2f4453`,1,0)},ru=new _,iu=new _;function au(e,t){if(e.waterDepth(t)>-.02||e.lavaDepth(t)>-.15)return null;switch(e.def.kind){case`ice`:return e.iceAmount(t)<.15?`snow`:null;case`swamp`:return`mud`;case`still`:return`ash`;case`volcano`:return e.noise(t,2.9)>.36?`ash`:null;case`moon`:return tt(t)?null:`ash`;case`city`:case`storm`:case`magma`:return null;default:return e.sandAmount(t)>.6?e.def.style===`salt`?`salt`:`sand`:null}}function ou(){let e=(e,t,n)=>new te(new f().absellipse(0,e,t,n,0,Math.PI*2,!1,0),5).rotateX(Math.PI/2);return at([.035,-.03].flatMap(t=>[e(.17,.25+t,.31+t),e(-.35,.2+t,.15+t)]))}function su(e,t,n){let r=e.player;if(r.onRoof)return;let i=(t,i,a)=>{iu.crossVectors(r.heading,r.up).normalize(),n(ru.copy(r.position).addScaledVector(iu,t?-i:i).addScaledVector(r.heading,a).sub(e.world.center).normalize(),t)};if(t.type===`step`&&!t.water)i(t.left,.05,en(r.speed,st(r.speed),e.tuning.astronautSize)/2);else if(t.type===`land`&&!t.water&&t.impact>3)for(let e of[!0,!1])i(e,.08,e?-.03:.03)}function cu({sim:e}){let n=new ul(dl,eu,[`PRESSED`]),r=new ul(dl,eu,[`CHALKED`]),i=null;return{object:new t().add(...n.meshes,...r.meshes),handle(t){let{player:a,world:o}=e;su(e,t,(t,s)=>{let c=au(o,t)??(e.galaxy.belt&&e.isStone(a.world)?`moon`:i&&o.def.kind===`ice`?`snow`:null),l=e.tuning.astronautSize*nc*(i?1.6:1);c?n.leave(o,t,a.heading,s,l,tu[c]):i&&o.waterDepth(t)<=-.02&&o.lavaDepth(t)<=-.15&&r.leave(o,t,a.heading,s,l,nu[i])})},update({dt:t}){let a=e.progress.inSlot(`prints`);if(a!==i){i=a;for(let e of[n,r])e.reshape(i??`boot`)}n.update(e.still?.here?0:t),r.update(t)}}}var lu={deep:`#2c1060`,mid:`#a63ae6`,pale:`#ffc8ff`},uu=`
vec4 strangeMatter( vec3 at, vec3 eye, vec3 up ) {
  vec3 q = at * 0.62;
  q += 0.55 * sin( q.yzx * 1.9 + uTime * vec3( 0.21, 0.17, 0.26 ) );
  q += 0.3 * sin( q.zxy * 3.7 - uTime * vec3( 0.23, 0.31, 0.19 ) );
  q += 0.12 * sin( q.yzx * 8.3 + uTime * 0.6 );
  float fold = sin( q.x * 2.1 + q.y * 1.7 ) + sin( q.y * 2.6 - q.z * 1.9 + 1.3 ) + sin( q.z * 2.3 + q.x * 1.4 + 2.1 );
  float thin = abs( fract( fold * 0.62 ) - 0.5 ) * 2.0;
  float vein = pow( thin, 7.0 );
  float ridge = smoothstep( 0.55, 1.0, thin );
  float edge = pow( 1.0 - max( dot( eye, up ), 0.0 ), 2.0 );
  // A film as thin as light: its colour hangs on how thick it is and on the side it is seen from.
  vec3 film = 0.5 + 0.5 * cos( 6.2832 * ( fold * 0.34 + edge * 0.7 + vec3( 0.0, 0.36, 0.64 ) ) );
  vec3 tint = mix( mix( ${N(`#c22cf0`)}, ${N(`#3f7cff`)}, film.x ), ${N(`#5cf5cf`)}, film.y * film.z * 1.2 );
  vec3 color = mix( ${N(`#0d0626`)}, ${N(`#4a1790`)}, 0.25 + 0.5 * thin );
  color = mix( color, tint, 0.18 * thin + 0.62 * ridge + 0.3 * edge );
  color = mix( color, mix( tint, ${N(`#ffd9ff`)}, 0.6 ), 0.6 * vein );
  return vec4( color, clamp( 0.22 + 0.42 * ridge + 0.5 * vein + 0.25 * edge, 0.0, 1.0 ) );
}
`;function du(e,t,n,r){let i=e.onBeforeCompile,a=e.customProgramCacheKey();return e.onBeforeCompile=(t,a)=>{i.call(e,t,a),Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace(`#include <common>`,`#include <common>
${r.vertexHead??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${r.vertex??``}`),t.fragmentShader=t.fragmentShader.replace(`#include <common>`,`#include <common>
${r.head??``}`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
${r.light??``}`)},e.customProgramCacheKey=()=>`${a}|${t}`,e}var ed=`#3f9dff`,td=`#ff3b2f`,nd=new _,rd=new _,id=class{shells;value;constructor(t){this.shells=t,this.value=t.flatMap(t=>t.def.patches.map(()=>new e(1,1,0,0)))}first(e){return this.shells.slice(0,e).reduce((e,t)=>e+t.def.patches.length,0)}update(e){let t=0;for(let n of this.shells)for(let r=0;r<n.def.patches.length;r++){let i=+(n.pole(r,e)>0),a=n.left(r,e),o=i,s=1;if(a<1.3){let e=1-a/it,t=Math.sin(e*(9+16*e))>.25;o=t?1-i:i,s=t?1.5:.65}this.value[t++].set(o,s,0,0)}}};function ad(e,t){let{dir:n,beside:r}=e.plates[t],i=new _().subVectors(e.plates[r[0]].dir,n);i.addScaledVector(n,-i.dot(n)).normalize();let a=new _().crossVectors(n,i),o=r.map(t=>e.plates[t].dir).map(e=>({d:e,a:Math.atan2(e.dot(a),e.dot(i))})).sort((e,t)=>e.a-t.a),s=o.map(({d:e},t)=>new _().copy(n).add(e).add(o[(t+1)%o.length].d).normalize());return s.flatMap((e,t)=>[e,new _().addVectors(e,s[(t+1)%s.length]).normalize()])}function od(t,r){let i={value:new e(t.center.x,t.center.y,t.center.z,0)},a=[],o=[],s=[],c=[],l=D(77),u=(e,t,n,[r,i],l,u,d,f,p)=>{rd.copy(e).lerp(n,r).normalize(),a.push(rd.x*i,rd.y*i,rd.z*i),nd.copy(n).sub(e).normalize().multiplyScalar(u).addScaledVector(rd,l).normalize(),o.push(nd.x,nd.y,nd.z),s.push(r,d,t,f);let m=p*(d>0?.36:d<0?.13:.16);c.push(m*.95,m*.98,m*1.12)};t.shells.forEach((e,t)=>{let n=r.first(t),{under:i,top:a}=e,o=[{rings:[[0,i],[.4,i]],up:-1,side:0,face:-1},{rings:[[.4,i],[.74,i]],up:-1,side:0,face:-1},{rings:[[.74,i],[.94,i]],up:-1,side:0,face:-1},{rings:[[.94,i],[.975,i+.07]],up:-1,side:1,face:0},{rings:[[.975,i+.07],[.975,a-.05]],up:0,side:1,face:0},{rings:[[.975,a-.05],[.94,a]],up:1,side:1,face:0},{rings:[[.94,a],[.5,a]],up:1,side:0,face:1},{rings:[[.5,a],[0,a]],up:1,side:0,face:1}];e.plates.forEach((t,r)=>{if(t.patch<0)return;let i=ad(e,r),a=.86+.28*l(),s=n+t.patch;for(let e=0;e<i.length;e++){let[n,r]=[i[e],i[(e+1)%i.length]],[c,l]=[e/2,e/2+.5];for(let{rings:[e,i],up:d,side:f,face:p}of o){let o=(e,n,r)=>u(t.dir,n,e,r,d,f,p,s,a);e[0]>0&&(o(n,c,e),o(r,l,e),o(r,l,i)),i[0]>0?(o(n,c,e),o(r,l,i),o(n,c,i)):(o(n,c,e),o(r,l,e),o(r,l,i))}}})});let d=new n;d.setAttribute(`position`,new C(new Float32Array(a),3)),d.setAttribute(`normal`,new C(new Float32Array(o),3)),d.setAttribute(`color`,new C(new Float32Array(c),3)),d.setAttribute(`cell`,new C(new Float32Array(s),4)),d.computeBoundingSphere();let f=O({vertexColors:!0,side:2},{rim:.12,rimColor:`#a8bcff`,seeThrough:!0,surface:null,detail:er(),detailScale:.9,detailStrength:.7}),p=f.onBeforeCompile,m=f.customProgramCacheKey(),h=r.value.length,_=g.on?`( vPole.y > 1.2 ? 0.8 : mix( 0.42, 0.26, vPole.x ) )`:`0.8`;f.onBeforeCompile=(e,t)=>{p.call(f,e,t),Object.assign(e.uniforms,{uTime:y.uTime,uPole:r,uFloor:i}),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec4 cell;
varying vec3 vCell;
flat varying vec4 vPole;
uniform vec4 uPole[ `+h+` ];`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCell = cell.xyz;
vPole = uPole[ int( cell.w + 0.5 ) ];`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;
uniform vec4 uFloor;
varying vec3 vCell;
flat varying vec4 vPole;`).replace(`if ( vViewPosition.z < uHole.z`,`if ( abs( distance( vDetailPos, uFloor.xyz ) - uFloor.w ) > 0.6 && vViewPosition.z < uHole.z`).replace(`#include <emissivemap_fragment>`,`
        #include <emissivemap_fragment>
        float ringAt = vCell.x;
        float below = step( vCell.y, -0.5 );
        float above = step( 0.5, vCell.y );
        float soft = max( fwidth( ringAt ), 0.004 );
        // Panels: a groove round the middle, seams to the corners, and bolts between them.
        float spoke = abs( fract( vCell.z ) - 0.5 );
        float groove = 1.0 - smoothstep( 0.008, 0.008 + soft, abs( ringAt - 0.56 ) );
        float seam = ( 1.0 - smoothstep( 0.012, 0.02 + soft, ( 0.5 - spoke ) * ringAt ) ) * smoothstep( 0.56, 0.57, ringAt );
        float bolt = 1.0 - smoothstep( 0.02, 0.02 + soft, length( vec2( ringAt - 0.68, spoke * ringAt ) ) );
        diffuseColor.rgb *= 1.0 - 0.55 * max( groove, seam ) * ( below + above );
        diffuseColor.rgb *= 1.0 + 0.7 * bolt * ( below + above );
        // Blue draws rings in towards the middle. Red throws broken ones out, so nobody has to tell them apart by colour alone.
        float rim = 1.0 - smoothstep( 0.02, 0.02 + soft * 1.5, abs( ringAt - 0.86 ) );
        float draws = pow( 0.5 + 0.5 * sin( ( ringAt * 3.0 + uTime * 0.55 ) * 6.2832 ), 7.0 ) * 0.65;
        float throws = smoothstep( 0.5, 0.62, fract( ringAt * 3.0 - uTime * 1.5 + 0.5 * abs( spoke - 0.25 ) ) ) * step( 0.1, spoke ) * 0.85;
        float inner = mix( throws, draws, vPole.x ) * ( 1.0 - smoothstep( 0.74, 0.8, ringAt ) ) * below;
        float lit = ( rim * ( below + 0.5 * above ) + inner ${g.on?`* mix( 0.75, 0.4, vPole.x )`:``} + 0.22 * ( 1.0 - below - above ) ) * vPole.y;
        vec3 poleColor = mix( ${N(td)}, ${N(ed)}, vPole.x );
        totalEmissiveRadiance += poleColor * ( lit * ${_} + 0.03 * below * vPole.y ) + vec3( 0.6 ) * pow( min( lit, 1.0 ), 6.0 ) * ${g.on?`0.06`:`0.25`};`)},f.customProgramCacheKey=()=>`${m}|magnet plates ${h}`,ne(f,`lit * 0.3`);let v=new w(d,f);return v.castShadow=v.receiveShadow=!0,v.position.copy(t.center),{mesh:v,floor:i}}function sd(e,t,n){let r=D(31),i=[],a=[],o=new _,s=e.shells.flatMap((e,t)=>e.plates.flatMap(n=>n.patch<0?[]:[{shell:e,n:t,plate:n}]));for(let e=0;e<n&&s.length;e++){let{shell:e,n,plate:c}=s[Math.floor(r()*s.length)];o.set(r()-.5,r()-.5,r()-.5).multiplyScalar(2.6/e.under).add(c.dir).normalize(),i.push(o.x,o.y,o.z,e.under),a.push(r(),.6+.8*r(),t.first(n)+c.patch)}let c=new ue;c.setAttribute(`position`,new C(new Float32Array([-1,0,0,1,0,0,0,1,0,-1,0,0,0,-1,0,1,0,0]),3)),c.setAttribute(`place`,new E(new Float32Array(i),4)),c.setAttribute(`seed`,new E(new Float32Array(a),3)),c.instanceCount=a.length/3;let l=new w(c,new u({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:y.uTime,uPole:t},vertexShader:`
      attribute vec4 place;
      attribute vec3 seed;
      uniform float uTime;
      uniform vec4 uPole[ ${t.value.length} ];
      varying float vLight;
      varying float vBlue;
      void main() {
        vec4 pole = uPole[ int( seed.z + 0.5 ) ];
        vBlue = pole.x;
        float t = fract( uTime * mix( -0.5, 0.22, pole.x ) * seed.y + seed.x );
        // Only the last three metres below the plate, faster and faster.
        float r = place.w - 3.0 * ( 1.0 - t * t );
        vec3 at = place.xyz * r;
        vec4 view = modelViewMatrix * vec4( at, 1.0 );
        vec4 above = modelViewMatrix * vec4( at + place.xyz * 0.1, 1.0 );
        vec2 along = normalize( above.xy - view.xy + 1e-5 );
        view.xy += vec2( -along.y, along.x ) * position.x * 0.013 + along * position.y * ( 0.05 + 0.11 * t );
        vLight = smoothstep( 0.0, 0.3, t ) * ( 1.0 - smoothstep( 0.93, 1.0, t ) ) * smoothstep( 2.0, 4.5, -view.z );
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      varying float vLight;
      varying float vBlue;
      void main() {
        gl_FragColor = vec4( mix( ${N(`#ff8a70`)}, ${N(`#9fd0ff`)}, vBlue ) * vLight * 0.8, 1.0 );
        #include <colorspace_fragment>
      }`}));return l.frustumCulled=!1,l.renderOrder=2,l.position.copy(e.center),l}function cd(e,t,r){let i=[],a=[],o=[],s=[],c=new _(t.y,t.z,t.x).cross(t).normalize(),l=new _().crossVectors(t,c),d=(n,r,i,a)=>{let o=Math.asin(Math.sqrt((e.radius-.2)/n)),s=o+(Math.PI-2*o)*i,u=n*Math.sin(s)**2;return a.copy(t).multiplyScalar(Math.cos(s)*u).addScaledVector(c,Math.sin(s)*Math.cos(r)*u).addScaledVector(l,Math.sin(s)*Math.sin(r)*u)},f=new _,p=new _;for(let e=0;e<r;e++){let t=e%2?19.5:27,n=e/r*Math.PI*2;for(let c=0;c<=44;c++){d(t,n,c/44,f),d(t,n,c/44+.004,p);for(let t of[-1,1])i.push(f.x,f.y,f.z),a.push(p.x,p.y,p.z),o.push(t,c/44,e/r);let l=(e*45+c)*2;c<44&&s.push(l,l+1,l+2,l+1,l+3,l+2)}}let m=new n;m.setAttribute(`position`,new C(new Float32Array(i),3)),m.setAttribute(`next`,new C(new Float32Array(a),3)),m.setAttribute(`line`,new C(new Float32Array(o),3)),m.setIndex(s);let h=new w(m,new u({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:y.uTime},vertexShader:`
      attribute vec3 next;
      attribute vec3 line;
      varying vec3 vLine;
      varying float vNear;
      void main() {
        vLine = line;
        vec4 view = modelViewMatrix * vec4( position, 1.0 );
        vec4 ahead = modelViewMatrix * vec4( next, 1.0 );
        vec2 along = normalize( ahead.xy - view.xy + 1e-6 );
        view.xy += vec2( -along.y, along.x ) * line.x * ( 0.012 + 0.0013 * -view.z );
        vNear = smoothstep( 2.0, 7.0, -view.z );
        gl_Position = projectionMatrix * view;
      }`,fragmentShader:`
      uniform float uTime;
      varying vec3 vLine;
      varying float vNear;
      void main() {
        float across = 1.0 - vLine.x * vLine.x;
        float run = fract( vLine.y * 2.0 - uTime * 0.11 + vLine.z * 7.0 );
        float light = 0.16 + 0.75 * smoothstep( 0.4, 0.9, run ) * ( 1.0 - smoothstep( 0.92, 1.0, run ) );
        vec3 color = mix( ${N(`#ff6a5a`)}, ${N(`#5aa8ff`)}, smoothstep( 0.25, 0.75, vLine.y ) );
        ${g.on?`color = mix( color, vec3( 0.55, 0.6, 0.75 ), 0.8 ); light *= 0.45;`:``}
        gl_FragColor = vec4( color * light * across * vNear * 0.5, 1.0 );
        #include <colorspace_fragment>
      }`}));return h.frustumCulled=!1,h.renderOrder=2,h.position.copy(e.center),h}var ld=new T,ud=new _,G=new _,K=new _,q=new _,dd=new _,ef=new _,tf=new _,nf=new T,rf=new _,af=e=>e*e*(3-2*e),J=(e,t,n)=>new _(e,t,n);function of(){let e=D(19),t=new d(`#8f5f32`),n=new d(`#e8bf78`),r=new _,i=new m,a=[];for(let o=0;o<17;o++){let o=.17+e()*.13;i.setFromUnitVectors(J(0,0,1),x(e,r));let s=new d().copy(t).lerp(n,e());a.push(S(new ae(o,.011,3,11,Math.PI*(1.1+e()*.7)).rotateZ(e()*6).applyQuaternion(i).translate((e()-.5)*.07,(e()-.5)*.07,(e()-.5)*.07),(e,t)=>t.copy(s)))}return j(a)}var sf=class{world;mesh;rings=[];constructor(e,t){this.world=e,this.mesh=new b(of(),O({vertexColors:!0,side:2},{rim:.3,rimColor:`#ffe2b0`}),t),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1;let n=D(41),r=e.colliders.map(t=>({dir:t.position.clone().sub(e.center).normalize(),radius:t.radius+.35}));e.def.pond&&r.push({dir:v(e.def.pond.at),radius:e.def.pond.radius+.3});let i=[];for(let t=0;t<500;t++){let t=x(n,new _),a=J(t.y,t.z,t.x).cross(t).normalize().multiplyScalar(.55+n()*.45),o=Math.sqrt(1-a.lengthSq());a.addScaledVector(t,o);let s=Math.acos(Math.min(1,o)),c=9;for(let n of r)c=Math.min(c,Math.abs(Math.acos(Math.min(1,Math.max(-1,n.dir.dot(t))))-s)*e.radius-n.radius);i.push({pole:t,start:a,room:c})}i.sort((e,t)=>t.room-e.room);for(let e of i){if(this.rings.length===t)break;if(this.rings.some(t=>Math.abs(t.pole.dot(e.pole))>.8))continue;let r=this.rings.length;this.rings.push({...e,speed:(r%2?-1:1)*(.9+n()*.5),phase:n()*6,size:.85+n()*.45,hop:0})}this.mesh.count=this.rings.length}update(e,t,n){let r=this.world;this.rings.forEach((i,a)=>{let o=(t+.75*Math.sin(t*.7+i.phase)+i.phase*5)*i.speed;G.copy(i.start).applyAxisAngle(i.pole,o/r.radius),K.crossVectors(i.pole,G).normalize(),ud.crossVectors(G,K);let s=.27*i.size;q.copy(G).multiplyScalar(r.ground(G)).add(r.center),i.hop=q.distanceTo(n)<.75?Math.min(1,i.hop+e*5):i.hop*Math.exp(-1.6*e);let c=Math.abs(Math.sin(o*1.9))*(.1+.16*(.5+.5*Math.sin(o*.6)))+i.hop*.9;q.sub(r.center).addScaledVector(G,s*.92+c),ld.makeBasis(ud,G,K).multiply(nf.makeRotationX(o/s)).scale(rf.setScalar(i.size)).setPosition(q),this.mesh.setMatrixAt(a,ld)}),this.mesh.instanceMatrix.needsUpdate=!0}};function cf(){let e=new d(`#1fb7a6`),t=new d(`#ffe06a`),n=new d(`#ff7a3c`),r=[J(0,.05,.19),J(0,.06,.15),J(0,.052,.09),J(0,.055,.02),J(0,.052,-.05),J(.01,.035,-.12),J(.035,.02,-.21),J(.02,.014,-.3),J(-.02,.012,-.36)],i=[.018,.04,.032,.046,.04,.024,.015,.009,.003],a=[k(r,7,e=>i[Math.round(e*8)],(r,i,a)=>{let o=Math.round(r*8);return a.copy(e).lerp(n,Math.max(0,(r-.45)/.55)),o%2&&o<7&&a.lerp(t,.7*Math.max(0,-Math.cos(i*2))),a})];for(let t of[-1,1]){a.push(S(new c(.015,6,4).translate(t*.03,.082,.155),`#1c0f2e`));for(let n of[.07,-.035])a.push(k([J(t*.03,.05,n),J(t*.085,.045,n+.02),J(t*.1,.004,n+.035)],4,e=>.013-.004*e,(t,n,r)=>r.copy(e)))}return cn(j(a),e=>e.z<-.05?(e.z+.05)**2*.5:0)}var lf=class{world;mesh;pack=[];constructor(e,t,n){this.world=e;let r=cf(),i=r.getAttribute(`flex`),a=new Float32Array(i.count*4);for(let e=0;e<i.count;e++)a[e*4]=i.getX(e);r.setAttribute(`wave`,new C(a,4)),this.mesh=new b(r,nn({rim:.4},6,0),t),this.mesh.frustumCulled=!1;let o=D(53),s=new _;for(let e=0;e<t;e++){for(let e=0;e<300&&!n(x(o,s),1.7);e++);let t=J(s.y,s.z,s.x).cross(s).normalize();this.pack.push({home:s.clone(),a:t,b:new _().crossVectors(s,t),scare:new _,facing:t.clone(),last:new _,pace:1.8+o()*1.4}),this.mesh.setColorAt(e,new d([`#ffffff`,`#ffd9b0`,`#d6c8ff`][e%3]))}}spot(e,t,n){let r=this.pack[e],i=tr(e+3,t)*Math.PI*2,a=(.25+.75*tr(e+11,t))*1.1;return n.copy(r.a).multiplyScalar(Math.cos(i)*a).addScaledVector(r.b,Math.sin(i)*a)}update(e,t,n){let r=this.world;this.pack.forEach((i,a)=>{let o=t/i.pace+a*.37,s=Math.floor(o);this.spot(a,s,dd),this.spot(a,s+1,ef),dd.lerp(ef,af(Math.min(1,(o-s)/.24))).add(i.scare),G.copy(i.home).addScaledVector(dd,1/r.radius).normalize(),q.copy(G).multiplyScalar(r.ground(G)+.005),tf.copy(q).add(r.center).sub(n);let c=tf.length();c<1.6&&i.scare.addScaledVector(tf.addScaledVector(G,-tf.dot(G)).normalize(),(1.6-c)*9*e),i.scare.multiplyScalar(Math.exp(-.5*e)),i.scare.length()>2&&i.scare.setLength(2),K.subVectors(q,i.last),K.lengthSq()>2e-6&&i.facing.lerp(K.normalize(),Math.min(1,14*e)),i.last.copy(q),K.copy(i.facing).addScaledVector(G,-i.facing.dot(G)).normalize(),ud.crossVectors(G,K),this.mesh.setMatrixAt(a,ld.makeBasis(ud,G,K).scale(rf.setScalar(1.15)).setPosition(q))}),this.mesh.instanceMatrix.needsUpdate=!0}},uf=new m,df=new _(0,1,0),Y=(e,t,n)=>new _(e,t,n);function ep(e,t,n,r){let i=new d(`#1f7a55`),a=new d(`#8fdc7a`),o=new d(`#8a7a4a`),s=e=>.5+.5*Math.cos(e*n);return k(e,n*(r>1?3:2),(e,n)=>{let r=Math.sqrt(Math.max(0,1-Math.max(0,(e-.6)/.4)**2.4))*(.86+.14*Math.min(1,e*4));return t*Math.max(.12,r)*(.84+.16*s(n))},(t,n,r)=>r.copy(i).lerp(a,s(n)**1.4*(.55+.45*t)).lerp(o,e[0].y<.1?Math.max(0,.5-t*4):0))}function tp(e,t,n,r,i){let a=[Y(0,t,i*.2)];for(let r=0;r<=3;r++){let o=r/3*(Math.PI/2);a.push(Y(e*(n-.17+Math.sin(o)*.17),t+.06+(1-Math.cos(o))*.17,i))}for(let o of[.4,.72,.86,.95,1])a.push(Y(e*n,t+.23+o*r,i));return a}function np(e,t,n,r){let i=[];for(let[n,r,a,o]of[[7,1,.45,0],[5,.62,.8,.5]])for(let s=0;s<n;s++){let c=.32*t;i.push(...rn([[0,0,0,0],[-c,a*t*.7,r*t*.6,.7],[0,a*t,r*t,1],[0,0,0,0],[0,a*t,r*t,1],[c,a*t*.7,r*t*.6,.7]],(s+o)/n*Math.PI*2,e.x,e.y,e.z))}return[A(i,n,r),S(new c(t*.3,6,4).translate(e.x,e.y+t*.3,e.z),`#ffd23f`)]}var rp=()=>O({vertexColors:!0,side:2},{rim:.35,rimColor:`#fff0b0`,seeThrough:!0,upNormal:!0}),ip={sink:.06,shape:e=>{let t=[0,.12,.35,.6,.76,.84,.91,.96,1].map(e=>Y(Math.sin(e*2.4)*.03,e*2.25,0)),n=[ep(t,.27,9,e),ep(tp(1,.82,.55,.62,.02),.15,7,e),ep(tp(-1,1.12,.5,.42,-.04),.135,7,e)];if(n.push(...np(Y(t[8].x,2.24,0),.17,`#f5175f`,`#ff9cc4`),...np(Y(.55,1.66,.02),.12,`#f5175f`,`#ff9cc4`)),e>1){let e=new p(.012,.07,3,1,!0).translate(0,.03,0),t=new _;for(let r=0;r<9;r++)for(let i=0;i<6;i++){let a=r/9*Math.PI*2,o=.28+i*.27+r%2*.13;t.set(Math.cos(a),0,-Math.sin(a));let s=e.clone();s.applyQuaternion(uf.setFromUnitVectors(df,t)).translate(t.x*.262+Math.sin(o/2.25*2.4)*.03,o,t.z*.262),n.push(S(s,`#fff3cf`))}}return j(n)},material:rp,colors:()=>[`#ffffff`,`#eaffd8`,`#fff6d0`]},ap={sink:.05,shape:e=>{let t=[];for(let[n,r,i,a,o]of[[0,-.02,.3,.56,11],[.35,.16,.18,.32,9],[-.3,.22,.14,.23,8]]){let s=new d(`#2a7f5e`),c=new d(`#b2e56b`),l=new d(`#fff0c0`),u=[0,.18,.4,.62,.8,.93,1];t.push(k(u.map(e=>Y(n,e*a,r)),o*(e>1?4:2),(e,t)=>{let n=u[Math.round(e*(u.length-1))];return i*(.35+.65*Math.sqrt(Math.max(0,1-(n*1.75-.8)**2)))*(.82+.18*Math.cos(t*o))},(e,t,n)=>n.copy(s).lerp(c,(.5+.5*Math.cos(t*o))*(.5+.5*e)).lerp(l,Math.cos(t*o)>.95?.6:0)));let f=i>.2?5:i>.15?3:1;for(let e=0;e<f;e++){let o=e/f*Math.PI*2,s=f>1?i*.36:0;t.push(...np(Y(n+Math.cos(o)*s,+a,r+Math.sin(o)*s),.1,e%2?`#ff5a1f`:`#f5175f`,e%2?`#ffc04a`:`#ff86a8`))}}let n=D(8),r=[];for(let e=0;e<16;e++){let e=.22+n()*.24,t=.1+n()*.16,i=n()*6.3,a=Math.cos(i)*(.3+n()*.16),o=Math.sin(i)*(.3+n()*.16);r.push(...rn([[-.018,0,0,0],[.018,0,0,0],[0,e,t,1]],n()*6.3,a,0,o))}return t.push(A(r,`#b98a3e`,`#ffe59a`)),j(t)},material:rp,colors:()=>[`#ffffff`,`#f4ffe4`]},op={sink:.08,shape:()=>{let e=D(15),t=[[0,.56,`#b8503a`],[.12,.54,`#d9683f`],[.14,.6,`#ffc98a`],[.23,.57,`#f2a062`],[.25,.47,`#a8432f`],[.36,.45,`#cf5b3c`],[.38,.52,`#ffd9a0`],[.47,.49,`#f5ae6e`],[.49,.38,`#b84c38`],[.6,.35,`#de7446`],[.62,.41,`#ffe0ae`],[.7,.34,`#ffcf94`]],r=(r,i,a,o,s)=>{let c=Array.from({length:11},()=>.84+e()*.26),l=new n,u=[],f=[],p=new d,m=(e,n)=>{let[s,l]=t[e],u=n%11/11*Math.PI*2,d=c[n%11]*(1+.05*Math.sin(e*1.7+n*2.3));return[r+Math.cos(u)*l*a*d,s*o+.02*Math.sin(n*1.9),i-Math.sin(u)*l*a*d]},h=(t,n)=>{p.set(n).multiplyScalar(.93+e()*.14);for(let e of t)u.push(...e),p.toArray(f,f.length)};for(let e=0;e<s-1;e++)for(let n=0;n<11;n++)h([m(e,n),m(e,n+1),m(e+1,n)],t[e+1][2]),h([m(e,n+1),m(e+1,n+1),m(e+1,n)],t[e+1][2]);let g=s-1;for(let e=0;e<11;e++)h([m(g,e),m(g,e+1),[r,t[g][0]*o+.03,i]],`#ffdca8`);return l.setAttribute(`position`,new C(new Float32Array(u),3)),l.setAttribute(`color`,new C(new Float32Array(f),3)),l.computeVertexNormals(),l};return j([r(0,0,.86,1.05,12),r(.4,.22,.44,.72,8)])},material:()=>O({vertexColors:!0},{rim:.3,rimColor:`#ffe2b0`,seeThrough:!0,detail:er(),detailScale:.9,detailStrength:.6}),colors:()=>[`#ffffff`,`#fff0e0`,`#ffe6e0`]};function sp(e){let t=new d(`#7d5236`),n=new d(`#d09a63`),r=Array.from({length:11},(e,t)=>{let n=t/10;return Y(0,n*1.95,.62*n*n)}),i=r[10],a=[k(r,7,e=>(.105-.04*e)*(Math.round(e*10)%2?1.12:.92),(e,r,i)=>i.copy(t).lerp(n,(Math.round(e*10)%2?.55:0)+e*.45))],o=[];for(let t=0;t<9;t++)o.push(...rn(dt(1.02+.16*Math.sin(t*2.4),.2,.62+t%3*.2,1.12+t%2*.12,e,.6),t/9*Math.PI*2+.2,i.x,i.y-.02,i.z));a.push(A(o,`#1c7f4e`,`#a5e85a`));for(let e=0;e<3;e++)a.push(S(new c(.075,7,5).translate(Math.cos(e*2.1)*.1,i.y-.08,i.z+Math.sin(e*2.1)*.1),`#8a5230`));return j(a)}var cp=(e,t,n)=>new _(e,t,n);function lp(e,t){let n=new d(`#fff1da`),i=new d(`#e5483f`),a=new d(`#8f9bb8`),o=new d(`#b0603a`),s=e*.92,l=[[-.35,.92,i],[.1,1,i],[.22,1.01,i],[.23,1.01,n],[.5,1,n],[.51,.97,a],[.54,.97,a],[.55,1,n],[.8,.96,n],[.81,1,a],[.86,1,a],[.87,.92,a],[1,.86,a]],u=[k(l.map(([e])=>cp(0,e*t,0)),20,e=>s*l[Math.round(e*12)][1],(e,t,n)=>n.copy(l[Math.round(e*12)][2]).lerp(o,.42*Math.max(0,Math.sin(t*5+Math.sin(t*3)*2))**3*(1.1-e)),!1)];u.push(S(new r(s*.86,s*.86,.02,16).translate(0,t-.01,0),`#5d6786`)),u.push(S(new ae(s*.8,.035,5,18).rotateX(Math.PI/2).translate(0,t,0),`#c4cde2`));for(let e=0;e<3;e++){let n=e/3*Math.PI*2;u.push(S(new r(s*.26,s*.2,.06,9).translate(Math.cos(n)*s*.42,t,Math.sin(n)*s*.42),(e,t)=>t.set(Math.hypot(e.x-Math.cos(n)*s*.42,e.z-Math.sin(n)*s*.42)<.02?`#ff9a3c`:`#3a3f5c`)))}for(let e=0;e<3;e++){let n=[],r=[[s*.9,.42],[s*1.55,.86],[s*1.62,1.16],[s*.86,.98]],i=.035,a=(e,n)=>[n*(e===0||e===3?i:i*.4),r[e][1]*t,r[e][0],e===1||e===2?1:.3];for(let e of[-1,1])n.push(a(0,e),a(1,e),a(2,e),a(0,e),a(2,e),a(3,e));for(let e=0;e<3;e++)n.push(a(e,-1),a(e+1,-1),a(e+1,1),a(e,-1),a(e+1,1),a(e,1));u.push(A(rn(n,e/3*Math.PI*2+.5),`#c23340`,`#ff6a55`))}for(let e of[1.55,3.64,5.74]){let n=(n,r)=>n.translate(0,t*.67,s*r).rotateY(e);u.push(S(n(new ae(.15,.035,6,14),.985),`#ffc93c`),S(n(new c(.14,10,6).scale(1,1,.35),.97),(e,n)=>n.set(e.y>t*.7?`#a8f0ff`:`#2a6fb8`)))}return u.push(S(new r(.2,.22,.05,10).rotateX(.5).translate(.35,.03,s+.42),`#d9d3e4`),S(new h(.16,.03,.04).rotateX(.5).translate(.35,.07,s+.42),`#8f9bb8`)),j(u)}function up(){let e=new d(`#fff6e2`),t=new d(`#d8b98c`),n=(n,r,i)=>i.copy(t).lerp(e,Math.min(1,1.5-n*1.3)),i=[];for(let e=0;e<6;e++){let t=[.7,.92,1,.94,.78,.56][e];for(let r of[-1,1]){let a=[0,.2,.4,.6,.8,1].map(n=>cp(r*.42*Math.sin(n*2.2)*t,.42-.44*(1-Math.cos(n*1.75)),e*.24-.5-n*.08));i.push(k(a,5,e=>.036*(1-.45*e),n))}}for(let e=0;e<13;e++){let t=e*.13-.62,n=1-Math.max(0,e-6)*.09,a=.43-Math.max(0,t-.2)**1.6*.42;i.push(S(new c(.055*n,6,4).scale(1,.8,1.1).translate(0,a,t),`#ffefd2`)),i.push(S(new r(.004,.022*n,.1*n,4,1,!0).translate(0,a+.07*n,t),`#fff6e2`))}let a=[S(new c(.2,10,7).scale(1,.8,1).translate(0,.14,0),`#fff3dc`),S(new c(.13,9,6).scale(1,.65,1.5).translate(0,.08,-.24),`#ffeccb`),...[-1,1].flatMap(n=>[S(new c(.06,7,5).scale(.8,1,1).translate(n*.115,.17,-.13),`#3b2438`),S(new c(.016,5,4).translate(n*.045,.12,-.415),`#3b2438`),k([cp(n*.14,.24,.02),cp(n*.25,.33,.06),cp(n*.33,.36,-.02),cp(n*.37,.34,-.14)],5,e=>.04*(1-e*.8),(n,r,i)=>i.copy(t).lerp(e,n))])];for(let e of a)i.push(e.rotateY(.35).translate(.08,0,-.98));return j(i)}function dp(){let e=[],t=(t,n,r,i,a,o)=>{e.push(S(new c(.15*i,9,6).scale(1,1.25,.28).translate(0,.16*i,0).rotateZ(o).rotateY(a).translate(t,n,r),(e,t)=>t.set(`#2f8f62`).lerp(new d(`#a6e27a`),Math.min(1,Math.max(0,e.y/.5)))));for(let s of[-.6,0,.6])e.push(S(new c(.026*i,5,4).scale(1,1.5,1).translate(Math.sin(s)*.15*i,(.16+.19*Math.cos(s))*i,0).rotateZ(o).rotateY(a).translate(t,n,r),s?`#ff4f6d`:`#ff8a5c`))};return t(0,-.02,0,1,.2,0),t(-.09,.22,0,.72,.5,.6),t(.09,.2,.01,.8,0,-.55),t(.17,-.03,.14,.7,1.1,-.2),j(e)}function em(){let e=D(6),t=[];for(let n=0;n<9;n++)t.push(...rn([[-.016,0,0,0],[.016,0,0,0],[0,.2+e()*.16,.06+e()*.14,1]],n/9*6.3,(e()-.5)*.1,0,(e()-.5)*.1));return A(t,`#b07a34`,`#ffe39a`)}var tm=Math.PI*2,nm=e=>Math.min(1,Math.max(0,e)),rm=(e,t,n)=>{let r=nm((n-e)/(t-e));return r*r*(3-2*r)},X=(e,t,n)=>new _(e,t,n),im=new d,am=new d,om=new d;function sm(e,t,n){let r=e.getAttribute(`color`);im.set(t),am.set(n);for(let e=0;e<r.count;e++){let t=.25*r.getX(e)+.6*r.getY(e)+.15*r.getZ(e);om.copy(im).lerp(am,nm(Math.sqrt(t))),r.setXYZ(e,om.r,om.g,om.b)}return e}function cm(e,t,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey();e.onBeforeCompile=(t,i)=>{r.call(e,t,i),n(t)},e.customProgramCacheKey=()=>`${i}|${t}`}var lm=15,um=.46,dm=.52,eh=2.35,th=6.5,nh=[24,40],rh=1.75,Z=new _,Q=new _,ih=class{world;joints={value:Array.from({length:lm},()=>new e(0,0,0,0))};shown={value:0};state=`away`;clock=0;wait=5;out=0;head=new _(0,1,0);heading=new _(1,0,0);trail=[];puff=0;side=1;rand=D(83);constructor(e){this.world=e}dress(e){cm(e,`long one`,e=>{Object.assign(e.uniforms,{uJoints:this.joints,uLong:this.shown});let t=`
        uniform vec4 uJoints[ ${lm} ];
        uniform float uLong;
        // How high the sand stands over it at p, and which way it falls off from there.
        vec4 longAt( vec3 p ) {
          float high = 0.0;
          vec3 fall = vec3( 0.0 );
          for ( int i = 1; i < ${lm}; i++ ) {
            vec3 a = uJoints[ i - 1 ].xyz, b = uJoints[ i ].xyz - a;
            float t = clamp( dot( p - a, b ) / max( dot( b, b ), 1e-4 ), 0.0, 1.0 );
            float r = mix( uJoints[ i - 1 ].w, uJoints[ i ].w, t );
            vec3 off = p - a - b * t;
            float s = length( off ) / max( r * 1.5, 1e-3 );
            if ( s >= 1.0 ) continue;
            float h = r * 0.72 * ( 1.0 - s * s * ( 3.0 - 2.0 * s ) );
            if ( h > high ) {
              high = h;
              fall = normalize( off + 1e-5 ) * 2.0 * s * ( 1.0 - s );
            }
          }
          return vec4( fall, high );
        }`;e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vSand;
${t}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSand = position;
if ( uLong > 0.0 ) transformed += normalize( position ) * longAt( position ).w;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vSand;
${t}`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
          if ( uLong > 0.0 ) {
            vec4 back = longAt( vSand );
            if ( back.w > 0.0 ) {
              // Loose sand slides off it in thin lines.
              float lines = sin( dot( vSand, vec3( 9.0, 7.0, 8.0 ) ) * 3.0 + back.w * 60.0 );
              normal = normalize( normal + ( viewMatrix * vec4( back.xyz * ( 1.0 + 0.16 * lines ), 0.0 ) ).xyz );
              nonPerturbedNormal = normal;
            }
          }`)})}get here(){return this.shown.value>0}turn(e,t){Z.copy(e).addScaledVector(this.head,-e.dot(this.head)).normalize(),this.heading.lerp(Z,t).addScaledVector(this.head,-this.heading.dot(this.head)).normalize()}update(e,t,n,r,i){let{world:a,head:o}=this,s=e.player,c=e.world===a&&s.state!==`drift`&&!s.charged&&!e.bosses.some(t=>e.worlds[t.world]===a&&t.fight.active);if(this.clock+=t,this.state===`away`){if(!c||s.state!==`ground`||(this.wait-=t)>0||(this.side=this.rand()<.5?-1:1,Q.copy(s.heading).applyAxisAngle(s.up,this.side*(.35+.3*this.rand())),o.copy(s.up).multiplyScalar(Math.cos(6.6/a.radius)).addScaledVector(Q,Math.sin(6.6/a.radius)).normalize(),a.waterDepth(o)>-.1))return;this.heading.crossVectors(o,s.up).cross(o).normalize(),this.trail=[o.clone(),o.clone().addScaledVector(this.heading,-6.9/a.radius).normalize()],this.state=`comes`,this.clock=0}let l=a.arc(o,s.up),u=Math.max(rh,Math.min(3.6,s.speed*.85)),d=1;this.state===`comes`?(u=Math.min(u,.5+Math.max(0,l-eh)*1.1),this.turn(s.up,1-Math.exp(-2.2*t)),l<2.4?this.enter(`round`):this.clock>14&&this.enter(`goes`)):this.state===`round`?(Q.crossVectors(s.up,o).normalize().multiplyScalar(this.side),Z.copy(s.up).addScaledVector(o,-s.up.dot(o)).normalize(),this.turn(Q.addScaledVector(Z,(l-eh)*1.4),1-Math.exp(-4*t)),u=Math.min(u,1.15),(this.clock>th||l>4.35)&&this.enter(`goes`)):(Q.crossVectors(s.up,o).normalize().multiplyScalar(this.side).addScaledVector(s.up,-.6),this.turn(Q,1-Math.exp(-1.6*t)),d=this.clock>1.6?0:1,u=rh*Math.min(1,this.clock)),(!c||l<1.4500000000000002)&&(this.state!==`goes`&&this.enter(`goes`),this.clock=Math.max(this.clock,2),d=0),this.out+=(d-this.out)*(1-Math.exp(-(d?1.1:l<eh?4:1.3)*t));let f=u>.05?Math.cos(n*1.9)*(this.state===`round`?.4:.62):0;if(Z.copy(this.heading).applyAxisAngle(o,f),o.addScaledVector(Z,u*t/a.radius).normalize(),this.heading.addScaledVector(o,-this.heading.dot(o)).normalize(),a.arc(o,this.trail[0])>.12&&this.trail.unshift(o.clone()),this.trail.length>90&&(this.trail.length=90),this.lay(n),this.state===`goes`&&this.out<.02)this.state=`away`,this.shown.value=0,this.wait=nh[0]+(nh[1]-nh[0])*this.rand();else if(u>.2&&this.out>.3&&(this.puff-=t)<=0){this.puff=.16;let e=this.joints.value[1+Math.floor(this.rand()*6)];Q.set(e.x,e.y,e.z).normalize(),Z.crossVectors(Q,this.heading).multiplyScalar(this.rand()<.5?-.7:.7).addScaledVector(Q,.7),r.emit(Q.multiplyScalar(a.ground(Q)+.3).add(a.center),Z,{size:.045,life:.8,color:i,drag:1.6})}}enter(e){this.state=e,this.clock=0}lay(e){let{world:t,trail:n}=this,r=0,i=0,a=Z.copy(this.head);this.joints.value.forEach((o,s)=>{if(s){let e=um;for(;r<n.length;){let i=t.arc(a,n[r]);if(i>e){a.lerp(n[r],e/i).normalize();break}e-=i,a.copy(n[r++])}i+=um}let c=i/(14*um),l=dm*(.8+.28*Math.sin(Math.min(1,c*2.2)*Math.PI))*Math.sqrt(1-c**3)*(1+.1*Math.sin(e*1.6-s*.9)),u=Math.min(1,Math.max(0,(-t.waterDepth(a)-.05)*4));o.set(a.x,a.y,a.z,0).multiplyScalar(t.ground(a)),o.w=Math.max(0,l*this.out*u)}),this.shown.value=+(this.out>.01)}},ah=new d,oh=new _(0,1,0),sh={grass:`#4a4c48`,grassDark:`#2c2f30`,grassHigh:`#6a6a62`,sand:`#918c84`,pondBed:`#0f1517`,waterShallow:`#1c2b2f`,waterDeep:`#04090b`,foliage:[`#2c3432`,`#333a36`,`#272e2e`],rock:`#4f4b4a`,flowers:[`#8a8880`,`#77746c`,`#9a958a`]},ch=new _(.35,.85,-.4).normalize(),lh=new _(0,0,1).cross(ch).normalize(),uh=new _().crossVectors(ch,lh),dh=e=>`vec3( ${e.toArray().map(e=>e.toFixed(5)).join(`, `)} )`;function eg(e){cm(e,`crests`,e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vCrest;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vCrest = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vCrest;`).replace(`#include <normal_fragment_begin>`,`#include <normal_fragment_begin>
      {
        vec3 q = normalize( vCrest );
        float up = dot( q, ${dh(ch)} ), a = atan( dot( q, ${dh(uh)} ), dot( q, ${dh(lh)} ) );
        // Whole numbers of waves round the world, bent so that no two run alike.
        float bent = 1.5 * sin( up * 5.0 + 1.3 * sin( a * 2.0 ) ) + 0.7 * sin( up * 11.0 + a * 3.0 );
        float turn = a * 9.0 + bent, wave = turn / 6.2831853;
        float s = fract( wave ), soft = clamp( fwidth( turn ) / 6.2831853, 0.004, 0.2 );
        float broad = ( 1.0 - smoothstep( 0.72, 0.95, abs( up ) ) ) * smoothstep( -0.55, 0.35, sin( a * 4.0 + up * 6.0 ) + 0.5 * sin( up * 9.0 - a * 2.0 ) );
        float lee = smoothstep( 0.80 - soft, 0.80 + soft, s ) * ( 1.0 - smoothstep( 1.0 - 2.0 * soft, 1.0, s ) );
        vec3 along = normalize( cross( ${dh(ch)}, q ) );
        normal = normalize( normal + ( viewMatrix * vec4( along * broad * mix( -0.22 * smoothstep( 0.0, 0.5, s ), 0.85, lee ), 0.0 ) ).xyz );
        nonPerturbedNormal = normal;
        float edge = exp( -pow( ( s - 0.80 ) / ( 0.012 + soft ), 2.0 ) );
        diffuseColor.rgb *= mix( 1.0, 0.5, lee * broad ) * ( 1.0 + 0.9 * edge * broad );
      }`)})}var tg=new WeakMap,ng=e=>{let t=tg.get(e.center);return t||tg.set(e.center,t=new ih(e)),t},rg=(e,t,n)=>n.set(`#1d2322`).lerp(ah.set(`#6b7269`),nm(.12+.4*Math.max(0,Math.cos(t*7))**2+.28*e)),ig={rim:.35,seeThrough:!0,surface:null,own:.12,body:.17},$=new _,ag=new _,og={air:{deep:`#080b0d`,mist:`#333c3f`,glow:`#e6dac0`},palette:sh,grass:.5,flowers:0,groundStyle:()=>({detail:dn(),detailScale:.42,detailStrength:.6,body:.42,own:.1}),paintGround:void 0,ground:(e,t,n)=>{eg(n),ng(e).dress(n)},tree:{shape:function(e){let t=e>1,n=t?14:7,r=[k([X(0,-.1,0),X(.02,.5,0),X(-.03,1.2,.02),X(.03,1.9,0),X(.1,2.32,.02),X(.15,2.5,.03)],n,(e,t)=>(.2-.05*e-.09*Math.max(0,e-.8)*5)*(.84+.16*Math.cos(t*7)),rg)],i=[],a=(e,n,a,o,s,c)=>{let[l,u]=[Math.cos(e),Math.sin(e)],d=[X(0,n,0),X(l*a*.6,n-.05,u*a*.6),X(l*a,n+.14,u*a),X(l*(a+.05),n+o*.55,u*(a+.05)),X(l*(a-s*.35),n+o,u*(a-s*.35)),X(l*(a-s),n+o+.16,u*(a-s))];r.push(k(d,t?8:5,e=>c*(1-.72*e*e),rg));for(let e=1;e<6;e++){let t=d[Math.min(5,e)];for(let e of[-1,1])i.push([t.x,t.y,t.z,.4],[t.x,t.y+.02,t.z,.4],[t.x-u*e*.16,t.y+.07,t.z+l*e*.16,1])}};a(.1,.95,.42,.95,.12,.1),a(3.3,1.25,.36,.86,-.1,.09),a(1.9,1.55,.24,.62,.1,.065),a(4.5,.72,.3,.5,-.14,.06),r.push(k([X(0,1.62,0),X(.2,1.68,-.18),X(.34,1.5,-.3),X(.36,1.05,-.33)],t?6:4,e=>.06-.035*e,rg));for(let e=0;e<(t?26:12);e++){let n=e*2.4,r=.25+e/26*(t?2.1:4.4),[a,o]=[Math.cos(n),Math.sin(n)];i.push([a*.15,r,o*.15,.4],[a*.15,r+.025,o*.15,.4],[a*.32,r+.05,o*.32,1])}return r.push(A(i,`#4a4f49`,`#a7a898`)),j(r)},sink:.06,material:()=>O({vertexColors:!0,side:2},ig)},bush:{shape:function(e){let t=e>1,n=D(14),r=[],i=[];for(let e=0;e<(t?13:8);e++){let t=e*2.4,[a,o]=[Math.cos(t),Math.sin(t)],s=.42+n()*.5,c=.2+n()*.3,l=X(a*c+.5*s,s,o*c);r.push(k([X(a*.05,-.05,o*.05),X(a*c*.8,s*.55,o*c*.8),l],3,e=>.026*(1-.8*e),rg));for(let e=0;e<4;e++){let n=.45+e*.17,r=X(a*c*.8,s*.55,o*c*.8).lerp(l,nm(n*1.6-.6)),u=t+(e%2?1.2:-1.2);i.push([r.x,r.y-.012,r.z,0],[r.x,r.y+.012,r.z,0],[r.x+Math.cos(u)*.2+.1,r.y+.15,r.z+Math.sin(u)*.2,.7])}}return r.push(A(i,`#1b2020`,`#5d6158`)),j(r)},sink:.04,material:()=>O({vertexColors:!0,side:2},{...ig,sway:.03,swayHeight:.8})},rock:{shape:function(e){let t=e>1,n=(e,n,i,a,o,s,c)=>{let l=new r(1,1,1,t?10:7,t?8:5),u=l.getAttribute(`position`);for(let t=0;t<u.count;t++){let r=u.getY(t)+.5,a=Math.atan2(u.getZ(t),u.getX(t)),o=Math.hypot(u.getX(t),u.getZ(t)),s=o*(1-.16*(.5+.5*Math.sin(r*23+c+.6*Math.sin(a*2)))-.72*r**1.7)*(1+.07*Math.sin(a*3+c));u.setXYZ(t,Math.cos(a)*s*e+.42*r*r*n,r*n*(1-.2*Math.max(0,-Math.cos(a))*o)-.06,Math.sin(a)*s*i)}return l.computeVertexNormals(),S(l.rotateY(a).translate(o,0,s),(e,t)=>t.set(`#262523`).lerp(ah.set(`#77716a`),nm(.15+.3*e.y+.4*(.5+.5*Math.sin(e.y/n*23+c)))))};return j([n(.56,1.25,.2,.2,-.2,0,0),n(.42,.85,.15,.45,0,.27,2),n(.36,.55,.16,-.05,.05,-.27,4)])},sink:.08,material:()=>O({vertexColors:!0,flatShading:!0},{...ig,body:.24})},decor:function(e,n,r,a){let o=new t,s=D(61),c=e.def.pond,l=v(c.at),u=e.def.orbs.map(e=>v(e.at)),d=v(e.def.spawn),f=[],p=(t,n)=>e.sandAmount(t)<.9||e.arc(t,l)<c.radius*1.7?!1:(ag.copy(t).multiplyScalar(e.ground(t)).add(e.center),e.colliders.every(e=>e.position.distanceTo(ag)>e.radius+n)&&u.every(n=>e.arc(n,t)>.8)&&f.every(r=>e.arc(r,t)>n)),h=new tn(e);for(let t of e.towers)h.add(sm(lp(t.radius,t.height),`#141618`,`#9a948a`),t.dir,.9,1,{tilt:.07});let g=sm(sp(a.bloom?9:6),`#101514`,`#525a50`),ee=new m;for(let t of e.def.rocks){if(v(t.at,$),e.arc($,l)>c.radius*1.7)continue;let n=ag.copy(l).addScaledVector($,-l.dot($)).normalize(),r=new _(0,0,1).applyQuaternion(ee.setFromUnitVectors(oh,$)),i=Math.atan2(new _().crossVectors(r,n).dot($),r.dot(n));h.add(g,$,i+(s()-.5)*.8,1.05+s()*.35,{sink:.05,tall:1.25})}on(e,h,{reeds:13,lilies:0});let te=0,ne=new _;for(let t=0;t<400;t++){if(x(s,$),$.y<-.2||!p($,.9))continue;ag.copy($).multiplyScalar(e.radius).add(e.center);let t=Math.min(...e.colliders.map(e=>e.position.distanceTo(ag)-e.radius),...u.map(t=>e.arc(t,$)),e.arc(d,$)-1);t>te&&(te=t,ne.copy($))}te&&(h.add(sm(up(),`#3d3a36`,`#d8d2c4`),ne,.7,1.15,{sink:.04}),f.push(ne));let re=sm(dp(),`#161b1a`,`#4d544c`),ie=v(i.hole),ae=sm(em(),`#24211d`,`#8a8474`);for(let t=0,n=0;t<40&&n<900;n++){if(x(s,$),!p($,t<6?1:.3))continue;let[n,r]=[s()*6.3,.8+s()*.6];e.arc($,ie)>i.radius+.5&&h.add(t<6?re:ae,$,n,r,{sink:.02}),t++<6&&f.push($.clone())}let oe=h.build({seeThrough:!0,own:.2,body:.2,upNormal:!1,rim:.4});oe.castShadow=!0;let y=new sf(e,3),b=new lf(e,3,p),se=new an(e,{kind:`sand`,count:a.bloom?260:150,colors:[`#8d8a83`,`#a59f92`,`#6f7072`],size:1.25,height:.42,path:3.8,life:3.4,pole:ch},t=>e.sandAmount(t)>.8&&e.arc(t,l)>c.radius*1.6);oe.position.copy(e.center),o.add(oe);for(let t of[y.mesh,b.mesh,se.points])t.position.copy(e.center),o.add(t);let ce=ng(e);return{group:o,update({sim:e,active:t,gap:n,dt:r,time:i,player:a,particles:o}){y.mesh.visible=b.mesh.visible=se.points.visible=t,oe.castShadow=t,oe.visible=n<28,(t||ce.here)&&ce.update(e,r,i,o,sh.sand),t&&(y.update(r,i,a),b.update(r,i,a))}}}},sg=new Map,cg=0;function lg(e,t=1){sg.set(e,Math.max(sg.get(e)??0,t))}function ug(e){cg=Math.max(cg,Math.min(1,e))}function dg(){let e={heard:[...sg],murmur:cg};return sg.clear(),cg=0,e}export{du as A,os as B,td as C,od as D,cd as E,nc as F,uo as G,oo as H,ul as I,es as J,lo as K,ds as L,cu as M,ou as N,lu as O,su as P,ec as R,ed as S,sd as T,so as U,ls as V,ns as W,ao as X,da as Y,sp as _,og as a,lf as b,sm as c,rm as d,up as f,ap as g,lp as h,sh as i,tu as j,uu as k,nm as l,em as m,ug as n,tm as o,dp as p,ts as q,dg as r,X as s,lg as t,cm as u,ip as v,id as w,sf as x,op as y,ss as z};