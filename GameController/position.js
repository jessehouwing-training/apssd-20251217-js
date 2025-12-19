class Position {
    constructor(column, row) {
        this.column = column;
        this.row = row;
    }

    getPosition() {
        return { column: this.column, row: this.row };
    }

    toString() {
        return this.column.toString() + this.row.toString()
    }

    equals(other) {
        if (!other) return false;
        const colA = (this.column && this.column.value !== undefined) ? this.column.value : this.column;
        const colB = (other.column && other.column.value !== undefined) ? other.column.value : other.column;
        return colA === colB && this.row === other.row;
    }

}

module.exports = Position;