import { Vector2, BoundingBox } from './physics-types';

export abstract class Entity {
    public pos: Vector2;
    public vel: Vector2;
    public size: Vector2;

    // Physics traits
    protected gravity: number = 0;
    protected friction: number = 0;

    public isDead = false;

    constructor(x: number, y: number, w: number, h: number) {
        this.pos = { x, y };
        this.vel = { x: 0, y: 0 };
        this.size = { x: w, y: h };
    }

    public getBoundingBox(): BoundingBox {
        return {
            x: this.pos.x,
            y: this.pos.y,
            width: this.size.x,
            height: this.size.y
        };
    }

    public update(dt: number, level?: any): void {
        // Apply gravity
        this.vel.y += this.gravity * dt;

        // Apply velocity to position
        this.pos.x += this.vel.x * dt;
        this.pos.y += this.vel.y * dt;

    }

    public abstract draw(ctx: CanvasRenderingContext2D): void;

    public kill(): void {
        this.isDead = true;
    }

    public revive(): void {
        this.isDead = false;
    }

    public collides(candidate: Entity): void {
        // Default: Do nothing
    }

    public obstruct(side: string): void {
        // Default: Do nothing
    }
}
