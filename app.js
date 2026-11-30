"use strict";

// ==========================================
// CONFIGURATION
// ==========================================

const CARDS_PER_BOOSTER = 5;
const STORAGE_KEY = "zubraCollection";

const DROP_RATES = {
    Common: 65,
    Uncommon: 20,
    Rare: 9,
    Epic: 4,
    Legendary: 1.5,
    Mythic: 0.5
};

// ==========================================
// PERSONNAGES
// ==========================================

const CHARACTER_IMAGES = {
    // GTA V
    "gta-v-franklin": "images/gta-v-franklin.png",
    "gta-v-michael": "images/gta-v-michael.png",
    "gta-v-trevor": "images/gta-v-trevor.png",
    "gta-v-lamar": "images/gta-v-lamar.png",
    "gta-v-lester": "images/gta-v-lester.png",
    "gta-v-amanda": "images/gta-v-amanda.png",
    "gta-v-jimmy": "images/gta-v-jimmy.png",
    "gta-v-tracey": "images/gta-v-tracey.png",
    "gta-v-ron": "images/gta-v-ron.png",
    "gta-v-wade": "images/gta-v-wade.png",
    "gta-v-floyd": "images/gta-v-floyd.png",
    "gta-v-dave-norton": "images/gta-v-dave-norton.png",
    "gta-v-steve-haines": "images/gta-v-steve-haines.png",
    "gta-v-devin-weston": "images/gta-v-devin-weston.png",
    "gta-v-simeon": "images/gta-v-simeon.png",
    "gta-v-gerald": "images/gta-v-gerald.png",
    "gta-v-stretch": "images/gta-v-stretch.png",
    "gta-v-tanisha": "images/gta-v-tanisha.png",
    "gta-v-chop": "images/gta-v-chop.png",
    "gta-v-dr-friedlander": "images/gta-v-dr-friedlander.png",
    "gta-v-maude": "images/gta-v-maude.png",
    "gta-v-packie": "images/gta-v-packie.png",
    "gta-v-taliana": "images/gta-v-taliana.png",
    "gta-v-karim": "images/gta-v-karim.png",
    "gta-v-eddie-toh": "images/gta-v-eddie-toh.png",
    "gta-v-chef": "images/gta-v-chef.png",
    "gta-v-gustavo-mota": "images/gta-v-gustavo-mota.png",
    "gta-v-darnell": "images/gta-v-darnell.png",
    "gta-v-hao": "images/gta-v-hao.png",
    "gta-v-yusuf-amir": "images/gta-v-yusuf-amir.png",
    "gta-v-niko-bellic": "images/gta-v-niko-bellic.png",
    "gta-v-roman-bellic": "images/gta-v-roman-bellic.png",
    "gta-v-luis-lopez": "images/gta-v-luis-lopez.png",
    "gta-v-tony-prince": "images/gta-v-tony-prince.png",
    "gta-v-johnny-klebitz": "images/gta-v-johnny-klebitz.png",
    "gta-v-ashley-butler": "images/gta-v-ashley-butler.png",
    "gta-v-molly-schultz": "images/gta-v-molly-schultz.png",
    "gta-v-martin-madrazo": "images/gta-v-martin-madrazo.png",
    "gta-v-patricia-madrazo": "images/gta-v-patricia-madrazo.png",
    "gta-v-fabien": "images/gta-v-fabien.png",

    // FORTNITE
    "fortnite-jonesy": "Jonesy.png",
    "fortnite-peely": "Peely.png",
    "fortnite-fishstick": "Fishstick.png",
    "fortnite-midas": "Midas.png",
    "fortnite-meowscles": "Meowscles.png",
    "fortnite-skye": "Skye.png",
    "fortnite-drift": "Drift.png",
    "fortnite-raven": "Raven.png",
    "fortnite-cuddle-team-leader": "Cuddle_Team_Leader.png",
    "fortnite-the-foundation": "The_Toundation.png",
    "fortnite-the-visitor": "The_Visitor.png",
    "fortnite-the-scientist": "The_Scientist.png",
    "fortnite-the-paradigm": "The_Paradigm.png",
    "fortnite-agent-jones": "Agent_Jones.png",
    "fortnite-guff": "Guff.png",
    "fortnite-lynx": "Lynx.png",
    "fortnite-black-knight": "Black_Knight.png",
    "fortnite-omega": "Omega.png",
    "fortnite-catalyst": "Catalyst.png",
    "fortnite-renegade-raider": "Renegade_Raider.png",
    "fortnite-darth-vader": "Darth_Vader.png",
    "fortnite-spider-man": "Spider_Man.png",
    "fortnite-iron-man": "Iron_Man.png",
    "fortnite-thor": "Thor.png",
    "fortnite-wolverine": "Wolverine.png",
    "fortnite-deadpool": "Deadpool.png",
    "fortnite-lara-croft": "Lara_Croft.png",
    "fortnite-kratos": "Kratos.png",
    "fortnite-master-chief": "Master_Chief.png",
    "fortnite-geralt": "Geralt.png",
    "fortnite-ghoul-trooper": "Ghoul_Trooper.png",
    "fortnite-travis-scott": "Travis_Scott.png",
    "fortnite-galaxy": "Galaxy.png",
    "fortnite-ikonik": "Ikonik.png",
    "fortnite-skull-trooper": "Skull_Trooper.png",
    "fortnite-aerial-assault-trooper": "Aerial_Assault_Trooper.png",
    "fortnite-the-reaper": "The_Reaper.png",
    "fortnite-sparkle-specialist": "Sparkle_Specialist.png",
    "fortnite-elite-agent": "Elite_Agent.png",
    "fortnite-dark-voyager": "Dark_Voyager.png",

    // CALL OF DUTY
    "call-of-duty-captain-price": "images/call-of-duty-captain-price.png",
    "call-of-duty-soap-mactavish": "images/call-of-duty-soap-mactavish.png",
    "call-of-duty-ghost": "images/call-of-duty-ghost.png",
    "call-of-duty-gaz": "images/call-of-duty-gaz.png",
    "call-of-duty-alex-mason": "images/call-of-duty-alex-mason.png",
    "call-of-duty-frank-woods": "images/call-of-duty-frank-woods.png",
    "call-of-duty-jason-hudson": "images/call-of-duty-jason-hudson.png",
    "call-of-duty-david-mason": "images/call-of-duty-david-mason.png",
    "call-of-duty-raul-menendez": "images/call-of-duty-raul-menendez.png",
    "call-of-duty-viktor-reznov": "images/call-of-duty-viktor-reznov.png",
    "call-of-duty-adler": "images/call-of-duty-adler.png",
    "call-of-duty-farah-karim": "images/call-of-duty-farah-karim.png",
    "call-of-duty-alex-keller": "images/call-of-duty-alex-keller.png",
    "call-of-duty-kyle-garrick": "images/call-of-duty-kyle-garrick.png",
    "call-of-duty-roze": "images/call-of-duty-roze.png",
    "call-of-duty-mara": "images/call-of-duty-mara.png",
    "call-of-duty-ghostface": "images/call-of-duty-ghostface.png",
    "call-of-duty-nikolai": "images/call-of-duty-nikolai.png",
    "call-of-duty-richtofen": "images/call-of-duty-richtofen.png",
    "call-of-duty-dempsey": "images/call-of-duty-dempsey.png",
    "call-of-duty-takeo": "images/call-of-duty-takeo.png",
    "call-of-duty-nikolai-belinski": "images/call-of-duty-nikolai-belinski.png",
    "call-of-duty-samantha-maxis": "images/call-of-duty-samantha-maxis.png",
    "call-of-duty-edward-richtofen": "images/call-of-duty-edward-richtofen.png",
    "call-of-duty-weaver": "images/call-of-duty-weaver.png",
    "call-of-duty-carver": "images/call-of-duty-carver.png",
    "call-of-duty-misty": "images/call-of-duty-misty.png",
    "call-of-duty-marlton": "images/call-of-duty-marlton.png",
    "call-of-duty-russman": "images/call-of-duty-russman.png",
    "call-of-duty-seraph": "images/call-of-duty-seraph.png",
    "call-of-duty-battery": "images/call-of-duty-battery.png",
    "call-of-duty-outrider": "images/call-of-duty-outrider.png",
    "call-of-duty-reaper": "images/call-of-duty-reaper.png",
    "call-of-duty-ruin": "images/call-of-duty-ruin.png",

    // MINECRAFT
    "minecraft-steve": "images/minecraft-steve.png",
    "minecraft-alex": "images/minecraft-alex.png",
    "minecraft-herobrine": "images/minecraft-herobrine.png",
    "minecraft-enderman": "images/minecraft-enderman.png",
    "minecraft-creeper": "images/minecraft-creeper.png",
    "minecraft-zombie": "images/minecraft-zombie.png",
    "minecraft-skeleton": "images/minecraft-skeleton.png",
    "minecraft-spider": "images/minecraft-spider.png",
    "minecraft-ender-dragon": "images/minecraft-ender-dragon.png",
    "minecraft-wither": "images/minecraft-wither.png",
    "minecraft-villager": "images/minecraft-villager.png",
    "minecraft-iron-golem": "images/minecraft-iron-golem.png",
    "minecraft-warden": "images/minecraft-warden.png",
    "minecraft-piglin": "images/minecraft-piglin.png",
    "minecraft-hoglin": "images/minecraft-hoglin.png",
    "minecraft-blaze": "images/minecraft-blaze.png",
    "minecraft-ghast": "images/minecraft-ghast.png",
    "minecraft-slime": "images/minecraft-slime.png",
    "minecraft-magma-cube": "images/minecraft-magma-cube.png",
    "minecraft-shulker": "images/minecraft-shulker.png",
    "minecraft-evoker": "images/minecraft-evoker.png",
    "minecraft-vindicator": "images/minecraft-vindicator.png",
    "minecraft-witch": "images/minecraft-witch.png",
    "minecraft-drowned": "images/minecraft-drowned.png",
    "minecraft-phantom": "images/minecraft-phantom.png",

    // DRAGON BALL
    "dragon-ball-goku": "images/dragon-ball-goku.png",
    "dragon-ball-vegeta": "images/dragon-ball-vegeta.png",
    "dragon-ball-gohan": "images/dragon-ball-gohan.png",
    "dragon-ball-piccolo": "images/dragon-ball-piccolo.png",
    "dragon-ball-trunks": "images/dragon-ball-trunks.png",
    "dragon-ball-goten": "images/dragon-ball-goten.png",
    "dragon-ball-future-trunks": "images/dragon-ball-future-trunks.png",
    "dragon-ball-bulma": "images/dragon-ball-bulma.png",
    "dragon-ball-krillin": "images/dragon-ball-krillin.png",
    "dragon-ball-yamcha": "images/dragon-ball-yamcha.png",
    "dragon-ball-tenshinhan": "images/dragon-ball-tenshinhan.png",
    "dragon-ball-chiaotzu": "images/dragon-ball-chiaotzu.png",
    "dragon-ball-master-roshi": "images/dragon-ball-master-roshi.png",
    "dragon-ball-frieza": "images/dragon-ball-frieza.png",
    "dragon-ball-cell": "images/dragon-ball-cell.png",
    "dragon-ball-majin-buu": "images/dragon-ball-majin-buu.png",
    "dragon-ball-kid-buu": "images/dragon-ball-kid-buu.png",
    "dragon-ball-beerus": "images/dragon-ball-beerus.png",
    "dragon-ball-whis": "images/dragon-ball-whis.png",
    "dragon-ball-broly": "images/dragon-ball-broly.png",
    "dragon-ball-bardock": "images/dragon-ball-bardock.png",
    "dragon-ball-raditz": "images/dragon-ball-raditz.png",
    "dragon-ball-nappa": "images/dragon-ball-nappa.png",
    "dragon-ball-gogeta": "images/dragon-ball-gogeta.png",
    "dragon-ball-vegito": "images/dragon-ball-vegito.png",
    "dragon-ball-jiren": "images/dragon-ball-jiren.png",
    "dragon-ball-hit": "images/dragon-ball-hit.png",
    "dragon-ball-zamasu": "images/dragon-ball-zamasu.png",
    "dragon-ball-goku-black": "images/dragon-ball-goku-black.png",
    "dragon-ball-android-17": "images/dragon-ball-android-17.png",
    "dragon-ball-android-18": "images/dragon-ball-android-18.png",
    "dragon-ball-android-16": "images/dragon-ball-android-16.png",
    "dragon-ball-perfect-cell": "images/dragon-ball-perfect-cell.png",
    "dragon-ball-dabura": "images/dragon-ball-dabura.png",
    "dragon-ball-cooler": "images/dragon-ball-cooler.png",
    "dragon-ball-janemba": "images/dragon-ball-janemba.png",
    "dragon-ball-pan": "images/dragon-ball-pan.png",
    "dragon-ball-videl": "images/dragon-ball-videl.png",
    "dragon-ball-kefla": "images/dragon-ball-kefla.png",
    "dragon-ball-caulifla": "images/dragon-ball-caulifla.png",

    // POKÉMON
    "pokemon-pikachu": "images/pokemon-pikachu.png",
    "pokemon-dracaufeu": "images/pokemon-dracaufeu.png",
    "pokemon-mewtwo": "images/pokemon-mewtwo.png",
    "pokemon-mew": "images/pokemon-mew.png",
    "pokemon-evoli": "images/pokemon-evoli.png",
    "pokemon-noctali": "images/pokemon-noctali.png",
    "pokemon-mentali": "images/pokemon-mentali.png",
    "pokemon-aquali": "images/pokemon-aquali.png",
    "pokemon-voltali": "images/pokemon-voltali.png",
    "pokemon-pyroli": "images/pokemon-pyroli.png",
    "pokemon-phyllali": "images/pokemon-phyllali.png",
    "pokemon-givrali": "images/pokemon-givrali.png",
    "pokemon-nymphali": "images/pokemon-nymphali.png",
    "pokemon-bulbizarre": "images/pokemon-bulbizarre.png",
    "pokemon-herbizarre": "images/pokemon-herbizarre.png",
    "pokemon-florizarre": "images/pokemon-florizarre.png",
    "pokemon-salameche": "images/pokemon-salameche.png",
    "pokemon-reptincel": "images/pokemon-reptincel.png",
    "pokemon-carapuce": "images/pokemon-carapuce.png",
    "pokemon-tortank": "images/pokemon-tortank.png",
    "pokemon-rondoudou": "images/pokemon-rondoudou.png",
    "pokemon-ronflex": "images/pokemon-ronflex.png",
    "pokemon-dracolosse": "images/pokemon-dracolosse.png",
    "pokemon-lugia": "images/pokemon-lugia.png",
    "pokemon-ho-oh": "images/pokemon-ho-oh.png",
    "pokemon-rayquaza": "images/pokemon-rayquaza.png",
    "pokemon-groudon": "images/pokemon-groudon.png",
    "pokemon-kyogre": "images/pokemon-kyogre.png",
    "pokemon-lucario": "images/pokemon-lucario.png",
    "pokemon-gardevoir": "images/pokemon-gardevoir.png",
    "pokemon-gengar": "images/pokemon-gengar.png",
    "pokemon-absol": "images/pokemon-absol.png",
    "pokemon-metamorph": "images/pokemon-metamorph.png",
    "pokemon-psy kokwak": "images/pokemon-psy kokwak.png",
    "pokemon-ectoplasma": "images/pokemon-ectoplasma.png",
    "pokemon-greninja": "images/pokemon-greninja.png",
    "pokemon-amphinobi": "images/pokemon-amphinobi.png",
    "pokemon-zoroark": "images/pokemon-zoroark.png",
    "pokemon-arceus": "images/pokemon-arceus.png",
    "pokemon-dialga": "images/pokemon-dialga.png",
    "pokemon-palkia": "images/pokemon-palkia.png",
    "pokemon-giratina": "images/pokemon-giratina.png",
    "pokemon-darkrai": "images/pokemon-darkrai.png",
    "pokemon-carchacrok": "images/pokemon-carchacrok.png",
    "pokemon-tiplouf": "images/pokemon-tiplouf.png",
    "pokemon-tortipouss": "images/pokemon-tortipouss.png",
    "pokemon-ouisticram": "images/pokemon-ouisticram.png",
    "pokemon-mimiqui": "images/pokemon-mimiqui.png",
    "pokemon-zacian": "images/pokemon-zacian.png",
    "pokemon-miraidon": "images/pokemon-miraidon.png",

    // BRAWL STARS
    "brawl-stars-shelly": "images/brawl-stars-shelly.png",
    "brawl-stars-colt": "images/brawl-stars-colt.png",
    "brawl-stars-nita": "images/brawl-stars-nita.png",
    "brawl-stars-bull": "images/brawl-stars-bull.png",
    "brawl-stars-jessie": "images/brawl-stars-jessie.png",
    "brawl-stars-brock": "images/brawl-stars-brock.png",
    "brawl-stars-dynamike": "images/brawl-stars-dynamike.png",
    "brawl-stars-bo": "images/brawl-stars-bo.png",
    "brawl-stars-tick": "images/brawl-stars-tick.png",
    "brawl-stars-8-bit": "images/brawl-stars-8-bit.png",
    "brawl-stars-emz": "images/brawl-stars-emz.png",
    "brawl-stars-stu": "images/brawl-stars-stu.png",
    "brawl-stars-poco": "images/brawl-stars-poco.png",
    "brawl-stars-el-primo": "images/brawl-stars-el-primo.png",
    "brawl-stars-rosa": "images/brawl-stars-rosa.png",
    "brawl-stars-jacky": "images/brawl-stars-jacky.png",
    "brawl-stars-darryl": "images/brawl-stars-darryl.png",
    "brawl-stars-penny": "images/brawl-stars-penny.png",
    "brawl-stars-carl": "images/brawl-stars-carl.png",
    "brawl-stars-gus": "images/brawl-stars-gus.png",
    "brawl-stars-piper": "images/brawl-stars-piper.png",
    "brawl-stars-pam": "images/brawl-stars-pam.png",
    "brawl-stars-frank": "images/brawl-stars-frank.png",
    "brawl-stars-bibi": "images/brawl-stars-bibi.png",
    "brawl-stars-bea": "images/brawl-stars-bea.png",
    "brawl-stars-nani": "images/brawl-stars-nani.png",
    "brawl-stars-edgar": "images/brawl-stars-edgar.png",
    "brawl-stars-griff": "images/brawl-stars-griff.png",
    "brawl-stars-grom": "images/brawl-stars-grom.png",
    "brawl-stars-bonnie": "images/brawl-stars-bonnie.png",
    "brawl-stars-gale": "images/brawl-stars-gale.png",
    "brawl-stars-colette": "images/brawl-stars-colette.png",
    "brawl-stars-belle": "images/brawl-stars-belle.png",
    "brawl-stars-ash": "images/brawl-stars-ash.png",
    "brawl-stars-lola": "images/brawl-stars-lola.png",

    // GTA 6
    "gta-6-lucia": "images/gta-6-lucia.png",
    "gta-6-jason": "images/gta-6-jason.png",
    "gta-6-cal-hampton": "images/gta-6-cal-hampton.png",
    "gta-6-boobie-ike": "images/gta-6-boobie-ike.png",
    "gta-6-dre-quan-priest": "images/gta-6-dre-quan-priest.png",
    "gta-6-real-dimez": "images/gta-6-real-dimez.png",
    "gta-6-bae-luxe": "images/gta-6-bae-luxe.png",
    "gta-6-roxy": "images/gta-6-roxy.png",
    "gta-6-raul-bautista": "images/gta-6-raul-bautista.png",
    "gta-6-brian-heder": "images/gta-6-brian-heder.png",
    "gta-6-stefanie": "images/gta-6-stefanie.png",
    "gta-6-leonida-man": "images/gta-6-leonida-man.png",
    "gta-6-dirt-bike-rider": "images/gta-6-dirt-bike-rider.png",
    "gta-6-hammer-lady": "images/gta-6-hammer-lady.png",
    "gta-6-twerking-woman": "images/gta-6-twerking-woman.png",
    "gta-6-gym-couple": "images/gta-6-gym-couple.png",
    "gta-6-yacht-party-guest": "images/gta-6-yacht-party-guest.png",
    "gta-6-club-guest": "images/gta-6-club-guest.png",
    "gta-6-beach-tourist": "images/gta-6-beach-tourist.png",
    "gta-6-vice-city-resident": "images/gta-6-vice-city-resident.png",

    // DEAD ISLAND 2
    "dead-island-2-jacob": "images/dead-island-2-jacob.png",
    "dead-island-2-amy": "images/dead-island-2-amy.png",
    "dead-island-2-dani": "images/dead-island-2-dani.png",
    "dead-island-2-ryan": "images/dead-island-2-ryan.png",
    "dead-island-2-carla": "images/dead-island-2-carla.png",
    "dead-island-2-bruno": "images/dead-island-2-bruno.png",
    "dead-island-2-sam-b": "images/dead-island-2-sam-b.png",
    "dead-island-2-ryder-white": "images/dead-island-2-ryder-white.png",
    "dead-island-2-emma-jaunt": "images/dead-island-2-emma-jaunt.png",
    "dead-island-2-patton": "images/dead-island-2-patton.png",
    "dead-island-2-andrea": "images/dead-island-2-andrea.png",
    "dead-island-2-dr-reed": "images/dead-island-2-dr-reed.png",
    "dead-island-2-konradt": "images/dead-island-2-konradt.png",
    "dead-island-2-michael-anders": "images/dead-island-2-michael-anders.png",
    "dead-island-2-tisha": "images/dead-island-2-tisha.png",

    // PERSONA 5
    "persona-5-joker": "images/persona-5-joker.png",
    "persona-5-ryuji-sakamoto": "images/persona-5-ryuji-sakamoto.png",
    "persona-5-ann-takamaki": "images/persona-5-ann-takamaki.png",
    "persona-5-morgana": "images/persona-5-morgana.png",
    "persona-5-yusuke-kitagawa": "images/persona-5-yusuke-kitagawa.png",
    "persona-5-makoto-niijima": "images/persona-5-makoto-niijima.png",
    "persona-5-futaba-sakura": "images/persona-5-futaba-sakura.png",
    "persona-5-haru-okumura": "images/persona-5-haru-okumura.png",
    "persona-5-goro-akechi": "images/persona-5-goro-akechi.png",
    "persona-5-kasumi-yoshizawa": "images/persona-5-kasumi-yoshizawa.png",
    "persona-5-sojiro-sakura": "images/persona-5-sojiro-sakura.png",
    "persona-5-igor": "images/persona-5-igor.png",
    "persona-5-caroline": "images/persona-5-caroline.png",
    "persona-5-justine": "images/persona-5-justine.png",
    "persona-5-lavenza": "images/persona-5-lavenza.png",
    "persona-5-sae-niijima": "images/persona-5-sae-niijima.png",
    "persona-5-mishima": "images/persona-5-mishima.png",
    "persona-5-hifumi-togo": "images/persona-5-hifumi-togo.png",
    "persona-5-chihaya-mifune": "images/persona-5-chihaya-mifune.png",
    "persona-5-takemi": "images/persona-5-takemi.png",
    "persona-5-kawakami": "images/persona-5-kawakami.png",
    "persona-5-ohya": "images/persona-5-ohya.png",
    "persona-5-shinya-oda": "images/persona-5-shinya-oda.png",
    "persona-5-iwai": "images/persona-5-iwai.png",
    "persona-5-maruki": "images/persona-5-maruki.png",
    "persona-5-jose": "images/persona-5-jose.png",
    "persona-5-zenkichi-hasegawa": "images/persona-5-zenkichi-hasegawa.png",
    "persona-5-sophia": "images/persona-5-sophia.png",
    "persona-5-wolf": "images/persona-5-wolf.png",

    // SPIDER-MAN
    "spider-man-peter-parker": "images/spider-man-peter-parker.png",
    "spider-man-miles-morales": "images/spider-man-miles-morales.png",
    "spider-man-gwen-stacy": "images/spider-man-gwen-stacy.png",
    "spider-man-mary-jane-watson": "images/spider-man-mary-jane-watson.png",
    "spider-man-harry-osborn": "images/spider-man-harry-osborn.png",
    "spider-man-norman-osborn": "images/spider-man-norman-osborn.png",
    "spider-man-otto-octavius": "images/spider-man-otto-octavius.png",
    "spider-man-venom": "images/spider-man-venom.png",
    "spider-man-carnage": "images/spider-man-carnage.png",
    "spider-man-green-goblin": "images/spider-man-green-goblin.png",
    "spider-man-doctor-octopus": "images/spider-man-doctor-octopus.png",
    "spider-man-electro": "images/spider-man-electro.png",
    "spider-man-sandman": "images/spider-man-sandman.png",
    "spider-man-vulture": "images/spider-man-vulture.png",
    "spider-man-mysterio": "images/spider-man-mysterio.png",
    "spider-man-kraven": "images/spider-man-kraven.png",
    "spider-man-black-cat": "images/spider-man-black-cat.png",
    "spider-man-kingpin": "images/spider-man-kingpin.png",
    "spider-man-prowler": "images/spider-man-prowler.png",
    "spider-man-lizard": "images/spider-man-lizard.png",
    "spider-man-shocker": "images/spider-man-shocker.png",
    "spider-man-rhino": "images/spider-man-rhino.png",
    "spider-man-scorpion": "images/spider-man-scorpion.png",
    "spider-man-mister-negative": "images/spider-man-mister-negative.png",
    "spider-man-silk": "images/spider-man-silk.png",
    "spider-man-spider-man-2099": "images/spider-man-spider-man-2099.png",
    "spider-man-spider-gwen": "images/spider-man-spider-gwen.png",
    "spider-man-spider-ham": "images/spider-man-spider-ham.png",
    "spider-man-spider-man-noir": "images/spider-man-spider-man-noir.png",
    "spider-man-spider-punk": "images/spider-man-spider-punk.png",
    "spider-man-spider-woman": "images/spider-man-spider-woman.png",
    "spider-man-ben-reilly": "images/spider-man-ben-reilly.png",
    "spider-man-kaine-parker": "images/spider-man-kaine-parker.png",
    "spider-man-madame-web": "images/spider-man-madame-web.png",
    "spider-man-morbius": "images/spider-man-morbius.png",
    "spider-man-tombstone": "images/spider-man-tombstone.png",
    "spider-man-hammerhead": "images/spider-man-hammerhead.png",
    "spider-man-scream": "images/spider-man-scream.png",
    "spider-man-anti-venom": "images/spider-man-anti-venom.png",

    // UNCHARTED
    "uncharted-nathan-drake": "images/uncharted-nathan-drake.png",
    "uncharted-victor-sullivan": "images/uncharted-victor-sullivan.png",
    "uncharted-elena-fisher": "images/uncharted-elena-fisher.png",
    "uncharted-chloe-frazer": "images/uncharted-chloe-frazer.png",
    "uncharted-sam-drake": "images/uncharted-sam-drake.png",
    "uncharted-nadine-ross": "images/uncharted-nadine-ross.png",
    "uncharted-rafe-adler": "images/uncharted-rafe-adler.png",
    "uncharted-harry-flynn": "images/uncharted-harry-flynn.png",
    "uncharted-charlie-cutter": "images/uncharted-charlie-cutter.png",
    "uncharted-eddy-raja": "images/uncharted-eddy-raja.png",
    "uncharted-katherine-marlowe": "images/uncharted-katherine-marlowe.png",
    "uncharted-talbot": "images/uncharted-talbot.png",
    "uncharted-zoran-lazarevic": "images/uncharted-zoran-lazarevic.png",
    "uncharted-tenzin": "images/uncharted-tenzin.png",
    "uncharted-jeff": "images/uncharted-jeff.png",
    "uncharted-avery": "images/uncharted-avery.png",
    "uncharted-hector-alcazar": "images/uncharted-hector-alcazar.png",
    "uncharted-asav": "images/uncharted-asav.png",
    "uncharted-orca": "images/uncharted-orca.png",
    "uncharted-nate-s-daughter": "images/uncharted-nate-s-daughter.png",

    // MARIO ODYSSEY
    "mario-odyssey-mario": "images/mario-odyssey-mario.png",
    "mario-odyssey-luigi": "images/mario-odyssey-luigi.png",
    "mario-odyssey-princess-peach": "images/mario-odyssey-princess-peach.png",
    "mario-odyssey-bowser": "images/mario-odyssey-bowser.png",
    "mario-odyssey-cappy": "images/mario-odyssey-cappy.png",
    "mario-odyssey-tiara": "images/mario-odyssey-tiara.png",
    "mario-odyssey-toad": "images/mario-odyssey-toad.png",
    "mario-odyssey-yoshi": "images/mario-odyssey-yoshi.png",
    "mario-odyssey-pauline": "images/mario-odyssey-pauline.png",
    "mario-odyssey-captain-toad": "images/mario-odyssey-captain-toad.png",
    "mario-odyssey-goomba": "images/mario-odyssey-goomba.png",
    "mario-odyssey-koopa-troopa": "images/mario-odyssey-koopa-troopa.png",
    "mario-odyssey-chain-chomp": "images/mario-odyssey-chain-chomp.png",
    "mario-odyssey-boo": "images/mario-odyssey-boo.png",
    "mario-odyssey-shy-guy": "images/mario-odyssey-shy-guy.png",
    "mario-odyssey-lakitu": "images/mario-odyssey-lakitu.png",
    "mario-odyssey-hammer-bro": "images/mario-odyssey-hammer-bro.png",
    "mario-odyssey-fire-bro": "images/mario-odyssey-fire-bro.png",
    "mario-odyssey-bullet-bill": "images/mario-odyssey-bullet-bill.png",
    "mario-odyssey-piranha-plant": "images/mario-odyssey-piranha-plant.png",
    "mario-odyssey-cheep-cheep": "images/mario-odyssey-cheep-cheep.png",
    "mario-odyssey-bob-omb": "images/mario-odyssey-bob-omb.png",
    "mario-odyssey-pokio": "images/mario-odyssey-pokio.png",
    "mario-odyssey-jaxi": "images/mario-odyssey-jaxi.png",
    "mario-odyssey-tostarenan": "images/mario-odyssey-tostarenan.png",
    "mario-odyssey-tostarenan-guard": "images/mario-odyssey-tostarenan-guard.png",
    "mario-odyssey-broode": "images/mario-odyssey-broode.png",
    "mario-odyssey-topper": "images/mario-odyssey-topper.png",
    "mario-odyssey-hariet": "images/mario-odyssey-hariet.png",
    "mario-odyssey-rango": "images/mario-odyssey-rango.png",
    "mario-odyssey-spewart": "images/mario-odyssey-spewart.png",
    "mario-odyssey-robobrood": "images/mario-odyssey-robobrood.png",
    "mario-odyssey-madame-broode": "images/mario-odyssey-madame-broode.png",
    "mario-odyssey-bowser-s-minion": "images/mario-odyssey-bowser-s-minion.png",
    "mario-odyssey-dorrie": "images/mario-odyssey-dorrie.png",
    "mario-odyssey-uproot": "images/mario-odyssey-uproot.png",
    "mario-odyssey-glydon": "images/mario-odyssey-glydon.png",
    "mario-odyssey-wiggler": "images/mario-odyssey-wiggler.png"
};

