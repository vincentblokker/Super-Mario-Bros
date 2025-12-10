import { Entity } from './entity';

export class Camera {
    public x: number = 0;
    public y: number = 0;

    // Viewport size (NES Resolution)
    private readonly WIDTH = 256;
    private readonly HEIGHT = 240;

    constructor(private levelWidth: number) { }

    public lookAt(target: Entity): void {
        // Center the target horizontally
        // x = target.x - (screen_width / 2) + (target_width / 2)
        this.x = target.pos.x - (this.WIDTH / 2) + (target.size.x / 2);

        // Clamp to level bounds (0 to levelWidth - viewportWidth)
        this.x = Math.max(0, Math.min(this.x, this.levelWidth - this.WIDTH));

        // Vertical scrolling usually fixed in SMB level 1-1, but keeping y=0 for now
        this.y = 0;
    }
}
