const assert = require('assert').strict;
const gameController = require("../GameController/gameController.js");
const colors = require('cli-color');

describe('checkColorsTests', function () {

  it('ships should have the expected color functions applied', function () {
    const ships = gameController.InitializeShips();
    const expected = [colors.blue, colors.red, colors.green, colors.yellow, colors.magenta];

    expected.forEach((expColor, idx) => {
      const ship = ships[idx];
      assert.strictEqual(typeof ship.color, 'function');
      // compare the actual color function reference to the expected one
      assert.strictEqual(ship.color, expColor);
    });
  });

});