// ==========================================
// VARIABLES
// ==========================================

let characters = [];
let collection = {};
let currentBooster = [];
let currentCardIndex = 0;

// ==========================================
// IMAGES MANUELLES
// ==========================================

const FALLBACK_IMAGE =
    "data:image/svg+xml;charset=UTF-8," +
    encodeURIComponent(`
        <svg xmlns="http://www.w3.org/2000/svg" width="500" height="700">
            <rect width="100%" height="100%" fill="#171717"/>
            <text x="50%" y="46%" text-anchor="middle"
                fill="#d6a52d" font-size="35" font-family="Arial">ZUBRA</text>
            <text x="50%" y="55%" text-anchor="middle"
                fill="#888" font-size="18" font-family="Arial">Image à ajouter</text>
        </svg>
    `);

const CHARACTER_IMAGES = {
    // Exemple :
    // "gta-v-franklin": "images/franklin.jpg",
    // "gta-v-michael": "images/michael.jpg",
    // "gta-v-trevor": "images/trevor.jpg"
};

function getCharacterImage(character) {
    return CHARACTER_IMAGES[character.id] || FALLBACK_IMAGE;
}

function displayCharacterImage(image, character) {
    if (!image || !character) return;

    image.src = getCharacterImage(character);
    image.alt = character.name;

    image.onerror = function () {
        image.onerror = null;
        image.src = FALLBACK_IMAGE;
    };
}

