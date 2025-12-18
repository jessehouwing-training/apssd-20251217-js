const assert = require('assert').strict;
const gameController = require("../GameController/gameController.js");
const letters = require("../GameController/letters.js");
const position = require("../GameController/position.js")

describe('checkPresenceAbsenceTests', function () {

  it('presence: returns true when a ship occupies the shot position', function () {
    const ships = gameController.InitializeShips();
    // place ships deterministically across columns A.. so we can shoot a known occupied position
    let counter = 1;
    ships.forEach(ship => {
      for (let i = 1; i <= ship.size; i++) {
        ship.addPosition(new position(letters.get(counter), i));
      }
      counter++;
    });

    const shot = new position(letters.B, 3); // expected occupied by setup above
    const actual = gameController.CheckIsHit(ships, shot);
    assert.strictEqual(actual, true);
  });

  it('absence: returns false when no ship occupies the shot position', function () {
    const ships = gameController.InitializeShips();
    let counter = 1;
    ships.forEach(ship => {
      for (let i = 1; i <= ship.size; i++) {
        ship.addPosition(new position(letters.get(counter), i));
      }
      counter++;
    });

    const shot = new position(letters.G, 1); // expected empty given the deterministic placement
    const actual = gameController.CheckIsHit(ships, shot);
    assert.strictEqual(actual, false);
  });

});
