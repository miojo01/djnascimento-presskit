'use client';
import React, { useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaChevronDown } from 'react-icons/fa';

// --- SHADER MATERIAL LÍQUIDO ---
const LiquidMaskMaterial = ({ textureTop, textureBottom, mouseRef, isHovering }: any) => {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  const currentMouse = useMemo(() => new THREE.Vector2(0.5, 0.5), []);
  const bodyMouse = useMemo(() => new THREE.Vector2(0.5, 0.5), []);
  const tailMouse = useMemo(() => new THREE.Vector2(0.5, 0.5), []);
  const hoverState = useRef(0);

  const imageRes = useMemo(() => {
    const img = textureTop.image as { width: number; height: number };
    return new THREE.Vector2(img.width, img.height);
  }, [textureTop]);

  useFrame((state) => {
    if (!materialRef.current) return;
    currentMouse.lerp(mouseRef.current, 0.15);
    bodyMouse.lerp(currentMouse, 0.12);
    tailMouse.lerp(bodyMouse, 0.08);

    const targetHover = isHovering ? 1 : 0;
    hoverState.current += (targetHover - hoverState.current) * 0.08;

    materialRef.current.uniforms.uMouse.value.copy(currentMouse);
    materialRef.current.uniforms.uBody.value.copy(bodyMouse);
    materialRef.current.uniforms.uTail.value.copy(tailMouse);
    materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    materialRef.current.uniforms.uHover.value = hoverState.current;
    materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
  });

  const uniforms = useMemo(
    () => ({
      uTexTop: { value: textureTop },
      uTexBottom: { value: textureBottom },
      uMouse: { value: new THREE.Vector2() },
      uBody: { value: new THREE.Vector2() },
      uTail: { value: new THREE.Vector2() },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uResolution: { value: new THREE.Vector2(size.width, size.height) },
      uImageRes: { value: imageRes },
    }),
    [textureTop, textureBottom, size, imageRes]
  );

  return (
    <shaderMaterial
      ref={materialRef}
      uniforms={uniforms}
      vertexShader={`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `}
      fragmentShader={`
        uniform sampler2D uTexTop;
        uniform sampler2D uTexBottom;
        uniform vec2 uMouse;
        uniform vec2 uBody;
        uniform vec2 uTail;
        uniform float uTime;
        uniform float uHover;
        
        uniform vec2 uResolution;
        uniform vec2 uImageRes;

        varying vec2 vUv;

        // CORREÇÃO: Usando max() garante que a imagem preencha a tela sem esticar
        vec2 getCoverUV(vec2 uv, vec2 res, vec2 texRes) {
          vec2 ratio = vec2(
            max((res.x / res.y) / (texRes.x / texRes.y), 1.0),
            max((res.y / res.x) / (texRes.y / texRes.x), 1.0)
          );
          return uv * ratio + (1.0 - ratio) * 0.5;
        }

        float smin(float a, float b, float k) {
          float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
          return mix(b, a, h) - k * h * (1.0 - h);
        }

        void main() {
          vec2 fixedUv = getCoverUV(vUv, uResolution, uImageRes);

          float aspect = uResolution.x / uResolution.y;
          vec2 p = vUv;
          vec2 m = uMouse;
          vec2 b = uBody;
          vec2 t = uTail;
          
          p.x *= aspect;
          m.x *= aspect;
          b.x *= aspect;
          t.x *= aspect;

          float d1 = length(p - m);
          float d2 = length(p - b);
          float d3 = length(p - t);

          float blob = smin(d1, d2, 0.15);
          blob = smin(blob, d3, 0.15);

          float wobbleX = sin(p.x * 20.0 + uTime * 4.0) * cos(p.y * 15.0 + uTime * 2.5);
          float wobbleY = cos(p.x * 15.0 - uTime * 3.0) * sin(p.y * 20.0 - uTime * 3.5);
          float organicNoise = (wobbleX + wobbleY) * 0.025;

          blob += organicNoise;

          float mask = smoothstep(0.28, 0.08, blob);
          mask *= uHover; 

          vec4 colorTop = texture2D(uTexTop, fixedUv);
          vec4 colorBottom = texture2D(uTexBottom, fixedUv);

          gl_FragColor = mix(colorTop, colorBottom, mask);
        }
      `}
    />
  );
};

