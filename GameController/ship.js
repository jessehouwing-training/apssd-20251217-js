class Ship {
    constructor(name, size, color) {
        this.name = name;
        this.size = size;
        this.color = color;
        this.positions = [];
        this.hitPositions = [];
    }

    addPosition(position) {
        this.positions.push(position);
    }

    registerHit(position) {
        this.hitPositions.push(position);
    }

    isSunk() {
        // treat as sunk when every position is present in hitPositions
        return this.positions.length > 0 && this.positions.every(pos => this.hitPositions.some(hit => JSON.stringify(hit) === JSON.stringify(pos)));
    }
}

module.exports = Ship;