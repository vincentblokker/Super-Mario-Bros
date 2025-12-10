import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameLoopService } from '../../game-engine/game-loop.service';
import { InputService } from '../../core/input.service';
import { Mario } from '../../game-engine/entities/mario';
import { Camera } from '../../game-engine/camera';
import { Level } from '../../game-engine/level';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="game-container">
      <canvas #gameCanvas width="256" height="240"></canvas>
    </div>
  `,
  styles: [`
    .game-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background-color: #000;
    }
    canvas {
      /* Scale up 3x for visibility on modern screens (256x240 -> 768x720) */
      width: 768px;
      height: 720px; 
      image-rendering: pixelated; /* Essential for retro look */
      background-color: #5C94FC; /* Classic Mario Sky Blue */
    }
  `]
})
export class GameComponent implements AfterViewInit, OnDestroy {
  @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private loopSubscription: any;

  // Game Objects
  private mario!: Mario;
  private camera!: Camera;
  private level!: Level;

  constructor(
    private gameLoop: GameLoopService,
    private input: InputService // Injected to ensure it starts listening
  ) { }

  ngAfterViewInit(): void {
    const canvas = this.canvasRef.nativeElement;
    this.ctx = canvas.getContext('2d') as CanvasRenderingContext2D;
    this.ctx.imageSmoothingEnabled = false; // Ensure sharp pixels

    // Initialize Game Objects
    this.level = new Level();
    this.camera = new Camera(this.level.width);
    this.mario = new Mario(32, 208, this.input);
    this.level.entities.add(this.mario);

    // Start the game loop
    this.gameLoop.start();

    // Subscribe to Render updates
    this.loopSubscription = this.gameLoop.render$.subscribe((dt) => {
      this.update(dt);
      this.render();
    });
  }

  private update(dt: number): void {
    this.level.update(dt);

    // Update Camera to follow Mario
    this.camera.lookAt(this.mario);
  }

  private render(): void {
    // Clear screen
    this.ctx.clearRect(0, 0, 256, 240);

    // Draw Level (Background + Entities)
    this.level.draw(this.ctx, this.camera);

    // Debug Info
    this.ctx.fillStyle = 'white';
    this.ctx.font = '10px monospace';
    this.ctx.fillText(`Cam X: ${Math.round(this.camera.x)}`, 10, 10);
    this.ctx.fillText(`Mario X: ${Math.round(this.mario.pos.x)}`, 10, 20);
  }

  ngOnDestroy(): void {
    this.gameLoop.stop();
    if (this.loopSubscription) {
      this.loopSubscription.unsubscribe();
    }
  }
}
