import { Entity } from '../entity';
import { SpriteSheet } from '../sprite-sheet';

export class Goomba extends Entity {
    private sprites: SpriteSheet;
    private walkAnimTimer = 0;
    private walkAnimFrame = 0;

    private speed = -30;
    private isDying = false;
    private deadTimer = 0;

    constructor(x: number, y: number) {
        super(x, y, 16, 16);
        this.vel.x = this.speed;
        this.gravity = 800;

        this.sprites = new SpriteSheet('assets/sprites/enemies.png');
        this.defineSprites();
    }

    private defineSprites(): void {
        // Goomba Sprites (Standard NES layout usually: 0,16 and 16,16 for walk)
        this.sprites.define('walk-1', 0, 16, 16, 16);
        this.sprites.define('walk-2', 16, 16, 16, 16);
        this.sprites.define('flat', 32, 16, 16, 16);
    }

    public override update(dt: number, level: any): void {
        if (this.isDying) {
            this.deadTimer += dt;
            if (this.deadTimer > 0.5) {
                this.isDead = true; // Remove from level
            }
            return; // Don't move or interact
        }

        // Apply Gravity
        this.vel.y += this.gravity * dt;

        // Apply Horizontal Intent
        this.vel.x = this.speed;

        // Move X
        this.pos.x += this.vel.x * dt;
        if (level) {
            level.tileCollider.checkX(this);
        }

        // Check Collision Response logic:
        // If we hit a wall, `checkX` set `vel.x` to 0.
        if (this.vel.x === 0) {
            this.speed = -this.speed; // Turn around
        }

        // Move Y
        this.pos.y += this.vel.y * dt;
        if (level) {
            level.tileCollider.checkY(this);
        }

        // Animation
        this.walkAnimTimer += dt;
        if (this.walkAnimTimer > 0.15) {
            this.walkAnimFrame = (this.walkAnimFrame + 1) % 2;
            this.walkAnimTimer = 0;
        }
    }

    override kill(): void {
        this.isDying = true;
        this.vel.x = 0;
    }

    override draw(ctx: CanvasRenderingContext2D): void {
        if (this.isDying) {
            this.sprites.draw('flat', ctx, Math.floor(this.pos.x), Math.floor(this.pos.y));
            return;
        }

        const frame = this.walkAnimFrame === 0 ? 'walk-1' : 'walk-2';
        this.sprites.draw(frame, ctx, Math.floor(this.pos.x), Math.floor(this.pos.y));
    }
}
