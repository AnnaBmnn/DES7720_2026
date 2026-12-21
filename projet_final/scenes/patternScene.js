import * as THREE from "three";
import { createBody } from "../tools/bodypose.js";
import { init } from "../tools/screenCapture.js";
import { initPopupHell } from "../tools/popupManagerGame.js";
import { initAudio } from "../tools/audioManager.js";
import { createObjectDetection } from "../tools/objectDetection.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";


let bodyCanvas ;
let map;

export function createScene(scene) {
  // Init ialisation of the tools
  const captureCanvas = init();
  // const bodyCanvas = createBody(); 

  initPopupHell();
  initAudio()

  // Create map for the canvas
  // const map = new THREE.CanvasTexture(bodyCanvas);
  const mapCapture = new THREE.CanvasTexture(captureCanvas);
  // map.colorSpace = THREE.SRGBColorSpace;
  mapCapture.colorSpace = THREE.SRGBColorSpace;
  mapCapture.anisotropy = window.renderer.capabilities.getMaxAnisotropy();

  // Set up scene with lights so tht we can sse someting
  const key = new THREE.DirectionalLight(0xffffff, 2.5);
  key.position.set(3, 5, 2);
  const fill = new THREE.DirectionalLight(0xffffff, 0.8);
  fill.position.set(-4, 2, -3);
  scene.add(new THREE.AmbientLight(0xffffff, 0.35), key, fill);

  // Creat ebox geometry to apply the canvas texture
  const geometry = new THREE.BoxGeometry( 1, 1, 1, 30, 30, 30 );

  const material = new THREE.ShaderMaterial( {
    uniforms: {
      time: { value: 1.0 },
      resolution: { value: new THREE.Vector2() },
      uTexture: { type: "t", value: map },
      uCaptureTexture: { type: "t", value: mapCapture },
    },
    side: THREE.DoubleSide,
    // Shader in the material 
    vertexShader: 
    `
      uniform float time;
      uniform sampler2D uTexture;
      uniform sampler2D uCaptureTexture;

      varying vec2 vUv;
      varying vec4 vBodyTexture;
      varying vec4 vCaptureTexture;
      varying float vTime;

      void main()
      {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          vBodyTexture = texture2D(uTexture, uv);
          vCaptureTexture = texture2D(uCaptureTexture, uv);

          //modelPosition.z += vBodyTexture.g * 5.0 ;
          vec4 viewPosition = viewMatrix * modelPosition;

          vec4 projectedPosition = projectionMatrix * viewPosition;
          //projectedPosition.z += vBodyTexture.y ;

          gl_Position = projectedPosition ;

          // Varying
          vUv = uv;
          vTime = time;

      }
    `
    ,
    fragmentShader: `
      #define PI 3.1415926535897932384626433832795
      uniform sampler2D uTexture;
      uniform sampler2D uCaptureTexture;

      varying vec2 vUv;
      varying float vTime;
      varying vec4 vBodyTexture;
      varying vec4 vCaptureTexture;

      //  Classic Perlin 2D Noise 
      //  by Stefan Gustavson
      //
      vec4 permute(vec4 x)
      {
          return mod(((x*34.0)+1.0)*x, 289.0);
      }


      vec2 fade(vec2 t)
      {
          return t*t*t*(t*(t*6.0-15.0)+10.0);
      }

      float cnoise(vec2 P)
      {
          vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
          vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
          Pi = mod(Pi, 289.0); // To avoid truncation effects in permutation
          vec4 ix = Pi.xzxz;
          vec4 iy = Pi.yyww;
          vec4 fx = Pf.xzxz;
          vec4 fy = Pf.yyww;
          vec4 i = permute(permute(ix) + iy);
          vec4 gx = 2.0 * fract(i * 0.0243902439 ) - 1.0; // 1/41 = 0.024...
          vec4 gy = abs(gx) - 0.5;
          vec4 tx = floor(gx + 0.5);
          gx = gx - tx;
          vec2 g00 = vec2(gx.x,gy.x);
          vec2 g10 = vec2(gx.y,gy.y);
          vec2 g01 = vec2(gx.z,gy.z);
          vec2 g11 = vec2(gx.w,gy.w);
          vec4 norm = 1.79284291400159 - 0.85373472095314 * vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11));
          g00 *= norm.x;
          g01 *= norm.y;
          g10 *= norm.z;
          g11 *= norm.w;
          float n00 = dot(g00, vec2(fx.x, fy.x));
          float n10 = dot(g10, vec2(fx.y, fy.y));
          float n01 = dot(g01, vec2(fx.z, fy.z));
          float n11 = dot(g11, vec2(fx.w, fy.w));
          vec2 fade_xy = fade(Pf.xy);
          vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
          float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
          return 2.3 * n_xy;
      }
      void main()
      {
        vec2 wavedUv = vec2(
            vUv.x,
            vUv.y  + sin(vUv.x * 100.0 ) * 0.5 * cos(vUv.y * 2.0  + vTime * 2.0) + cnoise(vUv * 10.0) 
        );
        vec2 wavedUv2 = vec2(
            vUv.x,
            vUv.y  + sin(vUv.x * 101.0 ) * 0.5 * cos(vUv.y * 5.0  + vTime * 2.1) + cnoise(vUv * 10.0) 
        );
        vec4 bodyTexture = texture2D(uTexture, vUv);
        vec4 captureTexture = texture2D(uCaptureTexture, vUv);
        float pattern = wavedUv.y ;
        float phone = bodyTexture.x;
        float people = bodyTexture.y;
        float rayure = mod(vUv.y * 20.0, 1.0);
        rayure = step(0.5, rayure);
        float color = phone > 0.0 ? (rayure * -1.0 + 1.0) : rayure;
        color = people > 0.0 ? (color * -1.0 + 1.0) : color;
        vec3 colors = vec3(color + bodyTexture.xyz * 0.0);
        color = pattern * people;
        color = captureTexture.x / people;
        gl_FragColor = vec4(vec3(captureTexture),1.0);
      }

    `
  } );
  const cube = new THREE.Mesh( geometry, material );
  cube.scale.x = 12;
  cube.scale.z = 12;
  cube.scale.y = 12;
  cube.position.y = 2;
  scene.add( cube );

  return (time) => {
    const phase = (time % 7) / 7;
    // cube.position.y = 1.2 + Math.sin(Math.PI * phase) * 0.6;
    // cube.rotation.z = phase * Math.PI * 2;
    // cube.rotation.x = phase * Math.PI * 2;
    material.uniforms.time.value = time

    // Update the canvas material 
    // map.needsUpdate = true; 
    mapCapture.needsUpdate = true; 
  };
}