// ==========================================
// OUTILS
// ==========================================

function slugify(text) {
    return text
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}

// ==========================================
// RARETÉS FIXES
// ==========================================

const raritySequence = [];

for (let i = 0; i < 130; i++) raritySequence.push("Common");
for (let i = 0; i < 40; i++) raritySequence.push("Uncommon");
for (let i = 0; i < 18; i++) raritySequence.push("Rare");
for (let i = 0; i < 8; i++) raritySequence.push("Epic");
for (let i = 0; i < 3; i++) raritySequence.push("Legendary");
raritySequence.push("Mythic");

function initializeCharacters() {
    characters = [];

    let globalIndex = 0;

    Object.entries(characterLists).forEach(([game, names]) => {
        names.forEach(name => {
            const id = ${slugify(game)}-${slugify(name)};

            characters.push({
                id,
                name,
                game,
                rarity: raritySequence[globalIndex % raritySequence.length]
            });

            globalIndex++;
        });
    });

    console.log("Personnages chargés :", characters.length);
}

// ==========================================
// FILTRE DES UNIVERS
// ==========================================

function initializeGameFilter() {
    const filter = document.getElementById("game-filter");
    if (!filter) return;

    filter.innerHTML = '<option value="all">Tous les univers</option>';

    Object.keys(characterLists).forEach(game => {
        const option = document.createElement("option");
        option.value = game;
        option.textContent = game;
        filter.appendChild(option);
    });
}

