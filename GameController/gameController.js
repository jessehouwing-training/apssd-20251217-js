var colors = require("cli-color");

class GameController {
    static InitializeShips() {
        const Ship = require("./ship.js");
        var ships = [
            new Ship("Aircraft Carrier", 5, colors.blue),
            new Ship("Battleship", 4, colors.red),
            new Ship("Submarine", 3, colors.green),
            new Ship("Destroyer", 3, colors.yellow),
            new Ship("Patrol Boat", 2, colors.magenta)
        ];
        return ships;
    }

    static get WaterColor() {
        return colors.blue;
    }

    static get PlayerColors() {
        // index 0 = human player, index 1 = computer
        return [colors.cyan, colors.red];
    }

    static CheckIsHit(ships, shot) {
        if (shot == undefined)
            throw "The shooting position is not defined";
        if (ships == undefined)
            throw "No ships defined";
        var returnvalue = false;
        ships.forEach(function (ship) {
            ship.positions.forEach(position => {
                if (position.row == shot.row && position.column == shot.column)
                    returnvalue = true;
            });
        });
        return returnvalue;
    }

    static isShipValid(ship) {
        return ship.positions.length == ship.size;
    }
}

module.exports = GameController;