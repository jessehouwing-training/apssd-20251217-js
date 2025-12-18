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
        return this.hitPositions.length === this.size;
    }
}

module.exports = Ship;