// ==========================================
// SAUVEGARDE
// ==========================================

function loadCollection() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        collection = saved && typeof saved === "object" ? saved : {};
    } catch (error) {
        console.error("Erreur de sauvegarde :", error);
        collection = {};
    }

    const validCollection = {};

    Object.values(collection).forEach(savedCard => {
        if (!savedCard || !savedCard.id) return;

        const character = characters.find(item => item.id === savedCard.id);
        if (!character) return;

        const quantity = Math.max(0, Number(savedCard.quantity) || 0);

        if (quantity > 0) {
            validCollection[character.id] = {
                ...character,
                quantity
            };
        }
    });

    collection = validCollection;
    saveCollection();
}

function saveCollection() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(collection));
    } catch (error) {
        console.error("Impossible de sauvegarder :", error);
    }
}

function addToCollection(character) {
    if (!character) return;

    if (!collection[character.id]) {
        collection[character.id] = {
            ...character,
            quantity: 0
        };
    }

    collection[character.id].quantity++;
    saveCollection();
}

// ==========================================
// TIRAGE
// ==========================================

function getRandomRarity() {
    const random = Math.random() * 100;
    let total = 0;

    for (const [rarity, probability] of Object.entries(DROP_RATES)) {
        total += probability;
        if (random < total) return rarity;
    }

    return "Common";
}

