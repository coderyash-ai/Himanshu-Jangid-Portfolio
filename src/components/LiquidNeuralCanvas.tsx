import React, { useEffect, useRef } from 'react';

interface LiquidNeuralCanvasProps {
  className?: string;
  interactive?: boolean;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  pulseSpeed: number;
  angle: number;
  orbitRadius: number;
  orbitSpeed: number;
}

interface Filament {
  fromNode: number;
  toNode: number;
  pulsePos: number;
  speed: number;
  color: string;
}

export const LiquidNeuralCanvas: React.FC<LiquidNeuralCanvasProps> = ({
  className = '',
  interactive = true,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; targetX: number; targetY: number; isHovered: boolean }>({
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    isHovered: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 600);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };

    window.addEventListener('resize', handleResize);

    // Initialize mouse position to center
    mouseRef.current.x = width / 2;
    mouseRef.current.y = height / 2;
    mouseRef.current.targetX = width / 2;
    mouseRef.current.targetY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.targetX = e.clientX - rect.left;
      mouseRef.current.targetY = e.clientY - rect.top;
      mouseRef.current.isHovered = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.isHovered = false;
      mouseRef.current.targetX = width / 2;
      mouseRef.current.targetY = height / 2;
    };

    if (interactive && canvas) {
      canvas.addEventListener('mousemove', handleMouseMove);
      canvas.addEventListener('mouseleave', handleMouseLeave);
    }

    // Color palette for neural system
    const colors = [
      '#00F0FF', // Electric Cyan
      '#00FF87', // Emerald Green
      '#8A2BE2', // Neon Violet
      '#38BDF8', // Sky Blue
      '#A855F7', // Purple
    ];

    // Create particles in multi-layered orbital shells
    const particleCount = 48;
    const particles: Particle[] = [];

    for (let i = 0; i < particleCount; i++) {
      const angle = (i / particleCount) * Math.PI * 2 + Math.random() * 0.5;
      const orbitRadius = 40 + Math.random() * 150;
      particles.push({
        x: width / 2 + Math.cos(angle) * orbitRadius,
        y: height / 2 + Math.sin(angle) * orbitRadius,
        originX: width / 2 + Math.cos(angle) * orbitRadius,
        originY: height / 2 + Math.sin(angle) * orbitRadius,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 3 + 2,
        color: colors[i % colors.length],
        alpha: Math.random() * 0.6 + 0.4,
        pulseSpeed: 0.02 + Math.random() * 0.03,
        angle,
        orbitRadius,
        orbitSpeed: (0.004 + Math.random() * 0.008) * (i % 2 === 0 ? 1 : -1),
      });
    }

    // Create filaments (conduits) connecting nearby nodes
    const filaments: Filament[] = [];
    for (let i = 0; i < particleCount; i++) {
      for (let j = i + 1; j < particleCount; j++) {
        if (Math.abs(particles[i].orbitRadius - particles[j].orbitRadius) < 60 && Math.random() > 0.65) {
          filaments.push({
            fromNode: i,
            toNode: j,
            pulsePos: Math.random(),
            speed: 0.008 + Math.random() * 0.015,
            color: particles[i].color,
          });
        }
      }
    }

    let time = 0;

    const render = () => {
      time += 0.02;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;

      // Calculate core shift influenced by mouse
      const mouseOffsetX = (mouseRef.current.x - centerX) * 0.25;
      const mouseOffsetY = (mouseRef.current.y - centerY) * 0.25;
      const coreX = centerX + mouseOffsetX;
      const coreY = centerY + mouseOffsetY;

      // 1. Draw Liquid Glass Neural Blobs in Background (Refractive Glows)
      for (let b = 0; b < 3; b++) {
        const blobAngle = time * 0.5 + (b * Math.PI * 2) / 3;
        const blobDist = 70 + Math.sin(time + b) * 25;
        const bx = coreX + Math.cos(blobAngle) * blobDist;
        const by = coreY + Math.sin(blobAngle) * blobDist;
        const bRadius = 60 + Math.cos(time * 0.8 + b) * 20;

        const radialGlow = ctx.createRadialGradient(bx, by, 0, bx, by, bRadius);
        if (b === 0) {
          radialGlow.addColorStop(0, 'rgba(0, 240, 255, 0.22)');
          radialGlow.addColorStop(0.6, 'rgba(0, 240, 255, 0.06)');
          radialGlow.addColorStop(1, 'rgba(0, 240, 255, 0)');
        } else if (b === 1) {
          radialGlow.addColorStop(0, 'rgba(138, 43, 226, 0.22)');
          radialGlow.addColorStop(0.6, 'rgba(138, 43, 226, 0.06)');
          radialGlow.addColorStop(1, 'rgba(138, 43, 226, 0)');
        } else {
          radialGlow.addColorStop(0, 'rgba(0, 255, 135, 0.18)');
          radialGlow.addColorStop(0.6, 'rgba(0, 255, 135, 0.04)');
          radialGlow.addColorStop(1, 'rgba(0, 255, 135, 0)');
        }

        ctx.fillStyle = radialGlow;
        ctx.beginPath();
        ctx.arc(bx, by, bRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Draw Central 3D Liquid Neural Core
      const coreRadius = 46 + Math.sin(time * 2) * 4;

      // Outer glass refraction aura
      const auraGradient = ctx.createRadialGradient(coreX, coreY, coreRadius * 0.5, coreX, coreY, coreRadius * 2.2);
      auraGradient.addColorStop(0, 'rgba(0, 240, 255, 0.25)');
      auraGradient.addColorStop(0.5, 'rgba(138, 43, 226, 0.15)');
      auraGradient.addColorStop(1, 'rgba(7, 9, 14, 0)');

      ctx.fillStyle = auraGradient;
      ctx.beginPath();
      ctx.arc(coreX, coreY, coreRadius * 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Liquid refractive inner body
      const coreGrad = ctx.createRadialGradient(coreX - 12, coreY - 12, 4, coreX, coreY, coreRadius);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      coreGrad.addColorStop(0.25, 'rgba(0, 240, 255, 0.85)');
      coreGrad.addColorStop(0.65, 'rgba(138, 43, 226, 0.6)');
      coreGrad.addColorStop(1, 'rgba(7, 9, 14, 0.85)');

      ctx.save();
      ctx.shadowColor = '#00F0FF';
      ctx.shadowBlur = 24;
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      // Draw organic liquid polygon / deformed circle
      const points = 16;
      for (let p = 0; p < points; p++) {
        const pAngle = (p / points) * Math.PI * 2;
        const distortion = Math.sin(pAngle * 3 + time * 2) * 5 + Math.cos(pAngle * 2 - time) * 3;
        const px = coreX + Math.cos(pAngle) * (coreRadius + distortion);
        const py = coreY + Math.sin(pAngle) * (coreRadius + distortion);
        if (p === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();

      // Glowing Glass Specular Highlight (Skeuomorphic Chrome Sheen)
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(coreX - 10, coreY - 10, coreRadius * 0.45, Math.PI * 1.1, Math.PI * 1.8);
      ctx.stroke();
      ctx.restore();

      // 3. Update & Draw Orbital Nodes
      particles.forEach((p) => {
        p.angle += p.orbitSpeed;
        const currentDist = p.orbitRadius + Math.sin(time + p.angle * 2) * 12;
        p.x = coreX + Math.cos(p.angle) * currentDist;
        p.y = coreY + Math.sin(p.angle) * (currentDist * 0.75); // slight 3D perspective ellipse

        // Dynamic mouse attraction
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const distToMouse = Math.sqrt(dx * dx + dy * dy);
        if (distToMouse < 100 && mouseRef.current.isHovered) {
          const force = (100 - distToMouse) / 100;
          p.x += (dx / distToMouse) * force * 15;
          p.y += (dy / distToMouse) * force * 15;
        }

        // Draw node
        ctx.save();
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 8;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 4. Draw Filaments & Travelling Data Pulses
      filaments.forEach((f) => {
        const p1 = particles[f.fromNode];
        const p2 = particles[f.toNode];
        if (!p1 || !p2) return;

        // Base Conduit Line
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        // Data Pulse Packet travelling on conduit
        f.pulsePos = (f.pulsePos + f.speed) % 1;
        const pulseX = p1.x + (p2.x - p1.x) * f.pulsePos;
        const pulseY = p1.y + (p2.y - p1.y) * f.pulsePos;

        ctx.save();
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 10;
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 5. Connect Core to closest key nodes with glowing neon links
      for (let i = 0; i < 6; i++) {
        const targetP = particles[i * 6];
        if (targetP) {
          const linkGrad = ctx.createLinearGradient(coreX, coreY, targetP.x, targetP.y);
          linkGrad.addColorStop(0, 'rgba(0, 240, 255, 0.6)');
          linkGrad.addColorStop(1, 'rgba(138, 43, 226, 0.1)');

          ctx.strokeStyle = linkGrad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(coreX, coreY);
          ctx.lineTo(targetP.x, targetP.y);
          ctx.stroke();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (canvas) {
        canvas.removeEventListener('mousemove', handleMouseMove);
        canvas.removeEventListener('mouseleave', handleMouseLeave);
      }
      cancelAnimationFrame(animationFrameId);
    };
  }, [interactive]);

  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="w-full h-full cursor-crosshair block"
        style={{ pointerEvents: interactive ? 'auto' : 'none' }}
      />
    </div>
  );
};
