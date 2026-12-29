"use client";

import { useEffect, useRef } from "react";

const palette = [
  "44, 128, 119",
  "72, 192, 176",
  "139, 245, 219",
  "88, 205, 198",
  "103, 236, 209",
  "233, 255, 249",
  "194, 255, 235",
];

type Particle = {
  x: number;
  y: number;
  z: number;
  size: number;
  opacity: number;
  color: string;
  angle: number;
  phase: number;
};

function createParticles() {
  let seed = 23857;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const particles: Particle[] = [];
  const point = (x: number, y: number, z: number, color: number, opacity: number, size: number) => {
    particles.push({ x, y, z, opacity, size, color: palette[color], angle: random() * Math.PI * 2, phase: random() * Math.PI * 2 });
  };

  for (let index = 0; index < 3800; index++) {
    const angle = random() * Math.PI * 2;
    const section = random() * Math.PI * 2;
    const ripple = Math.sin(angle * 8 + section * 1.5) * 0.009;
    const radius = 0.635 + Math.cos(section) * (0.022 + random() * 0.051) + ripple;
    const highlight = Math.cos(angle + 0.7) > 0.55 && random() < 0.33;
    const cool = Math.sin(angle) > 0.35 && random() < 0.21;
    const color = highlight ? 5 : cool ? 4 : random() < 0.11 ? 6 : Math.floor(random() * 4);
    point(Math.cos(angle) * radius, Math.sin(angle) * radius, Math.sin(section) * 0.115, color, 0.44 + random() * 0.54, 0.42 + random() * 1.1);
  }

  for (let index = 0; index < 2600; index++) {
    const blade = (index % 4) * Math.PI / 2;
    const distance = Math.sqrt(random());
    const thickness = Math.sin(Math.PI * distance) * 0.95 + 0.04;
    const edge = index % 3 === 0;
    const sweep = blade + distance * 1.12 + (edge ? 0.4 + random() * 0.13 : random() - 0.5) * thickness;
    const radius = 0.13 + distance * 0.55;
    const height = (random() - 0.5) * 0.055 + distance * 0.08;
    const highlight = Math.cos(sweep + 0.8) > 0.58 && random() < 0.18;
    const color = highlight ? 5 : edge ? 2 : 1 + Math.floor(random() * 3);
    point(Math.cos(sweep) * radius, Math.sin(sweep) * radius, height, color, (edge ? 0.52 : 0.29) + random() * 0.43, 0.45 + random() * 0.9);
  }

  for (let index = 0; index < 650; index++) {
    const angle = random() * Math.PI * 2;
    const radius = 0.7 + random() ** 2 * 0.62;
    point(Math.cos(angle) * radius, Math.sin(angle) * radius, (random() - 0.5) * 0.8, Math.floor(random() * palette.length), 0.07 + random() * 0.4, 0.3 + random() * 0.75);
  }

  return particles.sort((first, second) => first.z - second.z);
}

