import {
  Component,
  ElementRef,
  ViewChild,
  AfterViewInit,
  OnDestroy,
  HostListener,
  inject
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { GameService } from '../../core/services/game.service';

enum GameState {
  RUNNING,
  GAME_OVER
}

@Component({
  selector: 'app-dino',
  standalone: true,
  imports: [CommonModule, MatButtonModule, RouterLink, MatSnackBarModule],
  templateUrl: './dino.component.html',
  styleUrl: './dino.component.scss'
})
export class DinoComponent implements AfterViewInit, OnDestroy {
  @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;

  private gameService = inject(GameService);
  private snackBar = inject(MatSnackBar);

  private ctx!: CanvasRenderingContext2D;
  private animationId = 0;

  private lastTime = 0;
  private obstacleTimer = 0;
  private obstacleInterval = 1200; // ms

  state: GameState = GameState.RUNNING;

  score = 0;
  gameSpeed = 300; // px por segundo

  canvasWidth = 800;
  canvasHeight = 300;
  groundY = 220;

  dino = {
    x: 60,
    y: this.groundY,
    width: 32,
    height: 48,
    dy: 0,
    gravity: 1800,
    jumpForce: 650,
    grounded: true
  };

  obstacles: Array<{ x: number; y: number; width: number; height: number }> = [];

  get isGameOver() {
    return this.state === GameState.GAME_OVER;
  }

  ngAfterViewInit(): void {
    this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
    this.restartGame();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animationId);
  }

  // INPUT
  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent) {
    if (event.code === 'Space') this.jump();
  }

  @HostListener('window:touchstart')
  onTouch() {
    this.jump();
  }

  jump() {
    if (this.dino.grounded && this.state === GameState.RUNNING) {
      this.dino.dy = -this.dino.jumpForce;
      this.dino.grounded = false;
    }
  }

  restartGame() {
    cancelAnimationFrame(this.animationId);

    this.state = GameState.RUNNING;
    this.score = 0;
    this.gameSpeed = 300;
    this.obstacles = [];
    this.obstacleTimer = 0;

    this.dino.y = this.groundY;
    this.dino.dy = 0;
    this.dino.grounded = true;

    this.lastTime = performance.now();
    this.loop(this.lastTime);
  }

  loop(time: number) {
    const delta = (time - this.lastTime) / 1000;
    this.lastTime = time;

    this.update(delta);
    this.draw();

    if (this.state === GameState.RUNNING) {
      this.animationId = requestAnimationFrame(t => this.loop(t));
    }
  }

  // --- UPDATE ---
  update(delta: number) {
    this.updateDino(delta);
    this.updateObstacles(delta);
    this.checkCollisions();

    this.score += Math.floor(delta * 100);
    this.gameSpeed += delta * 5; // dificuldade progressiva
  }

  updateDino(delta: number) {
    this.dino.dy += this.dino.gravity * delta;
    this.dino.y += this.dino.dy * delta;

    if (this.dino.y >= this.groundY) {
      this.dino.y = this.groundY;
      this.dino.dy = 0;
      this.dino.grounded = true;
    }
  }

  updateObstacles(delta: number) {
    this.obstacleTimer += delta * 1000;

    if (this.obstacleTimer >= this.obstacleInterval) {
      this.spawnObstacle();
      this.obstacleTimer = 0;
    }

    this.obstacles.forEach(obs => {
      obs.x -= this.gameSpeed * delta;
    });

    this.obstacles = this.obstacles.filter(obs => obs.x + obs.width > 0);
  }

  spawnObstacle() {
    this.obstacles.push({
      x: this.canvasWidth,
      y: this.groundY + 18,
      width: 22,
      height: 32
    });
  }

  checkCollisions() {
    for (const obs of this.obstacles) {
      const padding = 6; // hitbox mais justa
      if (
        this.dino.x + padding < obs.x + obs.width &&
        this.dino.x + this.dino.width - padding > obs.x &&
        this.dino.y + padding < obs.y + obs.height &&
        this.dino.y + this.dino.height - padding > obs.y
      ) {
        this.gameOver();
        break;
      }
    }
  }

  gameOver() {
    this.state = GameState.GAME_OVER;

    this.gameService.saveScore('dino', this.score).subscribe({
      next: () =>
        this.snackBar.open(`Pontuação salva: ${this.score}`, 'Top!', {
          duration: 3000
        }),
      error: err => console.error(err)
    });
  }

  // --- DRAW ---
  draw() {
    this.ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

    this.drawGround();
    this.drawDino();
    this.drawObstacles();
    this.drawScore();
  }

  drawGround() {
    this.ctx.fillStyle = '#9CA3AF';
    this.ctx.fillRect(0, this.groundY + this.dino.height, this.canvasWidth, 4);
  }

  drawDino() {
    this.ctx.fillStyle = '#4F46E5';
    this.ctx.fillRect(this.dino.x, this.dino.y, this.dino.width, this.dino.height);
  }

  drawObstacles() {
    this.ctx.fillStyle = '#DC2626';
    this.obstacles.forEach(obs => {
      this.ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
    });
  }

  drawScore() {
    this.ctx.fillStyle = '#111';
    this.ctx.font = '18px Arial';
    this.ctx.fillText(`Score: ${this.score}`, 650, 28);
  }
}