function drawCharacter() {
    if (!characters.length) return null;

    const rarity = getRandomRarity();

    let available = characters.filter(character => character.rarity === rarity);

    if (!available.length) available = characters;

    return available[Math.floor(Math.random() * available.length)];
}

// ==========================================
// BOOSTER
// ==========================================

function createBooster() {
    if (!characters.length) {
        alert("Aucun personnage n'est chargé.");
        return;
    }

    currentBooster = [];

    for (let i = 0; i < CARDS_PER_BOOSTER; i++) {
        const character = drawCharacter();

        if (!character) continue;

        currentBooster.push(character);
        addToCollection(character);
    }

    currentCardIndex = 0;

    document.getElementById("booster-section").classList.add("hidden");
    document.getElementById("reveal-container").classList.remove("hidden");
    document.getElementById("finished").classList.add("hidden");

    displayCurrentCard();
}

// ==========================================
// AFFICHAGE CARTE
// ==========================================

function displayCurrentCard() {
    const character = currentBooster[currentCardIndex];
    if (!character) return;

    const image = document.getElementById("character-image");
    const name = document.getElementById("character-name");
    const game = document.getElementById("character-game");
    const rarity = document.getElementById("character-rarity");
    const counter = document.getElementById("card-counter");
    const card = document.getElementById("card");

    displayCharacterImage(image, character);

    if (name) name.textContent = character.name;
    if (game) game.textContent = character.game;

    if (rarity) {
        rarity.textContent = character.rarity.toUpperCase();
        rarity.className = rarity-${character.rarity.toLowerCase()};
    }

    if (counter) {
        counter.textContent = Carte ${currentCardIndex + 1} / ${currentBooster.length};
    }

    if (card) {
        card.classList.remove("flipped");
        requestAnimationFrame(() => card.classList.add("flipped"));
    }
}

