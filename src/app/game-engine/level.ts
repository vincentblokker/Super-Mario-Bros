import { Camera } from './camera';
import { TileCollider } from './tile-collider';
import { TileResolver } from './tile-resolver';
import { Entity } from './entity';
import { Goomba } from './entities/goomba';

export class Level {
    private sprite: HTMLImageElement;
    public isLoaded = false;

    // Approximate width of World 1-1 in pixels (Standard block is 16px)
    // We'll update this once image loads
    public width: number = 3376;
    public tileCollider: TileCollider;
    private tiles: TileResolver;

    public entities = new Set<Entity>();

    constructor() {
        this.sprite = new Image();
        this.sprite.src = 'assets/sprites/world-1-1.png';
        this.sprite.onload = () => {
            this.isLoaded = true;
            this.width = this.sprite.width;
        };

        // Initialize Collision Map
        const matrix = [];
        for (let x = 0; x < 250; x++) {
            matrix[x] = new Array(15).fill(null);
            // Floor
            if (x < 69 || x > 71) {
                matrix[x][13] = { type: 'ground' };
                matrix[x][14] = { type: 'ground' };
            }
        }

        // Pipe
        matrix[28][12] = { type: 'ground' };
        matrix[29][12] = { type: 'ground' };

        this.tiles = new TileResolver(matrix);
        this.tileCollider = new TileCollider(this.tiles);

        this.setupEntities();
    }

    private setupEntities(): void {
        // Add a test Goomba
        const g = new Goomba(200, 100);
        this.entities.add(g);

        const g2 = new Goomba(400, 100);
        this.entities.add(g2);
    }

    public update(dt: number): void {
        this.entities.forEach(entity => {
            entity.update(dt, this);
        });

        this.entities.forEach(entity => {
            this.entities.forEach(candidate => {
                if (entity === candidate) return;

                if (this.checkOverlap(entity, candidate)) {
                    entity.collides(candidate);
                }
            });
        });

        // Remove dead entities
        this.entities.forEach(entity => {
            if (entity.isDead) {
                this.entities.delete(entity);
            }
        });
    }

    private checkOverlap(e1: Entity, e2: Entity): boolean {
        return e1.pos.x < e2.pos.x + e2.size.x &&
            e1.pos.x + e1.size.x > e2.pos.x &&
            e1.pos.y < e2.pos.y + e2.size.y &&
            e1.pos.y + e1.size.y > e2.pos.y;
    }

    public draw(ctx: CanvasRenderingContext2D, camera: Camera): void {
        if (!this.isLoaded) return;

        // Draw Background
        ctx.drawImage(
            this.sprite,
            camera.x, 0, 256, 240,
            0, 0, 256, 240
        );

        // Draw Entities
        ctx.save();
        ctx.translate(-camera.x, -camera.y);
        this.entities.forEach(entity => {
            entity.draw(ctx);
        });
        ctx.restore();
    }
}
