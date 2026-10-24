/* Solutions for the Test 1 and Test 2 pages. Works in the browser (window.Challenges) and in Node (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Challenges = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  /** Test 1: true if the text uses every letter a–z at least once (case-insensitive). */
  function isPangram(text) {
    var letters = new Set(String(text).toLowerCase().match(/[a-z]/g) || []);
    return letters.size === 26;
  }

  /**
   * Test 2: totals a comma-separated list of orders "SYMBOL QUANTITY PRICE B|S",
   * e.g. "GOOG 300 542.0 B". Quantity must be an integer and price must contain a
   * decimal point. Badly formed orders are listed instead of being counted.
   */
  function balanceStatements(list) {
    var buy = 0;
    var sell = 0;
    var bad = [];
    String(list)
      .split(',')
      .map(function (o) { return o.trim(); })
      .filter(Boolean)
      .forEach(function (order) {
        var parts = order.split(/\s+/);
        var ok =
          parts.length === 4 &&
          /^\d+$/.test(parts[1]) &&
          /^\d*\.\d+$|^\d+\.\d*$/.test(parts[2]) &&
          (parts[3] === 'B' || parts[3] === 'S');
        if (!ok) {
          bad.push(order);
          return;
        }
        var amount = Number(parts[1]) * Number(parts[2]);
        if (parts[3] === 'B') buy += amount;
        else sell += amount;
      });

    var result = 'Buy: ' + Math.round(buy) + ' Sell: ' + Math.round(sell);
    if (bad.length) {
      result += '; Badly formed ' + bad.length + ': ' + bad.map(function (o) { return o + ' ;'; }).join('');
    }
    return result;
  }

  return { isPangram: isPangram, balanceStatements: balanceStatements };
});
