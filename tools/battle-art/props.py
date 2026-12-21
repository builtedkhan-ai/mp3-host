# Battle props: each decor type -> one or more downloaded, pre-rendered props (a fight picks one per spot).
# Spec 'src:id|option|option'. Sources (see build_props.py SRC and README.md for authors and licences):
#   dun cave grass snow ruins : Flare tileset tiles by number (Clint Bellanger & Flare team, CC-BY-SA 3.0)
#   mp:NN / mp2:NN / mpw:NN    : Snabisch, isometric medieval props (single, 2x2, winter) (CC0)
#   pt1:i,j / pt2:i,j          : rubberduck, isometric props and tents (grid cell) (CC0)
#   ce:N ip1:N ip2:N mt:N pl:N : rubberduck cave extras / isometric parts 1 (CC0) / parts 2 (CC-BY-SA 3.0) /
#                                mugs and torches (CC0) / plants pack (CC0), by file number in the sorted folder
#   cr:N crb:N cro:N           : rubberduck crystals, purple / blue-green / orange (CC0)
#   evo:SS:N                   : Brian Pressley (evo), Evoeon interior objects sheet SS, piece N (CC-BY 3.0)
#   wt:N / wtb                 : Varkalandar, weight pieces v3, piece N / the wooden block of weights (CC-BY 3.0)
#   cage                       : Zelta, isometric cage (CC0)        lan : Snabisch, street lantern (CC-BY 3.0)
#   cannon                     : City Building Game Art, Pirates defense cannon (CC0)
#   dec:Name                   : ambientCG decal (CC0), laid flat on the floor
# Options: h:N height in battle units at size 1 (Ren is about 72), w:N width (decals), hue:deg, flip,
#          light:height:radius:lamp|torch (a light at that height above the base; radius 1 = a street lamp).
LAMP = 'lan|kill:14|h:118|light:106:1:lamp'
PROPS = {
 # Part One
 'puddle': ['ce:10|h:9', 'ce:12|h:9', 'ce:13|h:10', 'ce:15|h:9'],
 'crate': ['mp:40|h:34', 'mp:36|h:36', 'pt1:10,9|h:30', 'pt1:14,9|h:28'],
 'bones': ['dun:177|h:16', 'dun:179|h:12', 'dun:181|h:20', 'pt1:3,15|h:10'],
 'lamp': [LAMP],
 'pipe': ['dec:ManholeCover001|w:46', 'dec:ManholeCover006|w:44', 'dec:ManholeCover010|w:46'],
 'tree': ['grass:252|h:175', 'grass:253|h:165', 'grass:254|h:170', 'grass:255|h:170'],
 'grass': ['grass:124|h:30', 'grass:125|h:24', 'grass:126|h:30', 'grass:127|h:24'],
 'mushroom': ['cave:132|h:30', 'cave:134|h:24', 'ip1:43|h:14', 'ip1:44|h:14'],
 'rock': ['grass:128|h:26', 'grass:130|h:28', 'grass:131|h:22', 'cave:151|h:28'],
 'pillar': ['ruins:152|h:118', 'dun:110|h:118', 'dun:111|h:118'],
 'banner': ['ruins:241|h:128', 'ruins:243|h:128'],
 'crack': ['ruins:188|h:14', 'ruins:189|h:16', 'ruins:191|h:16'],
 'barrel': ['mp:26|h:40', 'mp:27|h:40', 'pt1:0,11|h:36', 'mp:18|h:44'],
 'torch': ['dun:167|h:60|light:30:.9:torch'],
 'lily': ['pl:68|h:30', 'pl:69|h:28', 'grass:116|h:24'],
 'chimney': ['ruins:186|h:70', 'ruins:187|h:52'],
 'rope': ['grass:96|h:34', 'grass:97|h:34'],
 'cage': ['cage|h:58'],
 'desk': ['evo:09:9|h:52', 'evo:09:18|h:52', 'ruins:281|h:60'],
 'ledger': ['dun:148|h:62', 'dun:149|h:62', 'dun:164|h:62'],
 'sandbag': ['mp:00|h:30', 'mp:01|h:26', 'mp:03|h:26'],
 'stall': ['mp2:10|h:96', 'mp2:11|h:96', 'mp2:12|h:88', 'mp2:13|h:88'],
 'cot': ['dun:203|h:78', 'dun:204|h:78'],
 'chains': ['dun:192|h:84', 'dun:193|h:84'],
 'cagelamp': ['evo:12:4|h:46|light:30:.7:lamp', 'mt:23|h:84|light:76:.8:lamp'],
 'weight': ['wt:0|h:34', 'wt:1|h:28', 'wt:3|h:20'],
 'glass': ['crb:10|h:56', 'crb:11|h:48', 'crb:15|h:56', 'crb:0|h:50'],
 'ash': ['pt2:0,3|h:22', 'pt2:1,3|h:22', 'pt2:6,3|h:22'],
 # Part Two (first set)
 'p2bollard': ['ruins:60|h:22', 'ruins:61|h:22', 'ruins:63|h:22'],
 'p2lamp': [LAMP], 'p2shiplamp': ['evo:12:4|h:50|light:34:.8:lamp'], 'p2snowlamp': [LAMP],
 'p2globelamp': ['mt:23|h:88|light:80:1:lamp', 'mt:24|h:88|light:80:1:lamp'],
 'p2lantern': ['evo:12:4|h:44|light:28:.7:lamp'], 'p2chainlamp': ['evo:12:5|h:120|light:108:.8:torch', 'evo:12:6|h:120|light:108:.8:torch'],
 'p2coil': ['grass:96|h:34', 'grass:97|h:34'], 'p2fishbox': ['mp:22|h:30', 'mp:23|h:28', 'mp:24|h:30'],
 'p2capstan': ['mp:26|h:40'], 'p2bucket': ['mp:16|h:22', 'mp:17|h:22', 'mp:32|h:22'],
 'p2desk': ['evo:09:9|h:52', 'evo:09:18|h:52'], 'p2ledgers': ['dun:148|h:62', 'dun:164|h:62'],
 'p2chest': ['dun:144|h:36', 'dun:145|h:36'], 'p2weed': ['grass:114|h:44', 'grass:115|h:46'],
 'p2slate': ['ruins:188|h:14', 'ruins:190|h:18', 'ruins:192|h:18'], 'p2stub': ['pt1:0,7|h:26', 'pt1:2,7|h:24', 'pt1:8,7|h:26'],
 'p2bell': ['ruins:268|h:44', 'ruins:269|h:40'], 'p2brazier': ['dun:167|h:86|light:30:.9:torch'],
 'p2plinth': ['ruins:274|h:64', 'ruins:276|h:64'], 'p2gear': ['ruins:270|h:36', 'ruins:272|h:36'],
 'p2coral': ['cro:10|h:50', 'cro:12|h:44', 'cro:15|h:50'], 'p2reefrock': ['grass:128|h:26|hue:150', 'grass:130|h:28|hue:150'],
 'p2shell': ['ruins:188|h:14', 'ruins:189|h:14'], 'p2ice': ['snow:400|h:24', 'snow:402|h:26', 'snow:404|h:22', 'crb:7|h:34'],
 'p2drift': ['snow:553|h:30', 'snow:556|h:36', 'snow:552|h:42'], 'p2sled': ['snow:540|h:58', 'snow:542|h:52'],
 'p2woodpile': ['pt1:12,7|h:38', 'pt1:13,7|h:38'], 'p2post': ['snow:536|h:120', 'snow:537|h:120'],
 'p2cairn': ['snow:131|h:36', 'snow:130|h:40'], 'p2timber': ['pt1:14,7|h:34', 'pt1:15,7|h:32'],
 'p2pale': ['snow:107|h:60', 'snow:104|h:58'], 'p2bedroll': ['mp:02|h:24'], 'p2stack': ['pt1:0,9|h:36', 'pt1:2,9|h:32'],
 'p2stalag': ['cave:144|h:66', 'cave:145|h:96', 'cave:146|h:80'], 'p2shells': ['ruins:190|h:18', 'ruins:193|h:22'],
 'p2vent': ['dec:ManholeCover007|w:44', 'dec:ManholeCover010|w:46'], 'p2pylon': ['crb:21|h:72|light:40:.7:lamp', 'crb:24|h:70|light:40:.7:lamp'],
 'p2pipe': ['dec:ManholeCover006|w:44', 'dec:ManholeCover001|w:46'], 'p2housing': ['ip2:40|h:46', 'ip2:41|h:50', 'ip2:42|h:50'],
 'p2tent': ['pt2:0,0|h:100', 'pt2:1,0|h:100', 'pt2:5,1|h:96'], 'p2fire': ['pt2:2,3|h:40|light:22:1:torch', 'pt2:3,3|h:40|light:22:1:torch'],
 'p2crate': ['mp:36|h:36', 'mp:38|h:40', 'mp:40|h:34'], 'p2reeds': ['grass:114|h:44', 'grass:115|h:46'],
 'p2papers': ['ruins:282|h:58', 'ruins:281|h:58'], 'p2scale': ['wtb|h:26'], 'p2column': ['ruins:152|h:118'],
 'p2shelf': ['ruins:279|h:110', 'ruins:280|h:110'], 'p2stool': ['evo:09:6|h:52', 'evo:09:7|h:52'],
 'p2notice': ['grass:138|h:116', 'grass:139|h:116'], 'p2handcart': ['mp2:00|h:52', 'mp2:02|h:56'],
 'p2flagpole': ['ruins:242|h:128'], 'p2amphora': ['mp:12|h:32', 'mp:14|h:36', 'ruins:268|h:40'],
 'p2petal': ['pl:61|h:46|hue:-120', 'pl:64|h:46|hue:-120'], 'p2bud': ['pl:9|h:40', 'pl:13|h:32'],
 'p2stamen': ['cro:11|h:50', 'cro:13|h:44'], 'p2pollen': ['cro:8|h:24', 'cro:18|h:24'],
 # Part Two (second set)
 'p2bivy': ['pt2:4,1|h:96', 'pt2:6,1|h:92'], 'p2bbanner': ['ruins:244|h:128'],
 'p2bcandle': ['mt:21|h:62|light:56:.7:torch', 'mt:22|h:70|light:64:.7:torch'], 'p2bdesk': ['evo:09:18|h:52', 'evo:01:15|h:62'],
 'p2bchair': ['dun:132|h:96', 'dun:133|h:96'], 'p2bplate': ['mt:25|h:62|light:56:.9:lamp'],
 # Academy
 'karing': ['ruins:380|h:44'], 'karack': ['ruins:279|h:110'], 'kabench': ['dun:136|h:40', 'dun:137|h:40'],
 'kapost': ['grass:138|h:116'], 'kabrazier': ['dun:167|h:86|light:30:.9:torch'], 'kastraw': ['grass:126|h:30', 'grass:127|h:24'],
 'katrough': ['ip2:36|h:20', 'ip2:37|h:20'], 'kachain': ['dun:192|h:84'], 'kabones': ['dun:176|h:20', 'dun:178|h:24'],
 'kawall': ['ruins:232|h:140|light:120:.6:torch', 'ruins:233|h:140'], 'kabarrel': ['mp:26|h:40', 'mp:19|h:44'],
 'kasack': ['mp:00|h:30', 'mp:02|h:28'], 'kacoal': ['dun:151|h:30|light:12:.8:torch'], 'kashelf': ['ruins:280|h:110'],
 'kbcage': ['cage|h:58'], 'kbstraw': ['grass:126|h:30'], 'kbbones': ['dun:182|h:20', 'dun:183|h:20'],
 'kbsconce': ['mt:21|h:62|light:56:.7:torch'], 'kbgrate': ['dun:51|h:40', 'dun:52|h:40'], 'kbbricks': ['ruins:186|h:70', 'ruins:187|h:52'],
 'kbwalllamp': ['evo:12:7|h:120|light:108:.8:torch'], 'kbpennant': ['ruins:241|h:128'], 'kbbench': ['ip2:38|h:20', 'ip2:39|h:20'],
 'kbchain': ['dun:193|h:84'], 'kbbellpost': ['grass:139|h:116'], 'kbwarden': ['dun:128|h:150', 'dun:130|h:150'],
 'kbrubble': ['ruins:187|h:52', 'ruins:194|h:22'], 'kbrope': ['grass:96|h:34'],
 # Part Two mission objects (engine/17i draws these in place of the drawn ones in 17b)
 'mtent': ['pt2:0,0|h:104', 'pt2:2,0|h:104', 'pt2:5,0|h:104', 'pt2:7,0|h:104'], 'mtentdown': ['pt2:1,3|h:30', 'pt2:6,3|h:30'],
 'mmast': ['grass:138|h:196'], 'mcoil': ['grass:96|h:36', 'grass:97|h:36'], 'mbrazier': ['dun:167|h:84'],
 'mshelf': ['ruins:279|h:100', 'ruins:280|h:100'], 'mcairn': ['snow:131|h:40', 'snow:130|h:42'], 'mcoals': ['dun:151|h:26'],
 'mplate': ['dec:ManholeCover001|w:78', 'dec:ManholeCover007|w:78'], 'memit': ['crb:21|h:52', 'crb:24|h:52'], 'mmirror': ['ruins:276|h:56'], 'mharpoon': ['cannon|h:44'],
}
