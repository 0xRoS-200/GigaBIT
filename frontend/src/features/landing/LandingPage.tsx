import { useEffect, useRef } from 'react';
import { AppleButton } from '../../components/ui/AppleButton';
import { GlassCard } from '../../components/liquid-glass';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';

const SplitText = ({ text }: { text: string }) => (
  <span>
    {text.split('').map((char, i) => (
      <span key={i} className="char inline-block">
        {char === ' ' ? '\u00A0' : char}
      </span>
    ))}
  </span>
);

class Vector {
  x: number;
  y: number;
  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
  }
  subtractNew(v: Vector) {
    return new Vector(this.x - v.x, this.y - v.y);
  }
}

class Noise {
  grad3: number[][];
  p: number[];
  perm: number[];
  constructor(r: typeof Math = Math) {
    this.grad3 = [[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0], 
                  [1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1], 
                  [0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]]; 
    this.p = [];
    for (let i=0; i<256; i++) {
      this.p[i] = Math.floor(r.random()*256);
    }
    this.perm = []; 
    for(let i=0; i<512; i++) {
      this.perm[i]=this.p[i & 255];
    }
  }
  
  dot(g: number[], x: number, y: number, z: number) {
    return g[0]*x + g[1]*y + g[2]*z; 
  }
  
  mix(a: number, b: number, t: number) {
    return (1.0-t)*a + t*b; 
  }
  
  fade(t: number) {
    return t*t*t*(t*(t*6.0-15.0)+10.0); 
  }
  
  noise(x: number, y: number, z: number) {
    let X = Math.floor(x); 
    let Y = Math.floor(y); 
    let Z = Math.floor(z); 

    x = x - X; 
    y = y - Y; 
    z = z - Z; 

    X = X & 255; 
    Y = Y & 255; 
    Z = Z & 255;

    const gi000 = this.perm[X+this.perm[Y+this.perm[Z]]] % 12; 
    const gi001 = this.perm[X+this.perm[Y+this.perm[Z+1]]] % 12; 
    const gi010 = this.perm[X+this.perm[Y+1+this.perm[Z]]] % 12; 
    const gi011 = this.perm[X+this.perm[Y+1+this.perm[Z+1]]] % 12; 
    const gi100 = this.perm[X+1+this.perm[Y+this.perm[Z]]] % 12; 
    const gi101 = this.perm[X+1+this.perm[Y+this.perm[Z+1]]] % 12; 
    const gi110 = this.perm[X+1+this.perm[Y+1+this.perm[Z]]] % 12; 
    const gi111 = this.perm[X+1+this.perm[Y+1+this.perm[Z+1]]] % 12; 

    const n000= this.dot(this.grad3[gi000], x, y, z); 
    const n100= this.dot(this.grad3[gi100], x-1, y, z); 
    const n010= this.dot(this.grad3[gi010], x, y-1, z); 
    const n110= this.dot(this.grad3[gi110], x-1, y-1, z); 
    const n001= this.dot(this.grad3[gi001], x, y, z-1); 
    const n101= this.dot(this.grad3[gi101], x-1, y, z-1); 
    const n011= this.dot(this.grad3[gi011], x, y-1, z-1); 
    const n111= this.dot(this.grad3[gi111], x-1, y-1, z-1); 

    const u = this.fade(x); 
    const v = this.fade(y); 
    const w = this.fade(z); 

    const nx00 = this.mix(n000, n100, u); 
    const nx01 = this.mix(n001, n101, u); 
    const nx10 = this.mix(n010, n110, u); 
    const nx11 = this.mix(n011, n111, u); 

    const nxy0 = this.mix(nx00, nx10, v); 
    const nxy1 = this.mix(nx01, nx11, v); 

    return this.mix(nxy0, nxy1, w); 
  }
}

class SurfacePoint {
  index: number;
  _acceleration: number = 0;
  _speed: number = 0;
  _height: number = 0;

  constructor(index: number, acceleration: number, speed: number, height?: number) {
    this.index = index;
    this.acceleration = acceleration;
    this.speed = speed;
    if (height !== undefined) this.height = height;
  }

  set height(value: number) {
    if(typeof value === 'number') this._height = value;
  }
  get height() {
    return this._height;
  }
  set speed(value: number) {
    if(typeof value === 'number') {
      this._speed = Math.min(Math.max(value, -2), 2);
    }
  }
  get speed() {
    return this._speed;
  }
  set acceleration(value: number) {
    if(typeof value === 'number') this._acceleration = value;
  }
  get acceleration() {
    return this._acceleration;
  }
}