function nextCard() {
    currentCardIndex++;

    if (currentCardIndex >= currentBooster.length) {
        finishBooster();
        return;
    }

    displayCurrentCard();
}

// ==========================================
// FIN BOOSTER
// ==========================================

function finishBooster() {
    document.getElementById("reveal-container").classList.add("hidden");
    document.getElementById("finished").classList.remove("hidden");

    const results = document.getElementById("booster-results");
    if (!results) return;

    results.innerHTML = "";

    currentBooster.forEach(character => {
        const item = document.createElement("div");
        item.className = "mini-card";

        const image = document.createElement("img");
        displayCharacterImage(image, character);

        const title = document.createElement("strong");
        title.textContent = character.name;

        const game = document.createElement("p");
        game.textContent = character.game;

        const rarity = document.createElement("span");
        rarity.className = rarity-label rarity-${character.rarity.toLowerCase()};
        rarity.textContent = character.rarity.toUpperCase();

        item.append(image, title, game, rarity);
        results.appendChild(item);
    });

    displayCollection();
}

// ==========================================
// NAVIGATION
// ==========================================

function showPage(pageId) {
    const targetPage = document.getElementById(pageId);
    if (!targetPage) return;

    document.querySelectorAll(".app-page").forEach(page => {
        page.classList.remove("active");
    });

    targetPage.classList.add("active");

    document.querySelectorAll(".nav-button").forEach(button => {
        button.classList.toggle("active", button.dataset.page === pageId);
    });

    if (pageId === "collection-page") {
        displayCollection();
    }
}

