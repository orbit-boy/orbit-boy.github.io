import{Am as e,Eh as t,Ih as n,Im as r,_t as i,km as a}from"./ship-4DWgGaCo.js";var o=class{count;points;at;look;constructor(o,s=`#ffb75e`,c=2.5){this.count=o;let l=new e;this.at=new a(new Float32Array(o*3),3),this.look=new a(new Float32Array(o*2),2),l.setAttribute(`position`,this.at),l.setAttribute(`look`,this.look),this.points=new t(l,new n({transparent:!0,depthWrite:!1,blending:2,uniforms:{uResolution:i.uResolution,uTint:{value:new r(s)},uLeast:{value:c}},vertexShader:`
        attribute vec2 look;
        uniform vec2 uResolution;
        uniform float uLeast;
        varying float vShine;
        void main() {
          vec4 view = modelViewMatrix * vec4( position, 1.0 );
          gl_Position = projectionMatrix * view;
          float wide = look.x * projectionMatrix[ 1 ][ 1 ] * 0.5 * uResolution.y / max( 0.1, -view.z );
          vShine = look.y * smoothstep( 0.3, 1.4, -view.z );
          gl_PointSize = look.y <= 0.0 ? 0.0 : clamp( wide, uLeast, 0.3 * uResolution.y );
        }`,fragmentShader:`
        uniform vec3 uTint;
        varying float vShine;
        void main() {
          float r = 1.0 - 2.0 * length( gl_PointCoord - 0.5 );
          if ( r <= 0.0 ) discard;
          float core = smoothstep( 0.62, 0.9, r );
          gl_FragColor = vec4( mix( uTint, vec3( 1.0, 0.93, 0.74 ), core ), ( r * r * 0.55 + core * 0.6 ) * vShine );
          #include <colorspace_fragment>
        }`})),this.points.frustumCulled=!1,this.points.renderOrder=6}set(e,t,n,r){this.at.setXYZ(e,t.x,t.y,t.z),this.look.setXY(e,n,r)}done(){this.at.needsUpdate=this.look.needsUpdate=!0}};export{o as t};