class Surface {
  stage: HTMLCanvasElement;
  t: number = 0;
  noise: Noise;
  points: SurfacePoint[] = [];
  running: boolean = true;
  _oldMousePos: Vector = new Vector(0, 0);
  _elasticity: number = 0.00007;
  _friction: number = 0.0045;
  _numPoints: number = 0;
  _dimensions: Vector = new Vector(0,0);
  _width: number = 0;
  _height: number = 0;
  gradient: CanvasGradient | null = null;
  colour: string = '#000000';
  animationId: number = 0;
  onMouseMoveHandler: (e: PointerEvent) => void;

  constructor(canvas: HTMLCanvasElement, points = 5, dimensions: Vector) {
    this.stage = canvas;
    this.noise = new Noise();
    
    this.dimensions = dimensions;
    this.numPoints = points;
    this.initialise();

    this.onMouseMoveHandler = this.onMouseMove.bind(this);
    window.addEventListener('pointermove', this.onMouseMoveHandler);
  }

  initialise() {
    this.points = [];
    for(let i = 0; i <= this.numPoints; i++) {
      this.points.push(new SurfacePoint(i, 0, 0, Math.random() * 0.5));
    }
  }
  
  draw(ops: { name: string; params: unknown[] }[], ctx: CanvasRenderingContext2D) {
    ops.forEach(op => {
      (ctx as unknown as Record<string, (...args: unknown[]) => void>)[op.name](...op.params);
    });
  }

  render() {
    const ctx = this.stage.getContext('2d');
    if (!ctx) return;

    let y = 0;
    ctx.clearRect(0, 0, this.width, this.height);
    
    const ops: { name: string; params: unknown[] }[] = [];
    ops.push({ name: 'beginPath', params: [] });
    ops.push({ name: 'moveTo', params: [0, 0] });
    ops.push({ name: 'lineTo', params: [0, this.height * 0.38] });
    
    y = this.height * 0.38;
    this.t += 0.015;

    this.points.forEach((point, index) => {
      const left1 = this.points[index - 1];
      const right1 = this.points[index + 1];
      const left2 = this.points[index - 2];
      const right2 = this.points[index + 2];

      const left1Height = left1 ? left1.height : 0;
      const right1Height = right1 ? right1.height : 0;
      const left2Height = left2 ? left2.height : 0;
      const right2Height = right2 ? right2.height : 0;

      point.acceleration = (-0.3 * point.height + (left1Height - point.height) + (right1Height - point.height)) * this.elasticity - point.speed * this.friction;
      point.acceleration += (-0.3 * point.height + (left2Height - point.height) + (right2Height - point.height)) * (this.elasticity / 2) - point.speed * this.friction;

      point.speed += point.acceleration * 5;
      point.height += point.speed * 10;

      const p1 = new Vector(this.segWidth * (index - 1), y + left1Height);
      const p2 = new Vector(this.segWidth * index, y + point.height);
      const xc = (p1.x + p2.x) / 2;
      const yc = (p1.y + p2.y) / 2;
      ops.push({ name: 'quadraticCurveTo', params: [p1.x, p1.y, xc, yc] });
      
      let sp = this.noise.noise(p1.x * 0.01, p1.y * 0.01, this.t);
      sp *= sp;
      point.speed += sp * 0.05;
    });

    const p1 = new Vector(this.segWidth * this.numPoints, y + this.points[this.points.length - 1].height);
    const p2 = new Vector(this.segWidth * (this.numPoints + 1), y);
    const xc = (p1.x + p2.x) / 2;
    const yc = (p1.y + p2.y) / 2;
    ops.push({ name: 'quadraticCurveTo', params: [p1.x, p1.y, xc, yc] });
    
    ops.push({ name: 'lineTo', params: [this.width, 0] });
    ops.push({ name: 'lineTo', params: [0, 0] });
    ops.push({ name: 'closePath', params: [] });
        
    ctx.globalCompositeOperation = 'source-over';
    
    if(this.gradient) ctx.fillStyle = this.gradient;
    ctx.strokeStyle = 'rgba(251,146,60, 0.9)';
    ctx.lineWidth = 2;
    this.draw(ops, ctx);
    ctx.fill();
    ctx.stroke();

    
    

    if (this.running) {
      this.animationId = window.requestAnimationFrame(this.render.bind(this));
    }
  }

  onMouseMove(e: PointerEvent | MouseEvent) {
    const mousePos = new Vector(e.clientX, e.clientY);
    const difference = this.oldMousePos.subtractNew(mousePos);
    const offset = this.stage.getBoundingClientRect();

    const normalisedPos1 = mousePos.y - (offset.top + this.height / 2);
    const normalisedPos2 = this.oldMousePos.y - (offset.top + this.height / 2);

    const changed = normalisedPos1 * normalisedPos2 < 0;

    if (changed) {
      const closestPointIndex = Math.round(mousePos.x / (this.width / this.numPoints));
      const closestPoint = this.points[closestPointIndex];
      if (closestPoint) {
        const power = Math.min(Math.max(difference.y * 0.2, -1), 1);
        closestPoint.speed += -power;
      }
    }
    this.oldMousePos = mousePos;
  }