function goHome() {
    document.getElementById("finished").classList.add("hidden");
    document.getElementById("reveal-container").classList.add("hidden");
    document.getElementById("booster-section").classList.remove("hidden");

    showPage("home-page");
}

// ==========================================
// COLLECTION
// ==========================================

function displayCollection() {
    const container = document.getElementById("collection");
    if (!container) return;

    container.innerHTML = "";

    const search = (document.getElementById("collection-search")?.value || "").toLowerCase().trim();
    const gameFilter = document.getElementById("game-filter")?.value || "all";
    const rarityFilter = document.getElementById("rarity-filter")?.value || "all";
    const sortFilter = document.getElementById("sort-filter")?.value || "name";

    let ownedCharacters = Object.values(collection).filter(character => {
        const matchesSearch =
            character.name.toLowerCase().includes(search) ||
            character.game.toLowerCase().includes(search);

        const matchesGame = gameFilter === "all" || character.game === gameFilter;
        const matchesRarity = rarityFilter === "all" || character.rarity === rarityFilter;

        return matchesSearch && matchesGame && matchesRarity;
    });

    if (sortFilter === "name") {
        ownedCharacters.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortFilter === "rarity") {
        const order = ["Mythic", "Legendary", "Epic", "Rare", "Uncommon", "Common"];
        ownedCharacters.sort((a, b) => order.indexOf(a.rarity) - order.indexOf(b.rarity));
    }

    if (sortFilter === "quantity") {
        ownedCharacters.sort((a, b) => b.quantity - a.quantity);
    }

    ownedCharacters.forEach(character => {
        const card = document.createElement("div");
        card.className = "mini-card";

        const image = document.createElement("img");
        displayCharacterImage(image, character);

        const title = document.createElement("strong");
        title.textContent = character.name;

        const game = document.createElement("p");
        game.textContent = character.game;

        const rarity = document.createElement("span");
        rarity.className = rarity-label rarity-${character.rarity.toLowerCase()};
        rarity.textContent = character.rarity.toUpperCase();

        const quantity = document.createElement("p");
        quantity.className = "quantity";
        quantity.textContent = Possédée : ${character.quantity};

        card.append(image, title, game, rarity, quantity);
        container.appendChild(card);
    });

    const emptyMessage = document.getElementById("empty-collection");

    if (emptyMessage) {
        emptyMessage.style.display = ownedCharacters.length === 0 ? "block" : "none";

        emptyMessage.textContent =
            Object.keys(collection).length > 0
                ? "Aucun personnage ne correspond à ta recherche."
                : "Tu n'as pas encore de cartes. Ouvre ton premier booster !";
    }

    const uniqueCount = Object.keys(collection).length;
    const totalCount = Object.values(collection).reduce(
        (total, character) => total + character.quantity,
        0
    );

    document.getElementById("collection-count").textContent = ${totalCount} cartes;
    document.getElementById("collection-unique").textContent =
        ${uniqueCount} / ${characters.length} personnages;
}

