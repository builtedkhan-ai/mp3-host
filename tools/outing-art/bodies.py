# Outing foe and lord bodies: downloaded sprite sheets -> one sheet per body in the ENB / BOSSB format
# (8 turns: 0 W, 1 NW, 2 N, 3 NE, 4 E, 5 SE, 6 S, 7 SW). Sources, authors and licences: README.md.
# sheet: file (or list of layers, bottom first) under $BEAST_SRC; cell: frame size; rows: the sheet row for N, W, S, E
# (None = the same row for every turn: top-down art); h: standing height in battle units (Ren is about 72).
# Each move lists (row-or-None, col) frames; 'dirrow' means take the row of the turn.
BOAR = 'wild_boar/Wild Boar/Boar/'
SPK = 'wild_boar/Wild Boar/Armor/'
BODIES = {
 # foes
 'boar': {'h': 44, 'cell': 64, 'up': 2, 'files': {'stand': [BOAR + 'Boar Stand.png'], 'walk': [BOAR + 'Boar Walk.png'], 'atk': [BOAR + 'Boar Attack.png']},
          'stance': ('stand', 'col=dir', [0]), 'run': ('walk', 'row=dir', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('atk', 'row=dir', [1, 2, 3, 4]), 'cast': ('atk', 'row=dir', [0, 1, 2, 3])},
 'snake': {'h': 30, 'cell': 64, 'up': 2, 'files': {'s': ['lpc-monsters/lpc-monsters/snake.png']},
          'stance': ('s', 'row=dir', [0, 1]), 'run': ('s', 'row=dir', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('s', 'row=dir', [4, 5, 6, 6]), 'cast': ('s', 'row=dir', [4, 5, 6, 6])},
 'rat': {'h': 20, 'cell': 32, 'up': 2, 'files': {'s': ['rat_1.png']},
          'stance': ('s', 'row=dir', [1]), 'run': ('s', 'row=dir', [0, 1, 2, 1, 0, 1, 2, 1]), 'swing': ('s', 'row=dir', [0, 1, 2, 1]), 'cast': ('s', 'row=dir', [0, 1, 2, 1])},
 'drainworm': {'h': 70, 'cell': 64, 'up': 2, 'files': {'s': ['lpc-monsters/lpc-monsters/big_worm.png']},
          'stance': ('s', 'row=dir', [0, 1, 2, 3]), 'run': ('s', 'row=dir', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('s', 'row=dir', [4, 5, 5, 4]), 'cast': ('s', 'row=dir', [4, 5, 5, 4])},
 'crab': {'h': 34, 'cell': 64, 'up': 2, 'top': 1, 'files': {'s': ['crab/Crab/Crab_Walk.png']},
          'stance': ('s', 'row=0', [0]), 'run': ('s', 'row=0', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('s', 'row=1', [0, 1, 2, 3]), 'cast': ('s', 'row=1', [0, 1, 2, 3])},
 # lords
 'o_bristle': {'h': 120, 'cell': 64, 'up': 3, 'boss': 1, 'files': {'stand': [BOAR + 'Boar Stand.png', SPK + 'Stand/Spikes Stand.png'], 'walk': [BOAR + 'Boar Walk.png', SPK + 'Walk/Spikes Walk.png'], 'atk': [BOAR + 'Boar Attack.png', SPK + 'Attack/Spikes Attack.png']},
          'stance': ('stand', 'col=dir', [0]), 'run': ('walk', 'row=dir', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('atk', 'row=dir', [1, 2, 3, 4]), 'cast': ('atk', 'row=dir', [0, 1, 2, 3])},
 'o_clog': {'h': 120, 'cell': 64, 'up': 3, 'boss': 1, 'top': 1, 'files': {'s': ['lpc-monsters/lpc-monsters/slime.png']},
          'stance': ('s', 'row=0', [0, 1, 2, 3]), 'run': ('s', 'row=0', [0, 1, 2, 3, 4, 5, 0, 1]), 'swing': ('s', 'row=1', [2, 4, 5, 6]), 'cast': ('s', 'row=1', [0, 1, 2, 3])},
 'o_pincer': {'h': 96, 'cell': 64, 'up': 3, 'boss': 1, 'top': 1, 'files': {'s': ['crab/Crab/Crab_Walk.png']},
          'stance': ('s', 'row=0', [0]), 'run': ('s', 'row=0', [0, 1, 2, 3, 0, 1, 2, 3]), 'swing': ('s', 'row=1', [0, 1, 2, 3]), 'cast': ('s', 'row=1', [0, 1, 2, 3])},
}