  destroy() {
    this.running = false;
    window.removeEventListener('pointermove', this.onMouseMoveHandler);
    if (this.animationId) window.cancelAnimationFrame(this.animationId);
  }

  set oldMousePos(value: Vector) { this._oldMousePos = value; }
  get oldMousePos() { return this._oldMousePos; }
  
  set elasticity(value: number) { this._elasticity = value; }
  get elasticity() { return this._elasticity; }
  
  set friction(value: number) { this._friction = value; }
  get friction() { return this._friction; }

  set numPoints(value: number) {
    const oldNumPoints = this._numPoints;
    if (oldNumPoints !== value) {
      this._numPoints = value;
      this.initialise();
    }
  }
  get numPoints() { return this._numPoints; }

  get segWidth() { return this.width / this.numPoints; }
  
  set dimensions(value: Vector) {
    this._dimensions = value;
    this.width = value.x;
    this.height = value.y;
  }
  get dimensions() { return this._dimensions; }

  set width(value: number) {
    this._width = value;
    this.stage.width = this._width;
  }
  get width() { return this._width; }
  
  set height(value: number) {
    this._height = value;
    this.stage.height = this._height;
    const ctx = this.stage.getContext('2d');
    if (ctx) {
      this.gradient = ctx.createLinearGradient(0, 0, 0, value * 0.38);
      this.gradient.addColorStop(0, '#f8fafc');
      this.gradient.addColorStop(1, '#fb923c');
    }
  }
  get height() { return this._height; }
}

