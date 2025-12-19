const { Worker } = require('worker_threads');
const readline = require('readline-sync');
const gameController = require("./GameController/gameController.js");
const cliColor = require('cli-color');
const beep = require('beepbeep');
const Position = require("./GameController/position.js");
const letters = require("./GameController/letters.js");
const { showExplosion } = require('./ui/explosion.js');
let telemetryWorker;

class Battleship {
    start() {
        telemetryWorker = new Worker("./TelemetryClient/telemetryClient.js");   

        console.log("Starting...");
        telemetryWorker.postMessage({eventName: 'ApplicationStarted', properties:  {Technology: 'Node.js'}});

        console.log(cliColor.red("                                     |__"));
        console.log(cliColor.red("                                     |\\/"));
        console.log(cliColor.red("                                     ---"));
        console.log(cliColor.red("                                     / | ["));
        console.log(cliColor.red("                              !      | |||"));
        console.log(cliColor.red("                            _/|     _/|-++'"));
        console.log(cliColor.red("                        +  +--|    |--|--|_ |-"));
        console.log(cliColor.red("                     { /|__|  |/\\__|  |--- |||__/"));
        console.log(cliColor.red("                    +---------------___[}-_===_.'____                 /\\"));
        console.log(cliColor.red("                ____`-' ||___-{]_| _[}-  |     |_[___\\==--            \\/   _"));
        console.log(cliColor.red(" __..._____--==/___]_|__|_____________________________[___\\==--____,------' .7"));
        console.log(cliColor.red("|                        Welcome to Battleship                         BB-61/"));
        console.log(cliColor.red(" \\_________________________________________________________________________|"));
        console.log();

        this.InitializeGame();
        this.StartGame();
    }

    StartGame() {
        console.clear();
        console.log("                  __");
        console.log("                 /  \\");
        console.log("           .-.  |    |");
        console.log("   *    _.-'  \\  \\__/");
        console.log("    \\.-'       \\");
        console.log("   /          _/");
        console.log("  |      _  /");
        console.log("  |     /_\\'");
        console.log("   \\    \\_/");
        console.log("    \"\"\"\"");

        do {
            console.log(cliColor.green("============= Player turn =============="));
            console.log(cliColor.green("Player, it's your turn"));
            console.log(cliColor.green("Enter coordinates for your shot :"));
            var position = Battleship.ParsePosition(readline.question());
            var isHit = gameController.CheckIsHit(this.enemyFleet, position);

            telemetryWorker.postMessage({eventName: 'Player_ShootPosition', properties:  {Position: position.toString(), IsHit: isHit}});

            showExplosion(isHit);

            console.log(isHit ? cliColor.green("Yeah ! Nice hit !") : cliColor.red("Missed !"));
           
            console.log();

            console.log(this.enemyFleet);

            if(this.enemyFleet.some(ship => ship.isSunk())) {
                this.enemyFleet.forEach(ship => {
                    if(ship.isSunk()) {
                        console.log(cliColor.green(`*** You sunk the enemy's ${ship.name}! ***`));
                    } 

                    if(ship.isFleetDestroyed) {
                        console.log(cliColor.green(`*** You have sunk all enemy's ${ship.name}s! ***`));
                    }
                });
            }


            console.log(cliColor.green("========================================="));
            // Check if player won
            if (gameController.areAllShipsSunk(this.enemyFleet)) {
                console.log();
                console.log(cliColor.green("*** CONGRATULATIONS! YOU WON! ALL ENEMY SHIPS ARE SUNK! ***"));
                break;
            }

            var computerPos = this.GetRandomPosition();
            isHit = gameController.CheckIsHit(this.myFleet, computerPos);

            telemetryWorker.postMessage({eventName: 'Computer_ShootPosition', properties:  {Position: computerPos.toString(), IsHit: isHit}});
            console.log();
            console.log();
            console.log();
            console.log(cliColor.yellow("============= Computer turn =============="));
            console.log();
            console.log(cliColor.yellow(`Computer shot in ${computerPos.column}${computerPos.row} and `) + (isHit ? `${cliColor.yellow('has hit your ship!')}` : `${cliColor.red('missed!')}`));
            showExplosion(isHit);
            console.log();
            console.log(cliColor.yellow("========================================="));
            console.log();
            console.log();
            console.log();
            // Check if computer won
            if (gameController.areAllShipsSunk(this.myFleet)) {
                console.log();
                console.log(cliColor.red("*** GAME OVER! COMPUTER WON! ALL YOUR SHIPS ARE SUNK! ***"));
                break;
            }
        }
        while (true);
    }

    static ParsePosition(input) {
        var letter = letters.get(input.toUpperCase().substring(0, 1));
        var number = parseInt(input.substring(1), 10);
        return new Position(letter, number);
    }

    GetRandomPosition() {
        var rows = 8;
        var lines = 8;
        var rndColumn = Math.floor((Math.random() * lines));
        var letter = letters.get(rndColumn + 1);
        var number = Math.floor((Math.random() * rows)) + 1;
        var result = new Position(letter, number);
        return result;
    }

    InitializeGame() {
        this.InitializeMyFleet();
        this.InitializeEnemyFleet();
    }

    InitializeMyFleet() {
        this.myFleet = gameController.InitializeShips();

        console.log("Please position your fleet (Game board size is from A to H and 1 to 8) :");

        this.myFleet.forEach(function (ship) {
            console.log(`Please enter the positions for the ${ship.name} (size: ${ship.size})`);
            for (var i = 1; i < ship.size + 1; i++) {
                    console.log(`Enter position ${i} of ${ship.size} (i.e A3):`);
                    const position = readline.question();
                    telemetryWorker.postMessage({eventName: 'Player_PlaceShipPosition', properties:  {Position: position, Ship: ship.name, PositionInShip: i}});
                    ship.addPosition(Battleship.ParsePosition(position));
            }
        })
    }

    InitializeEnemyFleet() {
        this.enemyFleet = gameController.InitializeShips();

        this.enemyFleet[0].addPosition(new Position(letters.B, 4));
        this.enemyFleet[0].addPosition(new Position(letters.B, 5));
        this.enemyFleet[0].addPosition(new Position(letters.B, 6));
        this.enemyFleet[0].addPosition(new Position(letters.B, 7));
        this.enemyFleet[0].addPosition(new Position(letters.B, 8));

        this.enemyFleet[1].addPosition(new Position(letters.E, 6));
        this.enemyFleet[1].addPosition(new Position(letters.E, 7));
        this.enemyFleet[1].addPosition(new Position(letters.E, 8));
        this.enemyFleet[1].addPosition(new Position(letters.E, 1));

        this.enemyFleet[2].addPosition(new Position(letters.A, 3));
        this.enemyFleet[2].addPosition(new Position(letters.B, 3));
        this.enemyFleet[2].addPosition(new Position(letters.C, 3));

        this.enemyFleet[3].addPosition(new Position(letters.F, 8));
        this.enemyFleet[3].addPosition(new Position(letters.G, 8));
        this.enemyFleet[3].addPosition(new Position(letters.H, 8));

        this.enemyFleet[4].addPosition(new Position(letters.C, 5));
        this.enemyFleet[4].addPosition(new Position(letters.C, 6));
    }
}

module.exports = Battleship;