// ==========================================
// FILTRES
// ==========================================

function initializeFilters() {
    document.getElementById("collection-search")
        ?.addEventListener("input", displayCollection);

    document.getElementById("game-filter")
        ?.addEventListener("change", displayCollection);

    document.getElementById("rarity-filter")
        ?.addEventListener("change", displayCollection);

    document.getElementById("sort-filter")
        ?.addEventListener("change", displayCollection);
}

// ==========================================
// BOUTONS
// ==========================================

function initializeButtons() {
    document.addEventListener("click", event => {
        const target = event.target;

        if (!(target instanceof Element)) return;

        const navButton = target.closest(".nav-button");

        if (navButton) {
            showPage(navButton.dataset.page);
            return;
        }

        if (target.closest("#open-booster") || target.closest(".booster")) {
            createBooster();
            return;
        }

        if (target.closest("#next-card")) {
            nextCard();
            return;
        }

        if (
            target.closest("#card") &&
            !document.getElementById("reveal-container").classList.contains("hidden")
        ) {
            nextCard();
            return;
        }

        if (target.closest("#restart")) {
            createBooster();
            return;
        }

        if (target.closest("#back-home")) {
            goHome();
        }
    });
}

// ==========================================
// DÉMARRAGE
// ==========================================

function startZubra() {
    try {
        initializeCharacters();
        initializeGameFilter();
        loadCollection();
        initializeFilters();
        initializeButtons();
        displayCollection();

        const status = document.getElementById("app-status");

        if (status) {
            status.textContent = ZUBRA prêt — ${characters.length} personnages chargés;
        }

        console.log("ZUBRA est prêt !");
        console.log("Personnages :", characters.length);
        console.log("Univers :", Object.keys(characterLists).length);

    } catch (error) {
        console.error("Erreur au démarrage de ZUBRA :", error);

        const status = document.getElementById("app-status");

        if (status) {
            status.textContent = "Erreur de chargement : consulte app.js";
        }
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startZubra, { once: true });
} else {
    startZubra();
}
