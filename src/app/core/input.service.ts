import { Injectable, OnDestroy } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class InputService implements OnDestroy {
  private keys = new Map<string, boolean>();
  private readonly validKeys = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' ', 'Control', 'Shift', 'w', 'a', 's', 'd']);

  constructor() {
    this.initListeners();
  }

  private initListeners(): void {
    window.addEventListener('keydown', this.handleKeyDown);
    window.addEventListener('keyup', this.handleKeyUp);
  }

  private handleKeyDown = (event: KeyboardEvent): void => {
    if (this.validKeys.has(event.key)) {
      this.keys.set(event.key, true);
    }
  };

  private handleKeyUp = (event: KeyboardEvent): void => {
    if (this.validKeys.has(event.key)) {
      this.keys.set(event.key, false);
    }
  };

  public isKeyDown(key: string): boolean {
    return this.keys.get(key) || false;
  }

  public getAxisHorizontal(): number {
    let axis = 0;
    if (this.isKeyDown('ArrowRight') || this.isKeyDown('d')) axis += 1;
    if (this.isKeyDown('ArrowLeft') || this.isKeyDown('a')) axis -= 1;
    return axis;
  }

  public getAxisVertical(): number {
    let axis = 0;
    if (this.isKeyDown('ArrowDown') || this.isKeyDown('s')) axis += 1;
    if (this.isKeyDown('ArrowUp') || this.isKeyDown('w')) axis -= 1;
    return axis;
  }

  ngOnDestroy(): void {
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
  }
}
