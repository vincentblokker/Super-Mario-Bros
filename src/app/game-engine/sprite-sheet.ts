export class SpriteSheet {
    private image: HTMLImageElement;
    public isLoaded = false;
    private sprites = new Map<string, { x: number, y: number, w: number, h: number }>();
    private animations = new Map<string, string[]>();

    constructor(src: string) {
        this.image = new Image();
        this.image.src = src;
        this.image.onload = () => {
            this.isLoaded = true;
        };
    }

    public define(name: string, x: number, y: number, w: number, h: number): void {
        this.sprites.set(name, { x, y, w, h });
    }

    public defineAnim(name: string, frames: string[]): void {
        this.animations.set(name, frames);
    }

    public draw(name: string, ctx: CanvasRenderingContext2D, x: number, y: number, flip: boolean = false): void {
        const sprite = this.sprites.get(name);
        if (!sprite || !this.isLoaded) return;

        ctx.save();
        if (flip) {
            ctx.translate(x + sprite.w, y);
            ctx.scale(-1, 1);
            ctx.drawImage(
                this.image,
                sprite.x, sprite.y, sprite.w, sprite.h,
                0, 0, sprite.w, sprite.h
            );
        } else {
            ctx.drawImage(
                this.image,
                sprite.x, sprite.y, sprite.w, sprite.h,
                x, y, sprite.w, sprite.h
            );
        }
        ctx.restore();
    }

    public drawAnim(name: string, ctx: CanvasRenderingContext2D, x: number, y: number, distance: number, flip: boolean = false): void {
        const anim = this.animations.get(name);
        if (!anim) return;

        // Simple cycle based on distance/time (using a specialized index approach for better results usually, but distance works for running)
        // For now, let's assume the caller passes the frame name directly or we use a simple modulo on an index if we had one.
        // Actually, let's just expose a helper to get the frame name.
    }
}