export function LandingPage() {
  const navigate = useNavigate();
  const mainRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    let surface: Surface | null = null;
    if (canvasRef.current) {
      surface = new Surface(
        canvasRef.current,
        Math.floor(window.innerWidth / 50),
        new Vector(window.innerWidth, window.innerHeight)
      );
      surface.render();

      const handleResize = () => {
        if (surface) {
          surface.dimensions = new Vector(window.innerWidth, window.innerHeight);
        }
      };
      window.addEventListener('resize', handleResize);
    }

    const ctx = gsap.context(() => {
      gsap.defaults({ ease: "power2.out" });

      const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

      window.addEventListener("mousemove", (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;

        gsap.to('.hero-section', {
          x: (mouse.x - window.innerWidth / 2) * 0.02,
          y: (mouse.y - window.innerHeight / 2) * 0.02,
          duration: 0.6
        });

        gsap.to('.float-1', { x: (mouse.x - window.innerWidth / 2) * 0.04, y: (mouse.y - window.innerHeight / 2) * 0.04, duration: 0.6 });
        gsap.to('.float-2', { x: (mouse.x - window.innerWidth / 2) * -0.03, y: (mouse.y - window.innerHeight / 2) * -0.03, duration: 0.8 });
        gsap.to('.float-3', { x: (mouse.x - window.innerWidth / 2) * 0.02, y: (mouse.y - window.innerHeight / 2) * -0.02, duration: 0.7 });
        gsap.to('.float-4', { x: (mouse.x - window.innerWidth / 2) * -0.05, y: (mouse.y - window.innerHeight / 2) * 0.05, duration: 0.9 });
      });

      const btn = document.querySelector('.hero-cta');

      btn?.addEventListener("mousemove", (e: Event) => {
        const mouseEvent = e as MouseEvent;
        const rect = btn.getBoundingClientRect();
        const x = mouseEvent.clientX - rect.left - rect.width / 2;
        const y = mouseEvent.clientY - rect.top - rect.height / 2;

        gsap.to(btn, {
          x: x * 0.3,
          y: y * 0.3,
          duration: 0.3
        });
      });

      btn?.addEventListener("mouseleave", () => {
        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.3
        });
      });

      const tl = gsap.timeline();

      tl.from('.hero-logo', {
        scale: 1.8,
        opacity: 0,
        y: 80,
        delay: 0.5
      })
      .from('.hero-text .char', {
        y: 100,
        opacity: 0,
        stagger: 0.02
      }, '-=0.5')
      .from('.hero-sub', {
        y: 40,
        opacity: 0
      }, '-=0.5')
      .from('.hero-cta', {
        y: 30,
        opacity: 0
      }, '-=0.5');

      tl.to('.hero-section', {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        delay: 2
      });

      tl.fromTo('.scrub-section',
        { opacity: 0 },
        { opacity: 1 }
      );

      tl.from('.scrub-text .char', {
        y: 120,
        opacity: 0,
        stagger: 0.02
      });

      tl.to('.scrub-text', {
        y: -100,
        opacity: 0,
        delay: 2
      });

      tl.to('.scrub-section', { opacity: 0 })
        .fromTo('.features-section', { opacity: 0 }, { opacity: 1 });

      tl.from('.feature-card', {
        y: 80,
        scale: 0.85,
        opacity: 0,
        stagger: 0.2,
        ease: "back.out(1.7)"
      });

      tl.to('.features-section', {
        scale: 0.95,
        opacity: 0,
        delay: 3
      });

      tl.fromTo('.cta-section', { opacity: 0 }, { opacity: 1 })
        .from('.cta-content', {
          scale: 0.8,
          opacity: 0
        });

      tl.to('footer', { opacity: 1, duration: 1 });

    }, mainRef);

    return () => {
      document.body.style.overflow = '';
      if (surface) {
        surface.destroy();
        window.removeEventListener('resize', () => {});
      }
      ctx.revert();
    };
  }, []);

  return (
    <div ref={mainRef} className="w-full h-screen overflow-hidden relative bg-black text-white">

      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full z-0 pointer-events-none" 
        style={{ 
          filter: 'drop-shadow(0px 0px 15px rgba(251,146,60,0.5))',
          willChange: 'transform',
          transform: 'translateZ(0)'
        }} 
      />

      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <svg className="float-1 absolute w-[150px] opacity-40 top-16 left-16" viewBox="0 0 100 100">
          <text x="50%" y="50%" textAnchor="middle" fill="#1e293b" fontSize="40" fontWeight="bold">&lt;/&gt;</text>
        </svg>
        <svg className="float-2 absolute w-[120px] opacity-30 bottom-32 right-24" viewBox="0 0 100 100">
          <text x="50%" y="50%" textAnchor="middle" fill="#94a3b8" fontSize="40" fontWeight="bold">{`{ }`}</text>
        </svg>
        <svg className="float-3 absolute w-[100px] opacity-30 top-1/3 right-32" viewBox="0 0 100 100">
           <circle cx="50" cy="50" r="30" stroke="#475569" strokeWidth="4" fill="none" strokeDasharray="10 10" />
        </svg>
        <svg className="float-4 absolute w-[80px] opacity-20 bottom-40 left-32" viewBox="0 0 100 100">
           <path d="M20,20 L80,80 M80,20 L20,80" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
        </svg>
      </div>

      <section className="hero-section absolute inset-0 z-10 flex flex-col items-center justify-center text-center px-4">
        <img src="/logo.svg" className="hero-logo w-20 md:w-24 mb-6" alt="PlayLogix Logo" />

        <h1 className="hero-text text-4xl sm:text-5xl md:text-6xl font-black leading-tight">
          <SplitText text="Welcome to " />
          <span className="text-[#fb923c]">
            <SplitText text="PlayLogix." />
          </span>
        </h1>

        <p className="hero-sub mt-4 text-sm md:text-base text-gray-400">
          Hackathons. Built different.
        </p>

        <AppleButton
          size="lg"
          icon={<ArrowRight />}
          onClick={() => navigate('/dashboard')}
          className="hero-cta mt-6 pointer-events-auto"
        >
          Start Building
        </AppleButton>
      </section>

      <section className="scrub-section absolute inset-0 z-10 flex items-center justify-center opacity-0 bg-black text-white">
        <h2 className="scrub-text text-4xl sm:text-5xl md:text-6xl font-black text-center px-4">
          <SplitText text="From idea → execution." />
        </h2>
      </section>

      <section className="features-section absolute inset-0 z-10 flex items-center justify-center opacity-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 pointer-events-auto px-4 w-full max-w-5xl">
          {[
            "⚡ 24-Hour Vibe Coding",
            "🤖 Advanced GenAI",
            "🏆 Judged by PlayLogix Experts"
          ].map((f, i) => (
            <GlassCard key={i} live tint={0.25} className="feature-card p-6 md:p-8 text-white text-center font-semibold">
              {f}
            </GlassCard>
          ))}
        </div>
      </section>

      <section className="cta-section absolute inset-0 z-20 flex flex-col items-center justify-center opacity-0">
        <div className="cta-content text-center pointer-events-auto px-4">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Build. Ship. Win.</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-indigo-500/30"
          >
            Enter Workspace
          </button>
        </div>
      </section>

      <footer className="absolute bottom-6 w-full flex justify-center opacity-0 z-20">
        <p className="flex items-center gap-2 text-gray-400">
          Made with <Heart size={16} className="text-red-500 fill-current" /> by the PlayLogix team
        </p>
      </footer>

    </div>
  );
}