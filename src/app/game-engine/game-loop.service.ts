import { Injectable, NgZone, OnDestroy } from '@angular/core';
import { Subject, Subscription } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class GameLoopService implements OnDestroy {
    public update$ = new Subject<number>(); // Emits deltaTime in seconds
    public render$ = new Subject<number>();

    private isRunning = false;
    private lastTime = 0;
    private animationFrameId: number | null = null;

    constructor(private ngZone: NgZone) { }

    public start(): void {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();

        // Run outside Angular to prevent Change Detection on every frame (60fps)
        this.ngZone.runOutsideAngular(() => {
            this.loop(this.lastTime);
        });
    }

    public stop(): void {
        this.isRunning = false;
        if (this.animationFrameId !== null) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = null;
        }
    }

    private loop = (timestamp: number): void => {
        if (!this.isRunning) return;

        // Calculate delta time in seconds
        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        // Cap deltaTime to prevent huge jumps (e.g. if tab was inactive)
        const cappedDelta = Math.min(deltaTime, 0.1);

        this.update$.next(cappedDelta);
        this.render$.next(cappedDelta);

        this.animationFrameId = requestAnimationFrame(this.loop);
    };

    ngOnDestroy(): void {
        this.stop();
    }
}
