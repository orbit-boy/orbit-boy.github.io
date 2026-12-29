import{Ah as e,Ch as t,Dm as n,Em as r,Hh as i,Nh as a,Nm as o,Om as s,Vh as c,Xm as l,Yh as u,_t as d,dh as f,em as p,fh as m,gt as h,jh as g,vt as _,zh as v}from"./ship-lkgujmZA.js";var y={base:[`#0c0a2a`,`#15103f`,`#090720`],clouds:[[120,70,220],[40,150,220],[230,80,170],[60,200,190]],far:[`#ff8a5c`,`#5cc9ff`],ring:`#ffd9a8`};function b(e){let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`),r=n.createLinearGradient(0,0,0,512);e.base.forEach((e,t)=>r.addColorStop(t/2,e)),n.fillStyle=r,n.fillRect(0,0,1024,512);let i=p(42),a=e.clouds.map(e=>`rgba(${e.join(`,`)},`);n.globalCompositeOperation=`lighter`;for(let e=0;e<46;e++){let e=i()*1024,t=120+i()*272,r=60+i()*150,o=a[Math.floor(i()*a.length)],s=.05+i()*.07;for(let i of[-1024,0,1024]){let a=n.createRadialGradient(e+i,t,0,e+i,t,r);a.addColorStop(0,`${o}${s})`),a.addColorStop(1,`${o}0)`),n.fillStyle=a,n.fillRect(e+i-r,t-r,r*2,r*2)}}let o=new s(t);return o.colorSpace=g,o}function x(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=t.createRadialGradient(128,128,0,128,128,128);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.1,`rgba(255,246,214,1)`),n.addColorStop(.16,`rgba(255,214,130,0.55)`),n.addColorStop(.45,`rgba(255,170,90,0.12)`),n.addColorStop(1,`rgba(255,150,80,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new s(e);return r.colorSpace=g,r}function S(s,g,S=y){let C=new l,w=new f(new v(500,32,16),new m({map:b(S),side:1,depthWrite:!1,fog:!1}));w.renderOrder=-3,C.add(w);let T=p(11),E=new Float32Array(g*3),D=new Float32Array(g*3),O=new u;for(let e=0;e<g;e++)h(T,O).multiplyScalar(460).toArray(E,e*3),D[e*3]=1+T()*T()*3.2,D[e*3+1]=T()*6.3,D[e*3+2]=T();let k=new n;k.setAttribute(`position`,new r(E,3)),k.setAttribute(`look`,new r(D,3));let A=new t(k,new a({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:d.uTime,uScale:{value:1},uShown:{value:1}},vertexShader:`
        attribute vec3 look;
        uniform float uTime;
        uniform float uScale, uShown;
        varying vec3 vColor;
        void main() {
          float twinkle = 0.75 + 0.25 * sin( uTime * ( 1.0 + look.z * 2.5 ) + look.y );
          vColor = mix( vec3( 1.0, 0.86, 0.72 ), vec3( 0.72, 0.86, 1.0 ), look.z ) * twinkle;
          // Only a share of them is seen where there is mist. Which ones has nothing to do with their size or colour.
          bool shown = fract( look.y * 7.13 + look.z * 3.7 ) < uShown;
          gl_PointSize = look.x * uScale * twinkle;
          // Those that are not go out of the picture: a point without any size is still drawn as one pixel.
          gl_Position = shown ? projectionMatrix * modelViewMatrix * vec4( position, 1.0 ) : vec4( 0.0, 0.0, 2.0, 1.0 );
        }`,fragmentShader:`
        varying vec3 vColor;
        void main() {
          float d = length( gl_PointCoord - 0.5 );
          gl_FragColor = vec4( vColor * smoothstep( 0.5, 0.05, d ), 1.0 );
          #include <colorspace_fragment>
        }`}));A.frustumCulled=!1,A.renderOrder=-2,A.name=`stars`,C.add(A);let j=new c(new i({map:x(),blending:2,depthWrite:!1,transparent:!0}));j.position.copy(s).multiplyScalar(420),j.scale.setScalar(230),j.renderOrder=-1,C.add(j);let M=[{at:new u(-.72,.18,-.67),distance:330,radius:26,color:S.far[0],ring:S.ring},{at:new u(.55,-.42,.72),distance:380,radius:18,color:S.far[1],ring:null},{at:new u(.2,.55,-.81),distance:410,radius:11,color:`#c79bff`,ring:null}];for(let t of M){let n=new f(new v(t.radius,28,20),_({color:t.color},{rim:.35,rimColor:`#ffffff`}));if(n.position.copy(t.at).normalize().multiplyScalar(t.distance),t.ring){let r=new f(new e(t.radius*1.5,t.radius*1.95,64),new m({color:new o(t.ring),side:2,transparent:!0,opacity:.38,depthWrite:!1}));r.rotation.set(1.15,.3,0),n.add(r)}C.add(n)}return C}var C=new v(1,48,28),w=new v(1,28,16),T=class{mesh;material;flash=0;constructor(e,t=1){this.material=new a({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:d.uTime,uColor:{value:new o(e).multiplyScalar(t)},uNear:{value:new u},uFlash:{value:0},uAir:{value:0}},vertexShader:`
        varying vec3 vWorld;
        varying vec3 vNormal;
        varying vec3 vLocal;
        void main() {
          vLocal = normalize( position );
          vec4 world = modelMatrix * vec4( position, 1.0 );
          vWorld = world.xyz;
          vNormal = normalize( mat3( modelMatrix ) * normal );
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,fragmentShader:`
        uniform float uTime;
        uniform vec3 uColor;
        uniform vec3 uNear;
        uniform float uFlash;
        uniform float uAir;
        varying vec3 vWorld;
        varying vec3 vNormal;
        varying vec3 vLocal;
        void main() {
          vec3 view = normalize( cameraPosition - vWorld );
          float edge = pow( max( 0.0, 1.0 - abs( dot( normalize( vNormal ), view ) ) ), 3.5 );
          // Up close the edge shows as a soft patch with rings running outwards.
          float d = distance( vWorld, uNear );
          float near = 1.0 - smoothstep( 0.5, 7.0, d );
          float rings = 0.5 + 0.5 * sin( d * 5.0 - uTime * 3.0 );
          // From far away only a slow shimmer gives it away.
          float shimmer = sin( dot( vLocal, vec3( 7.1, 5.3, 6.7 ) ) + uTime * 0.4 ) * sin( dot( vLocal, vec3( -5.9, 6.1, 4.3 ) ) - uTime * 0.3 );
          float pulse = uFlash * smoothstep( 1.4, 0.0, abs( d - ( 1.0 - uFlash ) * 14.0 ) );
          float alpha = edge * 0.3 + uAir * near * near * ( 0.16 + 0.3 * rings ) + smoothstep( 0.3, 1.0, shimmer ) * 0.035 + pulse * 0.6;
          // Where it passes close to the camera it would cut the picture in two, so it fades out there.
          alpha *= smoothstep( 1.5, 13.0, distance( cameraPosition, vWorld ) );
          // Written straight to the screen: these are display values, added on top of the picture.
          gl_FragColor = vec4( uColor * alpha, 1.0 );
        }`}),this.mesh=new f(C,this.material),this.mesh.renderOrder=4}burst(){this.flash=1}update(e,t,n,r,i,a){this.mesh.geometry=a?C:w,this.mesh.position.copy(t),this.mesh.scale.setScalar(n);let o=this.material.uniforms.uAir;o.value+=(+!!i-o.value)*(1-Math.exp(-4*e)),this.flash=Math.max(0,this.flash-e*.8),this.material.uniforms.uFlash.value=this.flash,this.flash===0&&this.material.uniforms.uNear.value.copy(r)}},E=class{group=new l;constructor(t,n,r,o=!1){this.group.position.copy(t);let l=new f(new v(n*.9,32,20),new m({color:`#000000`})),u=new f(new e(n*.9,r,96,1),new a({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{uTime:d.uTime,uCore:{value:n},uSwirl:{value:r},uStrength:{value:o?.16:1}},vertexShader:`
          varying vec2 vAt;
          void main() {
            vAt = position.xy;
            gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
          }`,fragmentShader:`
          uniform float uTime;
          uniform float uCore;
          uniform float uSwirl;
          uniform float uStrength;
          varying vec2 vAt;
          void main() {
            float r = length( vAt );
            float far = clamp( ( r - uCore ) / ( uSwirl - uCore ), 0.0, 1.0 );
            float angle = atan( vAt.y, vAt.x );
            // Three arms that wind inwards, turning faster near the middle.
            float arms = 0.5 + 0.5 * sin( angle * 3.0 + log( r ) * 7.0 + uTime * ( 1.2 + 2.5 * ( 1.0 - far ) ) );
            float fine = 0.5 + 0.5 * sin( angle * 11.0 - log( r ) * 19.0 - uTime * 2.3 );
            float glow = pow( 1.0 - far, 2.6 );
            float edge = smoothstep( 1.0, 0.82, far );
            float strength = ( glow * ( 0.55 + 0.9 * arms ) + ( 1.0 - far ) * arms * fine * 0.25 + 0.05 * arms ) * edge;
            vec3 color = mix( vec3( 1.0, 0.72, 0.3 ), vec3( 1.0, 0.25, 0.55 ), smoothstep( 0.0, 0.35, far ) );
            color = mix( color, vec3( 0.45, 0.3, 1.0 ), smoothstep( 0.3, 0.9, far ) );
            // Display values, added on top of the picture.
            gl_FragColor = vec4( color * strength * uStrength, 1.0 );
          }`}));u.rotation.set(1.05,.35,0),u.renderOrder=2;let p=document.createElement(`canvas`);p.width=p.height=256;let h=p.getContext(`2d`),_=h.createRadialGradient(128,128,0,128,128,128);_.addColorStop(0,`rgba(0,0,0,0)`),_.addColorStop(.3,`rgba(0,0,0,0)`),_.addColorStop(.36,`rgba(255,236,200,1)`),_.addColorStop(.44,`rgba(255,140,90,0.55)`),_.addColorStop(.7,`rgba(190,80,255,0.16)`),_.addColorStop(1,`rgba(120,60,255,0)`),h.fillStyle=_,h.fillRect(0,0,256,256);let y=new s(p);y.colorSpace=g;let b=new c(new i({map:y,blending:2,depthWrite:!1,transparent:!0}));if(b.scale.setScalar(n*5.4),b.renderOrder=3,this.group.add(l,u,b),!o)return;b.material.color.set(`#8fa0a0`);let x=document.createElement(`canvas`);x.width=x.height=128;let S=x.getContext(`2d`),C=S.createRadialGradient(64,64,0,64,64,64);[.96,.9,.62,.3,.1,0].forEach((e,t)=>C.addColorStop(t/5,`rgba(0,0,0,${e})`)),S.fillStyle=C,S.fillRect(0,0,128,128);let w=new c(new i({map:new s(x),depthWrite:!1,transparent:!0}));w.scale.setScalar(r*2.3),w.renderOrder=1,this.group.add(w)}},D=class{context;onSkip;box=document.createElement(`div`);note;veil;button;open=!0;press=null;deaf=.35;constructor(e,t){this.context=e,this.onSkip=t;let{box:n}=this;n.className=`theatre`,n.innerHTML=`<div class="veil"></div><div class="note" role="status"></div><button type="button">Skip</button>`,this.veil=n.querySelector(`.veil`),this.note=n.querySelector(`.note`),this.button=n.querySelector(`button`),document.body.append(n),document.body.classList.add(`in-scene`),e.signal.addEventListener(`abort`,()=>n.remove()),e.pause(!0),e.input.releaseMouse(),n.addEventListener(`click`,()=>this.next()),this.button.addEventListener(`click`,e=>{e.stopPropagation(),this.skip()})}say(e,t=()=>{}){let{stage:n}=this.context.view;n.hold=!0,this.context.talk.scene(e,()=>{n.hold=!1,t()})}tell(e){e?this.context.talk.caption(e):this.context.talk.stop()}hush(){this.context.talk.stop(),this.context.view.stage.hold=!1}cut(){this.veil.classList.remove(`cut`),this.veil.offsetWidth,this.veil.classList.add(`cut`)}dark(e,t=.6){this.veil.classList.remove(`cut`),this.veil.style.transition=`opacity ${t}s`,this.veil.style.opacity=e?`1`:`0`}hide(e){this.box.classList.toggle(`away`,e)}frame(e){this.deaf=Math.max(0,this.deaf-e)}skip(){!this.open||this.deaf>0||(this.deaf=.35,this.hush(),this.onSkip())}next(){!this.open||this.deaf>0||this.context.talk.next()||(this.press?this.press():this.context.view.stage.next())}key(e){return this.open?(e===`Escape`?this.skip():[`Space`,`Enter`,`NumpadEnter`].includes(e)&&this.next(),!0):!1}close(e=!1){if(!this.open)return;this.open=!1,this.hush();let{pause:t,input:n}=this.context;e?(this.box.classList.add(`last`),this.veil.style.transition=`none`,this.veil.style.opacity=`1`):(this.box.remove(),document.body.classList.remove(`in-scene`)),t(!1),n.reset()}},O=new URL(`p1a-D7nw8EFG.webp`,import.meta.url).href,k=new URL(`p1b-C-lQrMoC.webp`,import.meta.url).href,A=new URL(`p2a-BOx2biN1.webp`,import.meta.url).href,j=new URL(`p2b-Cjw8Icbj.webp`,import.meta.url).href,M=new URL(`p2c-Bgd3Iz-D.webp`,import.meta.url).href,N=new URL(`p2d-9zpqNzKX.webp`,import.meta.url).href,P=new URL(`p3a-L9XsldTo.webp`,import.meta.url).href,F=new URL(`p3b-DOacOKJw.webp`,import.meta.url).href,I=new URL(`p4a-B7X9Fix9.webp`,import.meta.url).href,L=new URL(`p4c-GK45Cmxv.webp`,import.meta.url).href,R=(...e)=>[[e[0],e[1]],[e[2],e[3]],[e[4],e[5]],[e[6],e[7]]],z=[[{picture:`p1a`,shows:`A small dark world with one house, under one very bright star.`,focus:[50,50],wide:R(0,0,60,0,53,100,0,100),tall:R(0,0,100,0,100,51,0,56),words:`There is a star that never goes out.`,at:`bl`},{picture:`p1b`,shows:`A little ship takes off from the small dark world.`,focus:[33,45],wide:R(61.6,0,100,0,100,100,54.6,100),tall:R(0,57.6,100,52.6,100,100,0,100),words:`One day somebody left, to see how far the dark went.`,at:`br`}],[{picture:`p2a`,shows:`An astronaut and a small robot, tiny under a tree that glows.`,focus:[47,60],wide:R(0,0,63,0,65.5,50,0,54),tall:R(0,0,100,0,100,34,0,37),words:`He saw worlds that nobody had named.`,at:`tl`},{picture:`p2b`,shows:`The astronaut looks up at another strange world.`,focus:[50,62],wide:R(64.6,0,100,0,100,100,69.6,100),tall:R(0,38.6,47,37.2,43,67.5,0,69)},{picture:`p2c`,shows:`A crowd of creatures looks up at him.`,focus:[70,62],wide:R(0,56.8,38,54.5,34,100,0,100),tall:R(49,37.2,100,35.6,100,65.7,45,67.4),words:`They asked to see his face.`,at:`bl`},{picture:`p2d`,shows:`He waves, with his golden visor down.`,focus:[52,55],wide:R(39.6,54.4,65.6,52.8,68,100,35.6,100),tall:R(0,70.6,100,67.3,100,100,0,100),words:`He only waved.`,at:`br`}],[{picture:`p3a`,shows:`From behind: he and the robot on a green world, looking at one bright star.`,focus:[59,55],wide:R(0,0,36,0,42,100,0,100),tall:R(0,0,100,0,100,53,0,48),words:`Every night he looked for the same star.`,at:`tl`},{picture:`p3b`,shows:`The little ship turns round, towards the star.`,focus:[71,50],wide:R(37.6,0,100,0,100,100,43.6,100),tall:R(0,49.6,100,54.6,100,100,0,100),words:`Home, Pip.`,at:`tl`,spoken:!0}],[{picture:`p4c`,shows:`The ship is tiny beside a black hole with a glowing rim.`,focus:[40,45],wide:R(0,0,59,0,55.5,50,0,54),tall:R(0,0,100,0,100,33,0,36),words:`He never saw the dark in between.`,at:`tl`},{picture:`p4a`,shows:`His visor: the star is mirrored on one side, and on the other there is only darkness.`,focus:[50,58],wide:R(60.6,0,100,0,100,46.5,57.1,49.8),tall:R(0,37.6,100,34.6,100,60,0,63)},{picture:`live`,shows:`The ship from behind, on its way home.`,focus:[22,55],wide:R(0,56.8,100,49.3,100,100,0,100),tall:R(0,64.6,100,61.6,100,100,0,100)}]],ee=({words:e})=>1.5+(e?.split(` `).length??0)*.16;function B(e,t){let n=e<t*.95,[r,i]=n?[.56,.8]:[1.45,1.95];return{width:Math.min(e,t*i),height:Math.min(t,e/r),tall:n}}var V=`#version 300 es
out vec2 uv;
void main() {
  vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.;
  uv = p * .5 + .5;
  gl_Position = vec4(p, 0., 1.);
}`,H=`#version 300 es
precision highp float;
uniform sampler2D picture;
uniform vec2 size;
uniform float amount, pitch, line;
in vec2 uv;
out vec4 color;

/** Flat patches with clean borders: of the four corners round a pixel, the calmest one gives the colour. */
vec3 flat4(vec2 at) {
  vec2 px = line * .62 / size;
  vec3 best = vec3(0.);
  float least = 1e9;
  for (int k = 0; k < 4; k++) {
    vec2 way = vec2(k & 1, k >> 1) * 2. - 1.;
    vec3 sum = vec3(0.), square = vec3(0.);
    for (int i = 0; i < 4; i++) for (int j = 0; j < 4; j++) {
      vec3 c = texture(picture, at + way * vec2(i, j) * px).rgb;
      sum += c;
      square += c * c;
    }
    sum /= 16.;
    vec3 spread = abs(square / 16. - sum * sum);
    float s = spread.r + spread.g + spread.b;
    if (s < least) { least = s; best = sum; }
  }
  return best;
}

/** Brightness and two colours, so that a line is drawn between red and green of the same brightness too. */
vec3 tone(vec2 at, float thick) {
  vec3 c = textureLod(picture, at, max(0., log2(thick * .8))).rgb;
  return vec3(dot(c, vec3(.3, .59, .11)), (c.r - c.g) * .8, (c.b - (c.r + c.g) * .5) * .6);
}

float edge(vec2 at, float thick) {
  vec2 d = thick * .75 / size;
  vec3 a = tone(at + vec2(-d.x, -d.y), thick), b = tone(at + vec2(0., -d.y), thick), c = tone(at + vec2(d.x, -d.y), thick);
  vec3 e = tone(at + vec2(-d.x, 0.), thick), f = tone(at + vec2(d.x, 0.), thick);
  vec3 g = tone(at + vec2(-d.x, d.y), thick), h = tone(at + vec2(0., d.y), thick), i = tone(at + d, thick);
  vec3 x = c + 2. * f + i - a - 2. * e - g;
  vec3 y = g + 2. * h + i - a - 2. * b - c;
  vec3 m = sqrt(x * x + y * y);
  return max(m.x, max(m.y, m.z));
}

void main() {
  vec3 was = texture(picture, uv).rgb;
  vec3 c = flat4(uv);
  // Few steps of light, and richer colours.
  float v = max(c.r, max(c.g, c.b));
  float steps = floor(v * 7. + .5) / 7.;
  c *= min(1.12 * mix(v, steps, .65), 1.) / max(v, .001);
  float grey = max(c.r, max(c.g, c.b));
  c = clamp(grey + (c - grey) * 1.2, 0., 1.);
  // Printed dots, larger where it is darker.
  vec3 soft = textureLod(picture, uv, log2(pitch) - .5).rgb;
  float lum = max(soft.r, max(soft.g, soft.b));
  vec2 p = uv * size;
  vec2 grid = vec2(p.x + p.y, p.x - p.y) * 4.4429 / pitch;
  float dots = 1. / (1. + exp(-((cos(grid.x) * cos(grid.y) + 1.) * .5 - (.45 + .75 * lum)) * 18.));
  c *= 1. - .34 * dots;
  // Eyes, lamps and other small lights in the dark stay whole.
  vec3 dot0 = textureLod(picture, uv, 1.).rgb, wide = textureLod(picture, uv, log2(line * 14.)).rgb;
  float lit = max(dot0.r, max(dot0.g, dot0.b)) - max(wide.r, max(wide.g, wide.b));
  float keep = smoothstep(.22, .42, lit) * smoothstep(.5, .3, max(wide.r, max(wide.g, wide.b)));
  c = mix(c, min(dot0 * 1.25, 1.), keep);
  // What is gone in a blurred picture, such as a star or a flower, gets no line of its own.
  float e = smoothstep(.3, .62, edge(uv, line)) * smoothstep(.2, .42, edge(uv, line * 4.));
  c = mix(c, vec3(.06, .05, .12), .93 * e * (1. - .85 * keep));
  color = vec4(mix(was, c, amount), 1.);
}`,U=class{canvas;gl;at={};constructor(e){this.canvas=e,this.gl=e.getContext(`webgl2`,{antialias:!1,depth:!1,alpha:!1,preserveDrawingBuffer:!0}),this.gl&&!this.prepare(this.gl)&&(this.gl=null)}get ready(){return this.gl!==null}draw(e,{amount:t,pitch:n,line:r}){let{gl:i,canvas:a,at:o}=this;return!i||i.isContextLost()?!1:(i.viewport(0,0,a.width,a.height),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e),i.generateMipmap(i.TEXTURE_2D),i.uniform2f(o.size,a.width,a.height),i.uniform1f(o.amount,t),i.uniform1f(o.pitch,n),i.uniform1f(o.line,r),i.drawArrays(i.TRIANGLES,0,3),!0)}dispose(){this.gl?.getExtension(`WEBGL_lose_context`)?.loseContext()}prepare(e){let t=e.createProgram();for(let[n,r]of[[e.VERTEX_SHADER,V],[e.FRAGMENT_SHADER,H]]){let i=e.createShader(n);e.shaderSource(i,r),e.compileShader(i),e.attachShader(t,i)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return console.warn(`The comic has no ink here:`,e.getProgramInfoLog(t)),!1;e.useProgram(t);for(let n of[`size`,`amount`,`pitch`,`line`])this.at[n]=e.getUniformLocation(t,n);return e.bindTexture(e.TEXTURE_2D,e.createTexture()),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!0),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),!0}},W=e=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${e}" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,G={back:W(`M15 5l-7 7 7 7`),on:W(`M9 5l7 7-7 7`)},K=Object.assign({"../comic/p1a.webp":O,"../comic/p1b.webp":k,"../comic/p2a.webp":A,"../comic/p2b.webp":j,"../comic/p2c.webp":M,"../comic/p2d.webp":N,"../comic/p3a.webp":P,"../comic/p3b.webp":F,"../comic/p4a.webp":I,"../comic/p4c.webp":L}),te=e=>K[`../comic/${e}.webp`]??e,ne=.62,re=.75,ie=1,q=6,J=40;function Y({pages:e=z,name:t=`Comic: how it began`,host:n,sound:r,game:i,onLast:a,done:o,signal:s}){let c=matchMedia(`(prefers-reduced-motion: reduce)`).matches,l=document.createElement(`div`);l.id=`comic`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-label`,t),l.innerHTML=`<div class="desk"></div>
    <button type="button" class="skip">Skip</button>
    <button type="button" class="turn back" aria-label="Page back">${G.back}</button>
    <button type="button" class="turn next" aria-label="Next">${G.on}</button>
    <div class="count" role="status"></div>`;let u=e=>l.querySelector(e),d=u(`.desk`),f=u(`.back`),p=u(`.next`),m=u(`.count`),h=-1,g=0,_=null,v=!1,y=`read`,b=0,x=!1,S=0,C=0,w=new AbortController,T=document.createElement(`canvas`);T.className=`live`;let E=null,D=null,O=new Map,k=t=>{for(let{picture:n}of e[t]??[]){if(n===`live`||O.has(n))continue;let e=new Image;e.src=te(n),O.set(n,e)}},A=()=>{let e=getComputedStyle(d),t=t=>parseFloat(e.getPropertyValue(t))||0;return{width:d.clientWidth-t(`padding-left`)-t(`padding-right`),height:d.clientHeight-t(`padding-top`)-t(`padding-bottom`)}};function j(t){let n=document.createElement(`div`);n.className=`sheet`,n.innerHTML=`<div class="page"></div>`;let r=n.firstElementChild;for(let n of e[t]){let e=r.appendChild(document.createElement(`div`));if(e.className=`panel`,e.innerHTML=`<div class="cut"></div><svg aria-hidden="true"><polygon/></svg>`,n.picture!==`live`){let t=O.get(n.picture);t.alt=n.shows,t.draggable=!1,t.style.objectPosition=`${n.focus[0]}% ${n.focus[1]}%`,e.firstElementChild.append(t)}else e.setAttribute(`role`,`img`),e.setAttribute(`aria-label`,n.shows);if(n.words){let t=e.appendChild(document.createElement(`p`));t.textContent=n.words,t.className=`${n.at}${n.spoken?` spoken`:``}`}}return n}function M(t,n){let r=A(),i=B(r.width,r.height);t.style.width=`${i.width}px`,t.style.height=`${i.height}px`;let a=t.firstElementChild,o=a.clientWidth,s=a.clientHeight;e[n].forEach((e,t)=>{let n=a.children[t],r=X(e,i.tall,o,s),[c,l,u,d]=Z(r);Object.assign(n.style,{left:`${c}px`,top:`${l}px`,width:`${u-c}px`,height:`${d-l}px`});let f=r.map(([e,t])=>[e-c,t-l]);n.firstElementChild.style.clipPath=`polygon(${f.map(([e,t])=>`${e}px ${t}px`).join(`, `)})`,n.querySelector(`polygon`).setAttribute(`points`,f.map(e=>e.join(`,`)).join(` `));let p=n.querySelector(`p`);p&&ae(p)})}let N=()=>e.length-1,P=e[N()].some(e=>e.picture===`live`);function F(){if(y!==`read`||!P||h!==N()||!_)return;let t=e[h].findIndex(e=>e.picture===`live`),n=e[h][t],r=_.firstElementChild.children[t].parentElement.getBoundingClientRect(),{tall:i}=B(A().width,A().height),a=X(n,i,r.width,r.height).map(([e,t])=>[e+r.left,t+r.top]),[o,s,c,l]=Z(a),u=Math.max((c-o)/innerWidth,(l-s)/innerHeight),d=o-(innerWidth*u-(c-o))*n.focus[0]/100,f=s-(innerHeight*u-(l-s))*n.focus[1]/100;T.style.transform=`translate(${d}px, ${f}px) scale(${u})`,T.style.clipPath=`polygon(${a.map(([e,t])=>`${(e-d)/u}px ${(t-f)/u}px`).join(`, `)})`}function I(e){if(E){let t=T.width/innerWidth;if(E.draw(i,{amount:e,pitch:Math.max(5,7*t),line:Math.max(1.6,2*t)}))return}D?.drawImage(i,0,0,T.width,T.height)}function L(){let e=Math.min(devicePixelRatio||1,(matchMedia(`(pointer: coarse)`).matches?1100:1700)/innerWidth);T.width=Math.round(innerWidth*e),T.height=Math.round(innerHeight*e)}function R(t){g=Math.min(t,e[h].length),[..._.firstElementChild.children].forEach((e,t)=>e.classList.toggle(`on`,t<g)),T.classList.toggle(`on`,P&&h===N()&&g===e[h].length),p.classList.toggle(`ready`,g===e[h].length),p.setAttribute(`aria-label`,g<e[h].length?`Show the whole page`:h===N()?`Start`:`Next page`),clearTimeout(b),g<e[h].length&&(b=window.setTimeout(()=>R(g+1),1e3*(g===0?.25:ee(e[h][g-1]))))}async function V(t){if(v||y!==`read`)return;let n=t<h,i=_;v=!0,clearTimeout(b),T.classList.remove(`on`),t===N()&&P&&(x||(x=!0,a?.(),L(),E=new U(T),E.ready||(E=null,D=T.getContext(`2d`)))),k(t),k(t+1),await Promise.race([Promise.all(e[t].map(({picture:e})=>O.get(e)?.decode().catch(()=>{}))),new Promise(e=>setTimeout(e,4e3))]),y===`read`&&(h=t,_=j(t),d.append(_),M(_,t),S=q,F(),f.hidden=t===0,m.textContent=e.length<2?``:`${t+1} / ${e.length}`,R(n?e[t].length:0),i&&(r.burst(.36,.16,`bandpass`,n?1400:800,n?750:1500),await H(i,_,n),i.remove()),v=!1)}async function H(e,t,n){if(c)return;let r=n?t:e;r.classList.add(`moving`);let i=[{transform:`rotateY(0)`,filter:`brightness(1)`},{transform:`rotateY(-95deg)`,filter:`brightness(.55)`}],a=r.animate(n?i.reverse():i,{duration:ne*1e3,easing:n?`cubic-bezier(.2, .6, .3, 1)`:`cubic-bezier(.5, 0, .7, .5)`,fill:`both`});await a.finished.catch(()=>{}),n&&(a.cancel(),r.classList.remove(`moving`))}function W(){y!==`read`||h<0||(g<e[h].length?R(e[h].length):v||(h<N()?V(h+1):P?Y():Q()))}function K(){h>0&&V(h-1)}async function Y(){y=`grow`,l.classList.add(`leaving`);let{transform:e,clipPath:t}=T.style,n={transform:`none`,clipPath:`polygon(0px 0px, ${innerWidth}px 0px, ${innerWidth}px ${innerHeight}px, 0px ${innerHeight}px)`};T.style.transform=n.transform,T.style.clipPath=`none`,r.burst(.7,.14,`lowpass`,240,1100),c||await T.animate([{transform:e,clipPath:t},{...n,transform:`translate(0px, 0px) scale(1)`}],{duration:re*1e3,easing:`cubic-bezier(.6, 0, .2, 1)`}).finished.catch(()=>{}),y===`grow`&&oe()}function Q(){y===`read`&&(clearTimeout(b),x||(x=!0,a?.()),oe())}function oe(){y=`fade`,C=0,l.classList.add(`leaving`,`passed`),o()}function se(){y!==`over`&&(y=`over`,clearTimeout(b),w.abort(),E?.dispose(),l.remove())}let $=null;return l.addEventListener(`pointerdown`,e=>{y===`read`&&e.button===0&&($={id:e.pointerId,x:e.clientX,y:e.clientY})}),l.addEventListener(`pointercancel`,()=>$=null),l.addEventListener(`pointerup`,e=>{let t=$;if($=null,!t||t.id!==e.pointerId||e.target.closest(`button`))return;let n=e.clientX-t.x;Math.abs(n)>J&&Math.abs(n)>Math.abs(e.clientY-t.y)?n<0?W():K():Math.hypot(n,e.clientY-t.y)<J/2&&W()}),f.addEventListener(`click`,K),p.addEventListener(`click`,W),u(`.skip`).addEventListener(`click`,Q),addEventListener(`resize`,()=>{_&&y===`read`&&(M(_,h),x&&(L(),S=q,F()))},{signal:w.signal}),s?.addEventListener(`abort`,se),l.append(T),n.append(l),f.hidden=!0,V(0),{frame(e){if(y===`over`||!x)return;if(y!==`fade`)return h!==N()||S<=0?void 0:(S--,I(1));C+=e;let t=Math.max(0,1-C/ie);if(t===0)return se();T.classList.contains(`on`)&&I(Math.min(1,t*1.5)),l.style.opacity=String(Math.min(1,t*2.2))},key(e){e===`Escape`?Q():[`ArrowLeft`,`KeyA`,`Backspace`,`PageUp`].includes(e)?K():[`ArrowRight`,`KeyD`,`Space`,`Enter`,`NumpadEnter`,`PageDown`].includes(e)&&W()},skip:Q,get reading(){return y===`read`||y===`grow`}}}function ae(e){e.style.width=``;let t=document.createRange();t.selectNodeContents(e);let{paddingLeft:n,paddingRight:r,borderLeftWidth:i}=getComputedStyle(e),a=e.getBoundingClientRect().width/e.offsetWidth||1;e.style.width=`${Math.ceil(t.getBoundingClientRect().width/a+parseFloat(n)+parseFloat(r)+2*parseFloat(i))+1}px`}var X=(e,t,n,r)=>(t?e.tall:e.wide).map(([e,t])=>[e*n/100,t*r/100]);function Z(e){let t=e.map(e=>e[0]),n=e.map(e=>e[1]);return[Math.min(...t),Math.min(...n),Math.max(...t),Math.max(...n)]}export{T as a,D as i,U as n,E as o,z as r,S as s,Y as t};