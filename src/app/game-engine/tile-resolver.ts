export class TileResolver {
    constructor(
        public matrix: any[][],
        public tileSize = 16
    ) { }

    public toIndex(pos: number): number {
        return Math.floor(pos / this.tileSize);
    }

    public toIndexRange(pos1: number, pos2: number): number[] {
        const pMax = Math.ceil(pos2 / this.tileSize) * this.tileSize;
        const range = [];
        let pos = pos1;
        do {
            range.push(this.toIndex(pos));
            pos += this.tileSize;
        } while (pos < pMax);
        return range;
    }

    public getByIndex(indexX: number, indexY: number): any {
        const tile = this.matrix[indexX] && this.matrix[indexX][indexY];
        return tile;
    }

    public getByPosition(posX: number, posY: number): any {
        return this.getByIndex(
            this.toIndex(posX),
            this.toIndex(posY)
        );
    }

    public searchByPosition(posX: number, posY: number, width: number, height: number) {
        const matches: any[] = [];
        this.toIndexRange(posX, posX + width).forEach(indexX => {
            this.toIndexRange(posY, posY + height).forEach(indexY => {
                const match = this.getByIndex(indexX, indexY);
                if (match) {
                    matches.push({
                        tile: match,
                        x1: indexX * this.tileSize,
                        x2: indexX * this.tileSize + this.tileSize,
                        y1: indexY * this.tileSize,
                        y2: indexY * this.tileSize + this.tileSize,
                    });
                }
            });
        });
        return matches;
    }
}
