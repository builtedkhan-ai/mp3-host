# key -> spec "SRC:idx[|op|op...]"
# SRC: F flare icons (8 cols), G System G6 set (16 cols), E empyrean (8), C empyrean crafting (8),
#      W:name wesnoth cc0 icon, S:n_m magic staff, H heart
BASES = {
 'focus': ['G:81','F:104','G:9','Y:magnifying_glass','W:scepter','S:5_2|rot:-38','G:123','G:98','W:brasslamp','G:118'],
 'gloves':['F:130','F:162','G:30','G:21','G:34','F:154','F:138','W:fist_human','G:42','F:146'],
 'coat':  ['F:137','F:129','G:25','F:185','G:32','F:153','F:193','G:36','G:23','F:161'],
 'hood':  ['F:136','F:160','G:20','F:144','W:rammask','F:207','G:33','G:41','Y:crown','F:192'],
 'boots': ['F:140','F:148','F:132','F:164','G:31','F:176','G:22','Y:boots_fur','G:43','F:156'],
 'ring':  ['F:198','F:199','F:200','F:204','F:201','G:29','F:202','G:72','F:203','F:205'],
 'amulet':['F:212','F:213','G:68','F:214','G:28','G:69','G:70','F:215','G:71','W:ambernecklace'],
}
LB = {
 'focus': ['S:1_1|rot:-40','G:9|hue:150','W:scepterextra','W:brasslamp|mat:iron|flip','F:104|mat:brass','G:124'],
 'gloves':['F:162|mat:iron|flip','F:154|mat:dark|flip','F:138|mat:gold','G:34|mat:teal','W:fist_human|mat:iron','G:42|mat:teal|flip'],
 'coat':  ['G:44','F:185|hue:-60','W:chainmail','F:153|mat:teal','F:145','F:161|mat:teal|flip'],
 'hood':  ['F:152|flip','F:199|mat:gold','G:41|mat:brass','Y:crown|mat:brass|flip','F:160|mat:dark|flip','F:184|hue:-30'],
 'boots': ['F:156|mat:iron','G:22|hue:20|flip','G:66','F:188|mat:iron','F:140|mat:dark|flip','F:148|mat:teal'],
 'ring':  ['F:202|mat:iron','F:201|flip','G:73','F:202|mat:brass|flip','F:206','G:74'],
 'amulet':['F:88|mat:iron','F:213|hue:-30','G:71|hue:140','F:212|mat:brass','G:69|hue:60','G:70|hue:-40'],
}
UQ = {
 # UNIQ (by index)
 'q_0':'W:brasslamp|hue:-15|glow','q_1':'S:6_2|rot:-38','q_2':'F:130|mat:blood|flip','q_3':'F:162|mat:iron',
 'q_4':'G:25|mat:teal','q_5':'F:193|hue:150','q_6':'Y:crown|hue:30','q_7':'F:136|mat:brass|flip',
 'q_8':'F:148|mat:teal|flip','q_9':'F:176|flip','q_10':'F:198|flip','q_11':'G:238',
 'q_12':'F:226|mat:brass|flip','q_13':'F:204|mat:teal|flip','q_14':'F:206|mat:brass','q_15':'F:200|flip',
 'q_16':'G:242|mat:iron','q_17':'F:214|mat:gold|flip','q_18':'E:3','q_19':'G:153',
 'q_20':'G:28|mat:iron|flip','q_21':'H','q_22':'S:3_2|rot:-38','q_23':'G:152',
 'q_24':'F:130|flip','q_25':'G:21|mat:iron|flip','q_26':'F:185|mat:dark|flip','q_27':'G:160',
 'q_28':'F:184|mat:brass','q_29':'F:140|mat:iron|flip','q_30':'F:199|flip','q_31':'G:159|mat:iron',
 # knack uniques
 'k_gate':'F:226|mat:iron','k_brine':'F:146|mat:teal','k_ferry':'G:159','k_tide':'F:144|mat:teal|flip',
 'k_coat':'F:137|flip','k_match':'E:5','k_toll':'F:132|flip','k_crown':'Y:crown|mat:iron|flip',
 'k_gavel':'G:90','k_crack':'F:198|mat:dark','k_breach':'F:156|mat:teal|flip','k_sound':'W:whip|hue:20',
 'k_wick':'E:4','k_ledger':'G:83','k_arm':'F:146|flip','k_lure':'G:20|mat:teal|flip',
 'k_hiwat':'F:193|mat:teal','k_names':'G:149','k_hook':'G:42|mat:dark|flip','k_tether':'W:whip',
 'k_ballast':'F:164|mat:iron|flip','k_deepeye':'G:227','k_chainb':'F:202|mat:dark|flip','k_third':'G:68|mat:brass|flip',
 'k_ninth':'Y:crown|mat:gold','k_hunt':'F:208','k_snap':'G:34|mat:violet|flip','k_drinker':'G:173',
 'k_stair':'G:31|flip','k_ladle':'G:162','k_weight':'F:200|mat:gold','k_spy':'G:41|flip',
 'k_siege':'F:162|mat:brass|flip','k_wyrm':'F:153|mat:jade|flip','k_fist':'G:198','k_took':'F:205|flip',
 'k_hollow':'H|mat:dark','k_lampeat':'G:11','k_council':'F:212|mat:gold',
 # relics
 'r_wake':'G:66|hue:-60','r_teth':'W:whip|mat:gold|flip','r_brk':'G:44|mat:teal|flip','r_choir':'W:brasslamp|mat:gold|flip',
 'r_anch':'F:204|mat:iron','r_crown':'Y:crown|mat:teal|flip','r_fog':'G:25|mat:bone|flip','r_clock':'F:215|mat:brass|flip',
 'r_chain':'F:154|mat:dark','r_furn':'F:162|mat:blood','r_bell':'F:200|mat:teal|flip','r_key':'F:226',
 'r_door':'F:226|mat:gold|flip','r_forty':'F:192|mat:gold','r_nine':'F:205|mat:gold','r_heart':'H|flip',
 'r_flare':'W:brasslamp|mat:blood|flip','r_scale':'G:67','r_shade':'G:151','r_debt':'W:whip|mat:iron',
 'r_lowtide':'F:188|mat:teal','r_match':'G:107','r_hollow':'F:196|mat:gold|flip','r_coin':'F:88|flip',
 # sets: Iron Row (iron), Gold (gold), Diver (brass), Wall (stone/bone)
 's_ironrow_0':'G:20|mat:iron','s_ironrow_1':'G:23|mat:iron','s_ironrow_2':'G:42|mat:iron|flip','s_ironrow_3':'G:22|mat:iron',
 's_gold_0':'F:193|mat:gold','s_gold_1':'F:199|mat:gold|flip','s_gold_2':'F:201|mat:gold','s_gold_3':'F:104|mat:gold|flip',
 's_diver_0':'G:41|mat:brass|flip','s_diver_1':'W:brasslamp|mat:brass','s_diver_2':'G:43|mat:brass','s_diver_3':'F:146|mat:brass',
 's_wall_0':'G:25|mat:iron|flip','s_wall_1':'W:brasslamp|mat:bone','s_wall_2':'F:202|mat:bone','s_wall_3':'F:164|mat:bone',
 # unmeasured
 'u_sky':'S:2_3|rot:-38|mat:pearl','u_hands':'G:67|hue:-90','u_tithe':'F:185|mat:pearl','u_clear':'F:192|mat:pearl',
 'u_tide':'G:66|hue:120','u_beyond':'G:71|hue:-75','u_blank':'G:153|mat:pearl',
}
MAT = {'slime':'C:0','bat':'E:1','wolf':'G:7','goblin':'E:6','archer':'G:8','golem':'G:127','knight':'G:12',
       'mage':'C:2','spider':'G:99','wraith':'C:4','ogre':'G:239','drake':'G:121'}
BOX = {'plain':'G:110','lock':'G:111','reliq':'G:112','gild':'G:113','myth':'G:114','umt':'G:114|hue:120'}
