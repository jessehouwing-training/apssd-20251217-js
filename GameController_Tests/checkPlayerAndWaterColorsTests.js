const assert = require('assert').strict;
const gameController = require("../GameController/gameController.js");
const colors = require('cli-color');

describe('checkPlayerAndWaterColorsTests', function () {

  it('water color should be blue', function () {
    assert.strictEqual(gameController.WaterColor, colors.blue);
  });

  it('different players should have individual colors', function () {
    const playerColors = gameController.PlayerColors;
    assert.ok(Array.isArray(playerColors));
    assert.strictEqual(typeof playerColors[0], 'function');
    assert.strictEqual(typeof playerColors[1], 'function');
    // ensure distinct functions for different players
    assert.notStrictEqual(playerColors[0], playerColors[1]);
  });

});
