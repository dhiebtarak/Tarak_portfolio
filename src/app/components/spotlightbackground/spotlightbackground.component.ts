import { Component, AfterViewInit, OnDestroy, NgZone, ViewChild, ElementRef } from '@angular/core';

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  connections: Node[];
  opacity: number;
  baseSize: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  hue: number;
}

@Component({
  selector: 'app-spotlightbackground',
  standalone: true,
  templateUrl: './spotlightbackground.component.html',
  styleUrls: ['./spotlightbackground.component.scss']
})
export class SpotlightBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('netCanvas', { static: false }) canvasRef?: ElementRef<HTMLCanvasElement>;

  private canvas?: HTMLCanvasElement;
  private ctx?: CanvasRenderingContext2D;
  private nodes: Node[] = [];
  private particles: Particle[] = [];
  private animationId?: number;
  private mouseX = 0;
  private mouseY = 0;
  private prevMouseX = 0;
  private prevMouseY = 0;
  private time = 0;
  private gradientOffset = 0;
  private maxParticles = 50;

  // Bind event handlers once for add/remove
  private boundMouseMove = this.onMouseMove.bind(this);
  private boundResize = this.onResize.bind(this);

  constructor(private ngZone: NgZone) {}

  ngAfterViewInit() {
    setTimeout(() => {
      this.canvas = this.canvasRef?.nativeElement;
      if (this.canvas) {
        const context = this.canvas.getContext('2d');
        if (context) {
          this.ctx = context;
          this.resizeCanvas();

          // Initialize mouse to center for visible effect without movement
          this.mouseX = this.canvas.width / 2;
          this.mouseY = this.canvas.height / 2;
          this.prevMouseX = this.mouseX;
          this.prevMouseY = this.mouseY;

          // Simple test drawing to verify canvas visible
          this.ctx.fillStyle = '#0f0';
          this.ctx.fillRect(10, 10, 100, 100);

          this.initNodes();
          this.animate();
          this.addEventListeners();
        } else {
          console.error('Failed to get 2D context');
        }
      } else {
        console.error('Canvas element not found - check template');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.removeEventListeners();
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
    }
  }

  private resizeCanvas() {
    if (!this.canvas || !this.ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = this.canvas.getBoundingClientRect();
    this.canvas.width = rect.width * dpr;
    this.canvas.height = rect.height * dpr;
    this.canvas.style.width = `${rect.width}px`;
    this.canvas.style.height = `${rect.height}px`;
    this.ctx.scale(dpr, dpr);
    console.log('Canvas resized with DPR:', this.canvas.width, this.canvas.height);
  }

  private initNodes() {
    this.nodes = [];
    const numNodes = 100;
    const width = this.canvas!.width / (window.devicePixelRatio || 1);
    const height = this.canvas!.height / (window.devicePixelRatio || 1);

    for (let i = 0; i < numNodes; i++) {
      const node: Node = {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        connections: [],
        opacity: Math.random() * 0.3 + 0.1,
        baseSize: Math.random() * 1.5 + 1,
        phase: Math.random() * Math.PI * 2
      };
      this.nodes.push(node);
    }

    this.nodes.forEach((node, i) => {
      for (let j = i + 1; j < this.nodes.length; j++) {
        const dist = Math.hypot(node.x - this.nodes[j].x, node.y - this.nodes[j].y);
        if (dist < 180) {
          node.connections.push(this.nodes[j]);
          this.nodes[j].connections.push(node);
        }
      }
    });
    console.log('Nodes initialized:', this.nodes.length);
  }

  private createParticles(x: number, y: number, count: number = 3) {
    if (this.particles.length >= this.maxParticles) return;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 2 + 1;
      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 1,
        maxLife: Math.random() * 60 + 40,
        size: Math.random() * 2 + 1,
        hue: Math.random() * 60 + 180
      });
    }
  }

  private animate() {
    this.animationId = requestAnimationFrame(() => this.animate());
    this.time += 0.016;
    this.gradientOffset += 0.0005;

    if (!this.ctx || !this.canvas) return;

    const width = this.canvas!.width / (window.devicePixelRatio || 1);
    const height = this.canvas!.height / (window.devicePixelRatio || 1);

    // Dynamic gradient for background
    const gradient = this.ctx.createLinearGradient(
      0, 0,
      width * Math.cos(this.gradientOffset),
      height * Math.sin(this.gradientOffset)
    );
    gradient.addColorStop(0, 'rgba(6, 11, 25, 0.95)');
    gradient.addColorStop(0.5, 'rgba(10, 15, 35, 0.95)');
    gradient.addColorStop(1, 'rgba(15, 20, 45, 0.95)');
    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, width, height);

    const mouseMoved = Math.hypot(this.mouseX - this.prevMouseX, this.mouseY - this.prevMouseY) > 2;
    if (mouseMoved && Math.random() > 0.7) {
      this.createParticles(this.mouseX, this.mouseY, 2);
    }
    this.prevMouseX = this.mouseX;
    this.prevMouseY = this.mouseY;

    this.updateParticles();
    this.updateNodes();
    this.drawConnections();
    this.drawNodes();
    this.drawMouseGlow();
  }

  private updateParticles() {
    this.particles = this.particles.filter(p => p.life > 0);

    this.particles.forEach(particle => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vx *= 0.98;
      particle.vy *= 0.98;
      particle.life--;

      const alpha = particle.life / particle.maxLife;
      this.ctx!.beginPath();
      this.ctx!.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      this.ctx!.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${alpha * 0.8})`;
      this.ctx!.shadowBlur = 10;
      this.ctx!.shadowColor = `hsla(${particle.hue}, 70%, 60%, ${alpha})`;
      this.ctx!.fill();
      this.ctx!.shadowBlur = 0;
    });
  }

  private updateNodes() {
    const mouseDistThreshold = 120;
    const width = this.canvas!.width / (window.devicePixelRatio || 1);
    const height = this.canvas!.height / (window.devicePixelRatio || 1);

    this.nodes.forEach(node => {
      const distToMouse = Math.hypot(node.x - this.mouseX, node.y - this.mouseY);

      if (distToMouse < mouseDistThreshold) {
        const angle = Math.atan2(node.y - this.mouseY, node.x - this.mouseX);
        const force = (mouseDistThreshold - distToMouse) / mouseDistThreshold;
        node.vx += Math.cos(angle) * force * 0.5;
        node.vy += Math.sin(angle) * force * 0.5;
      }

      node.vx += (Math.random() - 0.5) * 0.03;
      node.vy += (Math.random() - 0.5) * 0.03;
      node.x += node.vx;
      node.y += node.vy;
      node.vx *= 0.96;
      node.vy *= 0.96;

      if (node.x < 0 || node.x > width) node.vx *= -1;
      if (node.y < 0 || node.y > height) node.vy *= -1;
      node.x = Math.max(0, Math.min(width, node.x));
      node.y = Math.max(0, Math.min(height, node.y));

      node.opacity = 0.1 + Math.abs(Math.sin(this.time * 1.5 + node.phase)) * 0.3;
    });
  }

  private drawConnections() {
    const mouseDistThreshold = 120;

    this.nodes.forEach(node => {
      node.connections.forEach(conn => {
        const dist = Math.hypot(node.x - conn.x, node.y - conn.y);
        if (dist > 180) return;

        const distToMouse1 = Math.hypot(node.x - this.mouseX, node.y - this.mouseY);
        const distToMouse2 = Math.hypot(conn.x - this.mouseX, conn.y - this.mouseY);
        const mouseProximity = Math.min(distToMouse1, distToMouse2);

        let lineOpacity = (1 - dist / 180) * node.opacity * conn.opacity * 0.4;
        let hue = 210;

        if (mouseProximity < mouseDistThreshold) {
          const proximityFactor = 1 - (mouseProximity / mouseDistThreshold);
          lineOpacity *= (1 + proximityFactor * 4);
          hue = 180 + proximityFactor * 60;

          this.ctx!.shadowBlur = 5 * proximityFactor;
          this.ctx!.shadowColor = `hsla(${hue}, 80%, 60%, ${lineOpacity})`;
        }

        const gradient = this.ctx!.createLinearGradient(node.x, node.y, conn.x, conn.y);
        gradient.addColorStop(0, `hsla(${hue}, 70%, 60%, ${lineOpacity})`);
        gradient.addColorStop(0.5, `hsla(${hue + 20}, 70%, 65%, ${lineOpacity * 1.2})`);
        gradient.addColorStop(1, `hsla(${hue}, 70%, 60%, ${lineOpacity})`);

        this.ctx!.strokeStyle = gradient;
        this.ctx!.lineWidth = 1 + (lineOpacity * 2);
        this.ctx!.beginPath();
        this.ctx!.moveTo(node.x, node.y);
        this.ctx!.lineTo(conn.x, conn.y);
        this.ctx!.stroke();
        this.ctx!.shadowBlur = 0;
      });
    });
  }

  private drawNodes() {
    const mouseDistThreshold = 120;

    this.nodes.forEach(node => {
      const distToMouse = Math.hypot(node.x - this.mouseX, node.y - this.mouseY);
      let size = node.baseSize;
      let glowIntensity = 8;
      let hue = 210;

      if (distToMouse < mouseDistThreshold) {
        const proximityFactor = 1 - (distToMouse / mouseDistThreshold);
        size += proximityFactor * 2;
        glowIntensity += proximityFactor * 20;
        hue = 180 + proximityFactor * 60;
      }

      const pulseSize = size + Math.sin(this.time * 3 + node.phase) * 0.3;

      this.ctx!.beginPath();
      this.ctx!.arc(node.x, node.y, pulseSize, 0, Math.PI * 2);
      this.ctx!.fillStyle = `hsla(${hue}, 70%, 65%, ${node.opacity})`;
      this.ctx!.shadowBlur = Math.min(glowIntensity, 12);
      this.ctx!.shadowColor = `hsla(${hue}, 80%, 60%, ${node.opacity * 0.8})`;
      this.ctx!.fill();
      this.ctx!.shadowBlur = 0;
    });
  }

  private drawMouseGlow() {
    const gradient = this.ctx!.createRadialGradient(
      this.mouseX, this.mouseY, 0,
      this.mouseX, this.mouseY, 150
    );
    gradient.addColorStop(0, 'rgba(100, 200, 255, 0.08)');
    gradient.addColorStop(0.5, 'rgba(80, 180, 255, 0.03)');
    gradient.addColorStop(1, 'rgba(60, 160, 255, 0)');

    this.ctx!.fillStyle = gradient;
    this.ctx!.fillRect(this.mouseX - 150, this.mouseY - 150, 300, 300);
  }

  private addEventListeners() {
    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('mousemove', this.boundMouseMove);
      window.addEventListener('resize', this.boundResize);
    });
  }

  private removeEventListeners() {
    window.removeEventListener('mousemove', this.boundMouseMove);
    window.removeEventListener('resize', this.boundResize);
  }

  private onMouseMove(event: MouseEvent) {
    if (!this.canvas) return;
    this.mouseX = event.clientX;
    this.mouseY = event.clientY;
  }

  private onResize() {
    this.resizeCanvas();
    this.initNodes();
  }
}