export function PropulsionField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const particles = createParticles();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let visible = true;
    let frame = 0;
    let lastDraw = 0;
    let elapsed = 0;

    function draw(time: number) {
      if (!context) return;
      context.clearRect(0, 0, width, height);

      const scale = Math.min(width * 0.70, height * 0.72);
      const centerX = width * 0.52;
      const centerY = height * 0.49;
      const rotation = -0.38 + Math.sin(time * 0.00032) * 0.058;
      const tilt = 0.67 + Math.sin(time * 0.00025) * 0.06;
      const cosRotation = Math.cos(rotation);
      const sinRotation = Math.sin(rotation);
      const cosTilt = Math.cos(tilt);
      const sinTilt = Math.sin(tilt);
      const spin = time * 0.000115;
      const cosSpin = Math.cos(spin);
      const sinSpin = Math.sin(spin);

      const halo = context.createRadialGradient(centerX, centerY, 0, centerX, centerY, scale * 0.83);
      halo.addColorStop(0, "rgba(67, 189, 161, .055)");
      halo.addColorStop(0.63, "rgba(55, 154, 145, .045)");
      halo.addColorStop(1, "rgba(0, 0, 0, 0)");
      context.fillStyle = halo;
      context.fillRect(0, 0, width, height);

      const stride = width < 480 ? 2 : 1;
      for (let pi=0; pi<particles.length; pi+=stride) {
        const particle = particles[pi];
        const orbitX = particle.x * cosSpin - particle.y * sinSpin;
        const orbitY = particle.x * sinSpin + particle.y * cosSpin;
        const projectedX = orbitX * cosTilt + particle.z * sinTilt;
        const depth = particle.z * cosTilt - orbitX * sinTilt;
        const perspective = 1 / (1 - depth * 0.26);
        const x = centerX + (projectedX * cosRotation - orbitY * sinRotation) * scale * perspective;
        const y = centerY + (projectedX * sinRotation + orbitY * cosRotation) * scale * perspective;
        const shimmer = 0.84 + Math.sin(time * 0.00105 + particle.phase) * 0.16;
        const opacity = particle.opacity * shimmer * (0.94 + depth * 0.16);
        const size = particle.size * perspective * (width < 450 ? 1.09 : 1.6);
        context.fillStyle = `rgba(${particle.color}, ${opacity})`;

        if (particle.size > 1.14 && width >= 450) {
          const tipX = Math.cos(particle.angle) * size;
          const tipY = Math.sin(particle.angle) * size;
          context.beginPath();
          context.moveTo(x + tipX, y + tipY);
          context.lineTo(x - tipX * 0.55 - tipY * 0.7, y - tipY * 0.55 + tipX * 0.7);
          context.lineTo(x - tipX * 0.55 + tipY * 0.7, y - tipY * 0.55 - tipX * 0.7);
          context.fill();
        } else {
          context.fillRect(x, y, size, size);
        }
      }
    }

    function animate(time: number) {
      if (!lastDraw) lastDraw = time;
      if (time - lastDraw >= 41) {
        elapsed += Math.min(time-lastDraw,85);
        draw(elapsed);
        lastDraw = time;
      }
      frame = requestAnimationFrame(animate);
    }

    function updateAnimation() {
      cancelAnimationFrame(frame);
      lastDraw = 0;
      if (visible && !reducedMotion.matches && !document.hidden) {
        frame = requestAnimationFrame(animate);
      } else if (visible) {
        draw(0);
      }
    }

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw(reducedMotion.matches ? 0 : elapsed);
    }

    const resizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updateAnimation();
    });
    resizeObserver.observe(canvas);
    visibilityObserver.observe(canvas);
    reducedMotion.addEventListener("change", updateAnimation);
    document.addEventListener("visibilitychange", updateAnimation);
    resize();
    updateAnimation();

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      reducedMotion.removeEventListener("change", updateAnimation);
      document.removeEventListener("visibilitychange", updateAnimation);
    };
  }, []);

  return <canvas ref={canvasRef} className="propulsion-canvas block h-full w-full" aria-hidden="true" />;
}

// A lightweight, inert trail that echoes the particles in the propulsion field.
type WakeParticle = {
  x:number; y:number; vx:number; vy:number;
  remaining:number; lifetime:number; radius:number; shade:number;
};

