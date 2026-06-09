const decepticons = [
{ id:"megatron", name:"Megatron", faction:"Decepticon", role:"Leader", alt:"Gun", power:98, speed:72, intelligence:94, endurance:94 },
{ id:"starscream", name:"Starscream", faction:"Decepticon", role:"Air Commander", alt:"Jet", power:85, speed:96, intelligence:82, endurance:70 },
{ id:"soundwave", name:"Soundwave", faction:"Decepticon", role:"Communications", alt:"Cassette Player", power:88, speed:64, intelligence:92, endurance:84 },
{ id:"shockwave", name:"Shockwave", faction:"Decepticon", role:"Scientist", alt:"Laser Gun", power:92, speed:58, intelligence:99, endurance:88 },
{ id:"thundercracker", name:"Thundercracker", faction:"Decepticon", role:"Seeker", alt:"Jet", power:82, speed:90, intelligence:75, endurance:76 },
{ id:"skywarp", name:"Skywarp", faction:"Decepticon", role:"Seeker", alt:"Jet", power:80, speed:92, intelligence:70, endurance:75 },
{ id:"reflector", name:"Reflector", faction:"Decepticon", role:"Spy", alt:"Camera", power:68, speed:58, intelligence:80, endurance:68 },
{ id:"ravage", name:"Ravage", faction:"Decepticon", role:"Spy", alt:"Cassette", power:76, speed:90, intelligence:74, endurance:70 },
{ id:"laserbeak", name:"Laserbeak", faction:"Decepticon", role:"Spy", alt:"Cassette", power:70, speed:92, intelligence:72, endurance:64 },
{ id:"rumble", name:"Rumble", faction:"Decepticon", role:"Demolition", alt:"Cassette", power:74, speed:70, intelligence:66, endurance:72 },
{ id:"frenzy", name:"Frenzy", faction:"Decepticon", role:"Demolition", alt:"Cassette", power:73, speed:72, intelligence:66, endurance:70 },
{ id:"astrotrain", name:"Astrotrain", faction:"Decepticon", role:"Triple Changer", alt:"Train/Shuttle", power:85, speed:65, intelligence:78, endurance:82 },
{ id:"blitzwing", name:"Blitzwing", faction:"Decepticon", role:"Triple Changer", alt:"Tank/Jet", power:90, speed:70, intelligence:72, endurance:85 },
{ id:"dirge", name:"Dirge", faction:"Decepticon", role:"Conehead Seeker", alt:"Jet", power:78, speed:88, intelligence:68, endurance:74 },
{ id:"thrust", name:"Thrust", faction:"Decepticon", role:"Conehead Seeker", alt:"Jet", power:80, speed:90, intelligence:70, endurance:74 },
{ id:"ramjet", name:"Ramjet", faction:"Decepticon", role:"Conehead Seeker", alt:"Jet", power:84, speed:86, intelligence:65, endurance:80 },

{ id:"scrapper", name:"Scrapper", faction:"Decepticon", role:"Constructicon Leader", alt:"Loader", power:82, speed:58, intelligence:86, endurance:82 },
{ id:"hook", name:"Hook", faction:"Decepticon", role:"Engineer", alt:"Crane", power:76, speed:52, intelligence:90, endurance:78 },
{ id:"bonecrusher", name:"Bonecrusher", faction:"Decepticon", role:"Demolitions", alt:"Bulldozer", power:86, speed:50, intelligence:66, endurance:88 },
{ id:"long-haul", name:"Long Haul", faction:"Decepticon", role:"Transport", alt:"Dump Truck", power:84, speed:48, intelligence:68, endurance:90 },
{ id:"mixmaster", name:"Mixmaster", faction:"Decepticon", role:"Chemist", alt:"Cement Mixer", power:80, speed:50, intelligence:88, endurance:78 },
{ id:"scavenger", name:"Scavenger", faction:"Decepticon", role:"Mining", alt:"Excavator", power:78, speed:52, intelligence:72, endurance:80 },
{ id:"devastator", name:"Devastator", faction:"Decepticon", role:"Combiner", alt:"Constructicon Combiner", power:100, speed:45, intelligence:50, endurance:98 },

{ id:"bombshell", name:"Bombshell", faction:"Decepticon", role:"Mind Control", alt:"Beetle", power:82, speed:68, intelligence:88, endurance:78 },
{ id:"kickback", name:"Kickback", faction:"Decepticon", role:"Manipulator", alt:"Grasshopper", power:76, speed:74, intelligence:84, endurance:72 },
{ id:"shrapnel", name:"Shrapnel", faction:"Decepticon", role:"Electric Warrior", alt:"Stag Beetle", power:84, speed:70, intelligence:76, endurance:80 },

{ id:"motormaster", name:"Motormaster", faction:"Decepticon", role:"Stunticon Leader", alt:"Truck", power:90, speed:75, intelligence:76, endurance:92 },
{ id:"breakdown", name:"Breakdown", faction:"Decepticon", role:"Stunticon", alt:"Car", power:76, speed:86, intelligence:72, endurance:74 },
{ id:"dead-end", name:"Dead End", faction:"Decepticon", role:"Stunticon", alt:"Car", power:78, speed:84, intelligence:78, endurance:76 },
{ id:"drag-strip", name:"Drag Strip", faction:"Decepticon", role:"Stunticon", alt:"Race Car", power:80, speed:92, intelligence:72, endurance:72 },
{ id:"wildrider", name:"Wildrider", faction:"Decepticon", role:"Stunticon", alt:"Car", power:79, speed:88, intelligence:64, endurance:74 },
{ id:"menasor", name:"Menasor", faction:"Decepticon", role:"Combiner", alt:"Stunticon Combiner", power:98, speed:72, intelligence:45, endurance:96 },

{ id:"onslaught", name:"Onslaught", faction:"Decepticon", role:"Combaticon Leader", alt:"Truck", power:88, speed:60, intelligence:90, endurance:86 },
{ id:"brawl", name:"Brawl", faction:"Decepticon", role:"Combaticon", alt:"Tank", power:90, speed:50, intelligence:60, endurance:92 },
{ id:"swindle", name:"Swindle", faction:"Decepticon", role:"Combaticon", alt:"Jeep", power:72, speed:70, intelligence:88, endurance:70 },
{ id:"vortex", name:"Vortex", faction:"Decepticon", role:"Combaticon", alt:"Helicopter", power:78, speed:84, intelligence:74, endurance:76 },
{ id:"blast-off", name:"Blast Off", faction:"Decepticon", role:"Combaticon", alt:"Shuttle", power:82, speed:88, intelligence:78, endurance:78 },
{ id:"bruticus", name:"Bruticus", faction:"Decepticon", role:"Combiner", alt:"Combaticon Combiner", power:99, speed:60, intelligence:48, endurance:98 },

{ id:"galvatron", name:"Galvatron", faction:"Decepticon", role:"Leader", alt:"Cannon", power:99, speed:75, intelligence:80, endurance:96 },
{ id:"cyclonus", name:"Cyclonus", faction:"Decepticon", role:"Air Commander", alt:"Jet", power:90, speed:92, intelligence:86, endurance:84 },
{ id:"scourge", name:"Scourge", faction:"Decepticon", role:"Tracker", alt:"Hovercraft", power:86, speed:84, intelligence:80, endurance:82 }
];

export default decepticons;
