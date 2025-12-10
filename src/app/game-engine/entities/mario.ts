import { Entity } from '../entity';
import { InputService } from '../../core/input.service';
import { SpriteSheet } from '../sprite-sheet';
import { Goomba } from './goomba';

export class Mario extends Entity {
    private readonly RUN_SPEED = 120;
    private readonly JUMP_FORCE = -240;
    private readonly MARIO_GRAVITY = 800;

    private isGrounded = false;
    private facingRight = true;
    private runAnimFrame = 0;
    private runAnimTimer = 0;

    private sprites: SpriteSheet;

    constructor(x: number, y: number, private input: InputService) {
        super(x, y, 16, 16);
        this.gravity = this.MARIO_GRAVITY;
        this.friction = 600;

        this.sprites = new SpriteSheet('assets/sprites/mario-luigi.png');
        this.defineSprites();
    }

    private defineSprites(): void {
        // Mario Small
        this.sprites.define('idle', 276, 44, 16, 16);
        this.sprites.define('run-1', 290, 44, 16, 16);
        this.sprites.define('run-2', 304, 44, 16, 16);
        this.sprites.define('run-3', 321, 44, 16, 16);
        this.sprites.define('jump', 355, 44, 16, 16);
        this.sprites.define('fall', 355, 44, 16, 16); // Using jump frame for now
    }

    public override update(dt: number, level: any): void {
        this.handleInput(dt, this.input);

        // Apply Gravity
        this.vel.y += this.gravity * dt;

        // Move X
        this.pos.x += this.vel.x * dt;
        if (level) {
            level.tileCollider.checkX(this);
        }

        // Move Y
        this.pos.y += this.vel.y * dt;
        if (level) {
            level.tileCollider.checkY(this);
        }

        // Check if we are "Grounded" by seeing if velocity was zeroed by collision
        // (Simplistic check: if we were falling and now vel.y is 0, we landed)
        // But for animations: checkY sets vel.y=0.
        // We need to know if we are on ground.
        // A simple way is to check 1 pixel below.
        // Or just trust vel.y === 0 for now (though jump apk gives negative vel).

        // Improve isGrounded logic
        // If vel.y is 0 AND we are not jumping (handled by collider stopping us)
        if (this.vel.y === 0) {
            this.isGrounded = true;
        } else {
            this.isGrounded = false;
        }

        // Animation Logic
        if (this.vel.x > 0) this.facingRight = true;
        if (this.vel.x < 0) this.facingRight = false;

        if (Math.abs(this.vel.x) > 10) {
            this.runAnimTimer += dt;
            if (this.runAnimTimer > 0.1) {
                this.runAnimFrame = (this.runAnimFrame + 1) % 3;
                this.runAnimTimer = 0;
            }
        } else {
            this.runAnimFrame = 0;
        }
    }

    override collides(candidate: Entity): void {
        if (candidate instanceof Goomba) {
            if (this.vel.y > 0 && this.pos.y + this.size.y < candidate.pos.y + candidate.size.y * 0.5) {
                // Stomp
                candidate.kill();
                this.vel.y = -200; // Bounce
            } else {
                // Hit
                this.kill();
            }
        }
    }

    override kill(): void {
        // Reset Level (Cheap way: Reload page or just reset pos)
        // For now, let's just reset position to start
        this.pos.x = 32;
        this.pos.y = 208;
        this.vel.x = 0;
        this.vel.y = 0;
    }

    private handleInput(dt: number, input: InputService): void {
        const axis = input.getAxisHorizontal();

        if (axis !== 0) {
            this.vel.x = axis * this.RUN_SPEED;
        } else {
            if (this.vel.x > 0) {
                this.vel.x = Math.max(0, this.vel.x - this.friction * dt);
            } else if (this.vel.x < 0) {
                this.vel.x = Math.min(0, this.vel.x + this.friction * dt);
            }
        }

        if (this.isGrounded && (input.isKeyDown(' ') || input.isKeyDown('ArrowUp'))) {
            this.vel.y = this.JUMP_FORCE;
            this.isGrounded = false;
        }
    }

    override draw(ctx: CanvasRenderingContext2D): void {
        let spriteName = 'idle';

        if (!this.isGrounded) {
            spriteName = 'jump';
        } else if (Math.abs(this.vel.x) > 10) {
            const frames = ['run-1', 'run-2', 'run-3'];
            spriteName = frames[this.runAnimFrame];
        }

        this.sprites.draw(spriteName, ctx, Math.floor(this.pos.x), Math.floor(this.pos.y), !this.facingRight);

        // Debug Box (Optional, commented out)
        // ctx.strokeStyle = 'red';
        // ctx.strokeRect(this.pos.x, this.pos.y, this.size.x, this.size.y);
    }
}