export function CursorWake() {
  const canvasRef=useRef<HTMLCanvasElement>(null);

  useEffect(()=>{
    const canvas=canvasRef.current;
    const ctx=canvas?.getContext("2d");
    if(!canvas||!ctx)return;
    const finePointer=window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const particles:WakeParticle[]=[];
    const target={x:0,y:0};
    const follower={x:0,y:0};
    const colors=["81, 201, 185","121, 239, 211","193, 255, 235","236, 255, 250"];
    let width=0,height=0,raf=0,lastFrame=0,initialized=false,inside=false,carry=0;
    const enabled=()=>finePointer.matches&&!reducedMotion.matches&&!document.hidden;

    function clear(){
      cancelAnimationFrame(raf);
      raf=0;lastFrame=0;initialized=false;inside=false;carry=0;
      particles.length=0;
      ctx!.clearRect(0,0,width,height);
    }

    function resize(){
      if(!canvas||!ctx)return;
      width=window.innerWidth;height=window.innerHeight;
      const ratio=Math.min(window.devicePixelRatio||1,1.5);
      canvas.width=Math.round(width*ratio);
      canvas.height=Math.round(height*ratio);
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.clearRect(0,0,width,height);
    }

    function emit(x:number,y:number,dx:number,dy:number){
      const lifetime=0.68+Math.random()*.63;
      const spread=5+Math.random()*8;
      const angle=Math.random()*Math.PI*2;
      particles.push({
        x:x+Math.cos(angle)*spread,y:y+Math.sin(angle)*spread,
        vx:Math.cos(angle)*(4+Math.random()*8)-dx*.035,
        vy:Math.sin(angle)*(4+Math.random()*8)-dy*.035,
        remaining:lifetime,lifetime,radius:.68+Math.random()*1.4,
        shade:Math.random()<.15?3:Math.floor(Math.random()*3)
      });
      if(particles.length>132)particles.splice(0,particles.length-132);
    }

    function draw(time:number){
      raf=0;
      if(!enabled()){clear();return;}
      const dt=lastFrame?Math.min((time-lastFrame)/1000,.05):1/60;
      lastFrame=time;
      const prevX=follower.x,prevY=follower.y;
      if(inside){
        // Exponential ease gives the wake a gentle delay instead of a rigid cursor attachment.
        const easing=1-Math.exp(-dt*17);
        follower.x+=(target.x-follower.x)*easing;
        follower.y+=(target.y-follower.y)*easing;
        const dx=follower.x-prevX,dy=follower.y-prevY;
        const distance=Math.hypot(dx,dy);
        if(distance>.10){
          const spacing=4.5;
          carry+=distance;
          const count=Math.min(14,Math.floor(carry/spacing));
          for(let i=0;i<count;i++){
            const portion=(i+1)/Math.max(count,1);
            emit(prevX+dx*portion,prevY+dy*portion,dx/dt,dy/dt);
          }
          carry%=spacing;
        }
      }
      ctx!.clearRect(0,0,width,height);
      ctx!.globalCompositeOperation="lighter";
      for(let i=particles.length-1;i>=0;i--){
        const p=particles[i];
        p.remaining-=dt;
        if(p.remaining<=0){particles.splice(i,1);continue;}
        p.vx*=Math.exp(-dt*2.6);p.vy*=Math.exp(-dt*2.6);
        p.x+=p.vx*dt;p.y+=p.vy*dt;
        const fade=Math.pow(p.remaining/p.lifetime,1.55);
        const alpha=fade*.63;
        const radius=p.radius*(.65+fade*.35);
        // Draw tiny soft halos behind the sharper points; don't replace the system cursor.
        ctx!.fillStyle=`rgba(${colors[p.shade]},${alpha*.11})`;
        ctx!.beginPath();ctx!.arc(p.x,p.y,radius*3.2,0,Math.PI*2);ctx!.fill();
        ctx!.fillStyle=`rgba(${colors[p.shade]},${alpha})`;
        ctx!.beginPath();ctx!.arc(p.x,p.y,radius,0,Math.PI*2);ctx!.fill();
      }
      ctx!.globalCompositeOperation="source-over";
      const stillFollowing=inside&&Math.hypot(target.x-follower.x,target.y-follower.y)>.4;
      if(particles.length||stillFollowing)raf=requestAnimationFrame(draw);
      else{lastFrame=0;ctx!.clearRect(0,0,width,height);}
    }

    function move(e:PointerEvent){
      if(!enabled()||e.pointerType!=="mouse")return;
      target.x=e.clientX;target.y=e.clientY;inside=true;
      if(!initialized){
        initialized=true;follower.x=target.x;follower.y=target.y;
        for(let i=0;i<5;i++)emit(target.x,target.y,0,0);
      }
      if(!raf)raf=requestAnimationFrame(draw);
    }

    function leave(){inside=false;initialized=false;carry=0;}
    function onPointerOut(e:PointerEvent){if(e.relatedTarget===null)leave();}
    function onPreference(){
      if(!enabled()){clear();canvas!.style.display="none";}
      else{canvas!.style.display="block";resize();}
    }

    onPreference();
    window.addEventListener("pointermove",move,{passive:true});
    window.addEventListener("pointerout",onPointerOut,{passive:true});
    window.addEventListener("blur",leave);
    window.addEventListener("resize",resize,{passive:true});
    reducedMotion.addEventListener("change",onPreference);
    finePointer.addEventListener("change",onPreference);
    document.addEventListener("visibilitychange",onPreference);
    return ()=>{
      clear();
      window.removeEventListener("pointermove",move);
      window.removeEventListener("pointerout",onPointerOut);
      window.removeEventListener("blur",leave);
      window.removeEventListener("resize",resize);
      reducedMotion.removeEventListener("change",onPreference);
      finePointer.removeEventListener("change",onPreference);
      document.removeEventListener("visibilitychange",onPreference);
    };
  },[]);

  return <canvas ref={canvasRef} aria-hidden="true" className="cursor-wake" style={{
    position:"fixed",inset:0,width:"100%",height:"100%",pointerEvents:"none",
    zIndex:48,display:"none"
  }}/>;
}
