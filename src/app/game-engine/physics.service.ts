import { Injectable } from '@angular/core';
import { BoundingBox } from './physics-types';

@Injectable({
    providedIn: 'root'
})
export class PhysicsService {

    constructor() { }

    public checkCollision(a: BoundingBox, b: BoundingBox): boolean {
        return (
            a.x < b.x + b.width &&
            a.x + a.width > b.x &&
            a.y < b.y + b.height &&
            a.y + a.height > b.y
        );
    }

    // Returns the intersection depth vector. 
    // If no collision, returns {x:0, y:0}
    // This helps knowing "how much" to push an entity out of a wall.
    public getIntersection(a: BoundingBox, b: BoundingBox): { x: number; y: number } {
        if (!this.checkCollision(a, b)) {
            return { x: 0, y: 0 };
        }

        const overlapX = Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x);
        const overlapY = Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y);

        return { x: overlapX, y: overlapY };
    }
}
