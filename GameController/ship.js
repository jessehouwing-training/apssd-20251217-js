class Ship {
    constructor(name, size, color) {
        this.name = name;
        this.size = size;
        this.color = color;
        this.positions = [];
        this.hitPositions = [];
        this.isFleetDestroyed = false;
    }

    addPosition(position) {
        this.positions.push(position);
    }

    registerHit(position) {
        this.hitPositions.push(position);
    }

   isSunk() {
        this.isFleetDestroyed = this.hitPositions.length >= this.size;
            return (
                this.positions.length > 0 &&
                this.positions.every(pos =>
                    this.hitPositions.some(hit => {
                        if (typeof pos.equals === 'function') return pos.equals(hit);
                        const colPos = (pos.column && pos.column.value !== undefined) ? pos.column.value : pos.column;
                        const colHit = (hit.column && hit.column.value !== undefined) ? hit.column.value : hit.column;
                        return colPos === colHit && pos.row === hit.row;
                    })
                )
            );
    }
    
    
}

module.exports = Ship;