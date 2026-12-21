/* Tide chest art. All downloaded, nothing drawn for it:
   chest_shut / chest_open: the boss chest from Flare (flarerpg.org, github.com/flareteam/flare-game, tiled/tilesheets/boss_chest.png),
     art by Clint Bellanger and the Flare team, CC-BY-SA 3.0. Cut from the sheet, not changed.
   sparkle: Flare's "sparkle" power animation (mods/fantasycore/images/powers/sparkle.png), same licence, frames laid on a strip.
   ray, splash, drop, foam, star: 0 A.D. particle textures by Wildfire Games (wildfiregames.com, github.com/0ad/0ad,
     binaries/data/mods/public/art/textures/particles), CC-BY-SA 3.0. Resized only.
   tools/tide-chest/prep.py rebuilds these from the two checkouts. */
(function(){var A=window.ASC=window.ASC||{};A.TIDE={shut:"@asset:img/tide/chest_shut.webp",open:"@asset:img/tide/chest_open.webp",sparkle:"@asset:img/tide/sparkle.webp",ray:"@asset:img/tide/ray.webp",splash:"@asset:img/tide/splash.webp",drop:"@asset:img/tide/drop.webp",foam:"@asset:img/tide/foam.webp",star:"@asset:img/tide/star.webp",SPK:20};
  try{var s=document.documentElement.style;s.setProperty('--tdShut','url('+A.TIDE.shut+')');s.setProperty('--tdOpen','url('+A.TIDE.open+')');s.setProperty('--tdFoam','url('+A.TIDE.foam+')');s.setProperty('--tdRay','url('+A.TIDE.ray+')');s.setProperty('--tdSpk','url('+A.TIDE.sparkle+')')}catch(e){}
})();
