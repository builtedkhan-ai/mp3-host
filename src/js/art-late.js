/* MEASURED - late-game art (chapters 37-100): backgrounds, battle grounds and props for the First Shore,
   the Deep, the siege and the Hollow. Uses art.js internals through ASC.art._ */
(function () {
'use strict';
var ART = window.ASC && window.ASC.art; if (!ART || !ART._) return;
var X = ART._, BG = X.BG, GT = X.GT, DEC = X.DEC;

/* new place ids; until a place has its own painting it borrows an old one */
var LATE = { ironship: 'docks', calder: 'city', ironrow: 'mine', weighhouse: 'hall', scaletower: 'tower', shaft: 'mine', deep: 'seam',
  siegewall: 'wall', blackship: 'docks', hollow: 'void', epilogue: 'wall' };
for (var k in LATE) {
  if (!BG.hasOwnProperty(k) && BG[LATE[k]]) BG[k] = BG[LATE[k]];
  if (!GT.hasOwnProperty(k) && GT[LATE[k]]) GT[k] = GT[LATE[k]];
}
ART.LATE = LATE;
})();