// --- CENA ---
const Scene = ({ mouseRef, isHovering }: any) => {
  const [textureTop, textureBottom] = useTexture([
    '/images/hero-second-image.jpg', 
    '/images/hero-first-img.jpg'     
  ]);
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <LiquidMaskMaterial textureTop={textureTop} textureBottom={textureBottom} mouseRef={mouseRef} isHovering={isHovering} />
    </mesh>
  );
};

// --- COMPONENTE PRINCIPAL ---
export default function Hero() {
  const mouseRef = useRef(new THREE.Vector2(0.5, 0.5));
  const [isHovering, setIsHovering] = useState(false);

  const { scrollY } = useScroll();
  const logoY = useTransform(scrollY, [0, 800], [0, 100]);
  const logoOpacity = useTransform(scrollY, [0, 200], [1, 0]);

  const handlePointerMove = (e: React.PointerEvent) => {
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    mouseRef.current.x = (clientX - left) / width;
    mouseRef.current.y = 1.0 - ((clientY - top) / height);
  };

  return (
    <section 
      className="relative h-screen w-full overflow-hidden bg-[#242424]"
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovering(true)}
      onPointerLeave={() => setIsHovering(false)}
    >
      
      {/* CORTINA DE CARREGAMENTO CINEMATOGRÁFICA */}
      <motion.div
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.5, ease: "easeInOut" }} // Sem delay, apenas um fade bem longo e suave
        className="absolute inset-0 bg-[#242424] z-[100] pointer-events-none"
      />

      <div className="absolute inset-0 z-0">
         <Canvas camera={{ position: [0, 0, 1] }}>
           <React.Suspense fallback={null}>
             <Scene mouseRef={mouseRef} isHovering={isHovering} />
           </React.Suspense>
         </Canvas>
      </div>

      {/* Fade Gigante: Igual à imagem de referência, subindo do preto */}
      <div className="absolute bottom-0 w-full h-[50vh] bg-linear-to-t from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent z-10 pointer-events-none" />

      {/* Container da Logo e dos Botões */}
      <motion.div 
        style={{ y: logoY, opacity: logoOpacity }}
        className="absolute bottom-12 w-full flex flex-col items-center justify-end z-20"
      >
        
        {/* A Logo: Imensa, mas agora sobreposta ao "peito" da imagem */}
        <div className="relative w-[180%] md:w-[220%] h-[350px] md:h-[450px] flex items-center justify-center translate-y-12 pointer-events-none"> 
           <Image 
            src="/images/logo-branca.png"
            alt="Logo do DJ"
            fill
            className="object-contain drop-shadow-[0_0_40px_rgba(0,0,0,0.8)]"
            priority
          />
        </div>

        {/* Os Botões Circulares Minimalistas */}
        <div className="flex items-center gap-6 mt-8 z-30">
          
          <a href="#social" className="w-12 h-12 rounded-full border border-gray-500/50 flex items-center justify-center text-gray-300 hover:text-blue-400 hover:border-blue-400 transition-colors">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
          </a>

          <a href="#videos" className="w-14 h-14 rounded-full border border-blue-400 flex items-center justify-center text-blue-400 hover:bg-blue-400 hover:text-white transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)]">
            <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 448 512" height="20" width="20" xmlns="http://www.w3.org/2000/svg" className="ml-1"><path d="M424.4 214.7L72.4 6.6C43.8-10.3 0 6.1 0 47.9V464c0 37.5 40.7 60.1 72.4 41.3l352-208c31.4-18.5 31.5-64.1 0-82.6z"></path></svg>
          </a>

          <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-gray-500/50 flex items-center justify-center text-gray-300 hover:text-blue-400 hover:border-blue-400 transition-colors">
            <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="18" width="18" xmlns="http://www.w3.org/2000/svg"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
          </a>

        </div>

        {/* A seta fina abaixo de tudo */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="text-gray-400 mt-8 pointer-events-none"
        >
          <FaChevronDown size={28} className="font-light" />
        </motion.div>

      </motion.div>

    </section>
  );
}