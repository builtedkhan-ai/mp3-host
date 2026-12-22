# Outing props: kind -> downloaded pre-rendered sprites (same spec as tools/battle-art/props.py, cut by its build code).
#   grass cave dun : Flare tilesets (Clint Bellanger & the Flare team, CC-BY-SA 3.0)
#   desert         : Flare-format desert tileset from github.com/igorko/flare-mod-noname (CC-BY-SA 3.0)
#   mt:N ip1:N     : rubberduck, isometric mugs and torches / isometric parts (OpenGameArt, CC0)
# Only tiles the battles do not use. Options: h:N height in battle units (Ren ~72), hue:deg, flip.
PROPS = {
 # The Greywood
 'pine': ['grass:248|h:250', 'grass:249|h:235', 'grass:250|h:245', 'grass:251|h:230'],
 'pale': ['grass:240|h:190', 'grass:241|h:180', 'grass:242|h:195', 'grass:243|h:185'],
 'dead': ['grass:244|h:200', 'grass:245|h:185', 'grass:246|h:210', 'grass:247|h:190'],
 'bush': ['grass:112|h:34', 'grass:113|h:30', 'grass:120|h:42', 'grass:121|h:38', 'grass:122|h:30', 'grass:123|h:28'],
 'fern': ['grass:116|h:30', 'grass:117|h:28'],
 'flower': ['grass:118|h:38', 'grass:119|h:30'],
 'stump': ['grass:136|h:38'], 'axestump': ['grass:137|h:46'], 'logs': ['grass:100|h:40', 'grass:101|h:38'],
 'menhir': ['grass:132|h:120', 'grass:133|h:115', 'grass:134|h:125', 'grass:135|h:120'],
 'boulder': ['grass:129|h:34'],
 'sign': ['grass:138|h:84'], 'campfire': ['grass:102|h:30'],
 'tower': ['ip1:52|h:340', 'ip1:53|h:340'],
 'glowshroom': ['cave:133|h:62', 'cave:135|h:58'], 'redcap': ['ip1:42|h:16', 'ip1:45|h:16', 'ip1:46|h:18'],
 'rowboat': ['grass:170|h:34', 'grass:171|h:36'],
 # The Culverts
 'outflow': ['ip1:32|h:210', 'ip1:34|h:210', 'ip1:36|h:200', 'ip1:38|h:200'],
 'column': ['cave:144|h:110', 'cave:145|h:150', 'cave:146|h:140', 'cave:147|h:130', 'cave:148|h:170', 'cave:149|h:160'],
 'cart': ['cave:128|h:44', 'cave:129|h:44'], 'orecart': ['cave:130|h:46', 'cave:131|h:46'],
 'rubble': ['cave:150|h:40', 'cave:152|h:44', 'cave:153|h:96'],
 'crate2': ['cave:163|h:40', 'cave:179|h:42'], 'barrel2': ['cave:162|h:42', 'cave:178|h:42'],
 'bones2': ['dun:176|h:14', 'dun:178|h:16', 'dun:180|h:12', 'dun:182|h:12', 'dun:183|h:12'],
 'reed': ['grass:114|h:44', 'grass:115|h:40'],
 'grate': ['dun:51|h:22'],
 'planks': ['cave:232|h:24', 'cave:233|h:24', 'cave:234|h:24'],
 # The tide pools
 'wreck': ['desert:162|h:76', 'desert:163|h:80'],
 'stack': ['desert:124|h:150', 'desert:125|h:140', 'desert:126|h:155', 'desert:127|h:135'],
 'shore': ['desert:120|h:30', 'desert:121|h:26', 'desert:122|h:28', 'desert:123|h:22'],
 'dune': ['desert:116|h:34', 'desert:117|h:28', 'desert:118|h:36'],
 'kelp': ['grass:112|h:26|hue:-55', 'grass:113|h:24|hue:-55', 'grass:123|h:22|hue:-55'],
 'skull': ['desert:200|h:16'],
 # every place
 'lamp': ['mt:10|h:122'], 'lamp2': ['mt:9|h:118'],
 'obelisk': ['dun:110|h:150', 'dun:111|h:150'],
 'seal': ['grass:264|h:22'], 'portal': ['grass:265|h:22'],
 'stairs': ['dun:286|h:40'], 'arch': ['dun:116|h:170'],
 'runes': ['dun:60|h:14', 'dun:61|h:14', 'dun:62|h:14', 'dun:63|h:14'],
 'statue': ['dun:128|h:118', 'dun:129|h:118', 'dun:130|h:118', 'dun:131|h:118'],
 'chest': ['dun:288|h:56'], 'chesto': ['dun:289|h:62'],
 'wall': ['dun:80|h:120', 'dun:81|h:120', 'dun:92|h:110', 'dun:94|h:110'],
}
