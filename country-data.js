// country-data.js - Contains data about the top 10 military powers

const countryData = [
    {
        rank: 1,
        name: "United States",
        flag: "🇺🇸",
        power: 0.0712,
        budget: 831.0, // in billion USD
        fighters: 1610,
        tanks: 4657,
        carriers: 11,
        submarines: 53,
        personnel: 1328000,
        description: "The United States maintains the strongest military force globally with the highest defense budget and advanced capabilities across all domains."
    },
    {
        rank: 2,
        name: "Russia",
        flag: "🇷🇺",
        power: 0.0714,
        budget: 109.0,
        fighters: 1008,
        tanks: 1100,
        carriers: 1,
        submarines: 64,
        personnel: 1320000,
        description: "Russia possesses one of the largest military forces with extensive nuclear capabilities and a renewed focus on modernizing its equipment."
    },
    {
        rank: 3,
        name: "China",
        flag: "🇨🇳",
        power: 0.0722,
        budget: 227.0,
        fighters: 1975,
        tanks: 6457,
        carriers: 3,
        submarines: 66,
        personnel: 2035000,
        description: "China's rapidly expanding military includes the largest naval fleet by number and growing air and land capabilities with significant investment in advanced technologies."
    },
    {
        rank: 4,
        name: "India",
        flag: "🇮🇳",
        power: 0.1023,
        budget: 75.0,
        fighters: 580,
        tanks: 3700,
        carriers: 2,
        submarines: 17,
        personnel: 1455000,
        description: "India maintains one of the largest standing armies and has been investing heavily in modernizing its equipment across all branches."
    },
    {
        rank: 5,
        name: "South Korea",
        flag: "🇰🇷",
        power: 0.1416,
        budget: 44.7,
        fighters: 414,
        tanks: 3754,
        carriers: 2,
        submarines: 21,
        personnel: 600000,
        description: "South Korea possesses a technologically advanced military focused on defensive capabilities against North Korean threats."
    },
    {
        rank: 6,
        name: "United Kingdom",
        flag: "🇬🇧",
        power: 0.1443,
        budget: 68.5,
        fighters: 137,
        tanks: 219,
        carriers: 2,
        submarines: 10,
        personnel: 156600,
        description: "The UK maintains a professional military with global reach through a balanced navy, air force, and land forces, including nuclear capabilities."
    },
    {
        rank: 7,
        name: "Japan",
        flag: "🇯🇵",
        power: 0.1501,
        budget: 49.1,
        fighters: 253,
        tanks: 111,
        carriers: 4,
        submarines: 23,
        personnel: 247150,
        description: "Japan's Self-Defense Forces feature advanced naval and air capabilities, with a focus on regional defense and increasing capabilities."
    },
    {
        rank: 8,
        name: "Turkey",
        flag: "🇹🇷",
        power: 0.1661,
        budget: 12.2,
        fighters: 253,
        tanks: 2253,
        carriers: 1,
        submarines: 12,
        personnel: 355200,
        description: "Turkey possesses a significant military with growing domestic defense industry and strategic positioning between Europe and the Middle East."
    },
    {
        rank: 9,
        name: "Pakistan",
        flag: "🇵🇰",
        power: 0.1712,
        budget: 11.3,
        fighters: 362,
        tanks: 1850,
        carriers: 0,
        submarines: 8,
        personnel: 654000,
        description: "Pakistan maintains a strong military with nuclear capabilities, primarily focused on regional balance with India."
    },
    {
        rank: 10,
        name: "Italy",
        flag: "🇮🇹",
        power: 0.1919,
        budget: 32.0,
        fighters: 138,
        tanks: 200,
        carriers: 2,
        submarines: 8,
        personnel: 267500,
        description: "Italy maintains a balanced military with significant naval capabilities including aircraft carriers, contributing to NATO and Mediterranean security."
    }
];

const militaryTrends = {
    "United States": {
        focus: ["AI Integration", "Hypersonic Weapons", "Space Capabilities"],
        challenges: ["Aging Equipment", "Rising Peer Competition"],
        projections: "Continued technological advantage but narrowing gap with China and Russia"
    },
    "Russia": {
        focus: ["Hypersonic Missiles", "Arctic Operations", "Electronic Warfare"],
        challenges: ["Economic Constraints", "Technological Gaps", "Equipment Losses in Ukraine"],
        projections: "Continued focus on asymmetric capabilities to counter NATO"
    },
    "China": {
        focus: ["Naval Expansion", "Regional Dominance", "Advanced Electronics"],
        challenges: ["Limited Combat Experience", "Force Projection Limitations"],
        projections: "Continued rapid expansion of capabilities, especially naval and air forces"
    },
    "India": {
        focus: ["Domestic Production", "Multi-Domain Integration", "Naval Expansion"],
        challenges: ["Procurement Bureaucracy", "Multi-source Equipment Integration"],
        projections: "Gradual modernization with focus on regional threats"
    },
    "South Korea": {
        focus: ["Missile Defense", "Unmanned Systems", "C4ISR Capabilities"],
        challenges
: ["North Korean Threat", "Reliance on US Alliance"],
        projections: "Continued technological advancement and greater military autonomy"
    },
    "United Kingdom": {
        focus: ["Naval Power", "Cyber Capabilities", "Special Forces"],
        challenges: ["Budget Constraints", "Equipment Modernization Delays"],
        projections: "Focused capabilities with emphasis on force projection through naval assets"
    },
    "Japan": {
        focus: ["Missile Defense", "Maritime Security", "Force Integration"],
        challenges: ["Constitutional Limitations", "Aging Population"],
        projections: "Gradual expansion of capabilities beyond strict self-defense"
    },
    "Turkey": {
        focus: ["Domestic Arms Production", "Drone Technology", "Regional Power Projection"],
        challenges: ["Economic Instability", "NATO Relationship Tensions"],
        projections: "Increasing military autonomy with native equipment development"
    },
    "Pakistan": {
        focus: ["Nuclear Deterrence", "Counter-terrorism", "Strategic Partnership with China"],
        challenges: ["Economic Limitations", "Internal Security"],
        projections: "Maintained focus on Indian threat with modernization where affordable"
    },
    "Italy": {
        focus: ["Naval Capabilities", "Mediterranean Security", "NATO Contributions"],
        challenges: ["Budget Constraints", "Aging Equipment"],
        projections: "Continued specialization in naval and air capabilities"
    }
};

const regionalConflicts = [
    {
        name: "Eastern Europe",
        countries: ["Russia", "Ukraine"],
        impact: "Significant Russian equipment losses and accelerated Western military modernization",
        status: "Active"
    },
    {
        name: "South China Sea",
        countries: ["China", "Taiwan", "United States", "Japan"],
        impact: "Naval and air force buildups, increased regional tensions",
        status: "Tense"
    },
    {
        name: "Middle East",
        countries: ["Israel", "Iran", "Saudi Arabia"],
        impact: "Advanced missile systems proliferation, drone warfare advancement",
        status: "Ongoing"
    },
    {
        name: "India-China Border",
        countries: ["India", "China"],
        impact: "Increased mountain warfare capabilities, infrastructure development",
        status: "Periodic Skirmishes"
    },
    {
        name: "Korean Peninsula",
        countries: ["South Korea", "North Korea", "United States"],
        impact: "Advanced missile defense systems, cyber capabilities enhancement",
        status: "Tense Standoff"
    }
];
