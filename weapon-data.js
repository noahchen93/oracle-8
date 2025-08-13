// weapon-data.js - Contains data about military equipment for comparison

const weaponData = {
    fighters: [
        {
            id: "f35a",
            name: "F-35A Lightning II",
            country: "United States",
            countryCode: "us",
            type: "5th Gen Multirole Fighter",
            manufacturer: "Lockheed Martin",
            inService: "2015-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/F-35A_flight_%28cropped%29.jpg/1200px-F-35A_flight_%28cropped%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/F-35A_three-view.PNG/1200px-F-35A_three-view.PNG",
                "https://upload.wikimedia.org/wikipedia/commons/e/ea/F-35A_cockpit.jpeg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/F-35_Weapons_Bay.jpg/1200px-F-35_Weapons_Bay.jpg"
            ],
            specifications: {
                crew: "1",
                length: "15.4 m",
                wingspan: "10.7 m",
                height: "4.33 m",
                emptyWeight: "13,154 kg",
                maxTakeoffWeight: "29,900 kg",
                powerplant: "Pratt & Whitney F135-PW-100",
                thrust: "191 kN",
                maxSpeed: "Mach 1.6+",
                combatRadius: "1,239 km",
                range: "2,800 km",
                serviceCeiling: "15,240 m",
                rateOfClimb: "259 m/s",
                gLimits: "+9.0 g"
            },
            armament: {
                gun: "1× 25 mm GAU-22/A cannon",
                hardpoints: "6× external, 4× internal weapons stations",
                airToAir: ["AIM-120 AMRAAM", "AIM-9X Sidewinder"],
                airToGround: ["AGM-158 JASSM", "GBU-31 JDAM", "GBU-39 SDB"]
            },
            capabilities: {
                stealth: 95,
                range: 70,
                avionics: 90,
                weapons: 75,
                maneuverability: 65,
                speed: 80
            },
            description: "The F-35A Lightning II is a fifth-generation, single-seat, single-engine, all-weather stealth multirole combat aircraft designed for ground-attack and air superiority missions. It features advanced sensors, information fusion, and network connectivity, providing superior situational awareness.",
            roles: [
                {
                    name: "Air Superiority",
                    icon: "shield",
                    description: "Advanced stealth and missile capabilities for air-to-air combat."
                },
                {
                    name: "Strike Missions",
                    icon: "target",
                    description: "Precision bombing capability with internal weapons carriage."
                },
                {
                    name: "Electronic Warfare",
                    icon: "radio",
                    description: "Advanced sensor fusion and electronic warfare capabilities."
                }
            ],
            history: [
                {
                    year: 2001,
                    event: "JSF Program Begins",
                    description: "Lockheed Martin awarded JSF contract."
                },
                {
                    year: 2006,
                    event: "First Flight",
                    description: "F-35 prototype completes first flight."
                },
                {
                    year: 2015,
                    event: "USAF IOC",
                    description: "F-35A achieves Initial Operational Capability with the USAF."
                },
                {
                    year: 2018,
                    event: "First Combat Use",
                    description: "Israeli F-35I aircraft first used in combat operations."
                }
            ]
        },
        {
            id: "j20",
            name: "J-20 Mighty Dragon",
            country: "China",
            countryCode: "cn",
            type: "5th Gen Air Superiority Fighter",
            manufacturer: "Chengdu Aerospace Corporation",
            inService: "2017-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/J-20_at_CCAS2022_%2820220827103426%29.jpg/1200px-J-20_at_CCAS2022_%2820220827103426%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/6/66/J-20_at_Airshow_China_2022_%28cropped%29.png",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/J-20_stealth_fighter_%28landing%29.jpg/1200px-J-20_stealth_fighter_%28landing%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/J-20_Stealth_Fighter_in_flight.jpg/1200px-J-20_Stealth_Fighter_in_flight.jpg"
            ],
            specifications: {
                crew: "1",
                length: "20.3-20.5 m",
                wingspan: "12.88-13.5 m",
                height: "4.45 m",
                emptyWeight: "~19,000 kg (estimated)",
                maxTakeoffWeight: "34,000-37,000 kg",
                powerplant: "WS-10C (early models) / WS-15 (planned)",
                thrust: "~155 kN per engine",
                maxSpeed: "Mach 2.0 (2,126 km/h)",
                combatRadius: "2,000 km",
                range: "5,500 km",
                serviceCeiling: "~20,000 m",
                rateOfClimb: "304 m/s",
                gLimits: "+9.0 g"
            },
            armament: {
                gun: "Internal cannon (likely 23mm or 30mm)",
                hardpoints: "Internal weapons bays, possibly external hardpoints",
                airToAir: ["PL-15", "PL-10", "PL-21 (suspected)"],
                airToGround: ["Various precision guided munitions", "Anti-ship missiles"]
            },
            capabilities: {
                stealth: 85,
                range: 85,
                avionics: 80,
                weapons: 85,
                maneuverability: 75,
                speed: 90
            },
            description: "The Chengdu J-20 is a fifth-generation, stealth, twinjet, all-weather fighter aircraft developed by China's Chengdu Aerospace Corporation for the People's Liberation Army Air Force. The J-20 is designed as an air superiority fighter with precision strike capability.",
            roles: [
                {
                    name: "Air Superiority",
                    icon: "shield",
                    description: "Stealth and long-range missiles for air dominance."
                },
                {
                    name: "Maritime Strike",
                    icon: "anchor",
                    description: "Long-range anti-ship capabilities."
                },
                {
                    name: "Strategic Deterrence",
                    icon: "target",
                    description: "Deep penetration capability against advanced air defenses."
                }
            ],
            history: [
                {
                    year: 2011,
                    event: "First Flight",
                    description: "J-20 prototype made its first flight."
                },
                {
                    year: 2016,
                    event: "Public Debut",
                    description: "First public display at Zhuhai Airshow."
                },
                {
                    year: 2017,
                    event: "Initial Service",
                    description: "Entered service with the PLAAF."
                },
                {
                    year: 2021,
                    event: "WS-10C Engines",
                    description: "Transition from Russian to domestic engines."
                }
            ]
        },
        {
            id: "su57",
            name: "Su-57 Felon",
            country: "Russia",
            countryCode: "ru",
            type: "5th Gen Multirole Fighter",
            manufacturer: "Sukhoi",
            inService: "2020-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Sukhoi_Design_Bureau_-_51_%28modified%29.jpg/1200px-Sukhoi_Design_Bureau_-_51_%28modified%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Sukhoi_T-50_in_flight_2010.jpg/1200px-Sukhoi_T-50_in_flight_2010.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Sukhoi_Design_Bureau%2C_054%2C_Sukhoi_Su-57_%2849581303277%29.jpg/1200px-Sukhoi_Design_Bureau%2C_054%2C_Sukhoi_Su-57_%2849581303277%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/d/d4/Su-57_at_MAKS-2019_%2848647344836%29.jpg"
            ],
            specifications: {
                crew: "1",
                length: "20.1 m",
                wingspan: "14.1 m",
                height: "4.6 m",
                emptyWeight: "18,000 kg",
                maxTakeoffWeight: "35,000 kg",
                powerplant: "2× Saturn AL-41F1 or izdeliye 30 (planned)",
                thrust: "147 kN per engine",
                maxSpeed: "Mach 2.0 (2,135 km/h)",
                combatRadius: "1,500 km",
                range: "3,500 km",
                serviceCeiling: "20,000 m",
                rateOfClimb: "~300 m/s",
                gLimits: "+9.0 g"
            },
            armament: {
                gun: "1× 30 mm GSh-30-1 autocannon",
                hardpoints: "Internal weapon bays + 6 external hardpoints",
                airToAir: ["R-77M", "R-74M2", "K-77M"],
                airToGround: ["Kh-38M", "Kh-59MK", "KAB series guided bombs"]
            },
            capabilities: {
                stealth: 75,
                range: 70,
                avionics: 75,
                weapons: 80,
                maneuverability: 95,
                speed: 90
            },
            description: "The Sukhoi Su-57 is a Russian-made fifth-generation multirole fighter aircraft. It is designed to have supercruise, supermaneuverability, stealth, and advanced avionics to overcome previous generation fighter aircraft and ground and naval defenses.",
            roles: [
                {
                    name: "Air Superiority",
                    icon: "shield",
                    description: "Exceptional maneuverability and advanced radar for air combat."
                },
                {
                    name: "Strike Operations",
                    icon: "target",
                    description: "Precision strike capabilities against ground targets."
                },
                {
                    name: "Anti-Access/Area Denial",
                    icon: "lock",
                    description: "Long-range weapons to engage targets in defended airspace."
                }
            ],
            history: [
                {
                    year: 2010,
                    event: "First Flight",
                    description: "T-50 prototype conducted its maiden flight."
                },
                {
                    year: 2017,
                    event: "Su-57 Designation",
                    description: "Aircraft officially designated as Su-57."
                },
                {
                    year: 2018,
                    event: "Syrian Deployment",
                    description: "Limited deployment to Syria for operational testing."
                },
                {
                    year: 2020,
                    event: "Service Entry",
                    description: "First production aircraft delivered to Russian Aerospace Forces."
                }
            ]
        },
        {
            id: "rafale",
            name: "Dassault Rafale",
            country: "France",
            countryCode: "fr",
            type: "4.5 Gen Multirole Fighter",
            manufacturer: "Dassault Aviation",
            inService: "2001-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Rafale_-_RIAT_2009_%283751416421%29.jpg/1200px-Rafale_-_RIAT_2009_%283751416421%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/3/3d/French_Navy_Rafale_M_landing_on_USS_Dwight_D._Eisenhower_%28CVN-69%29_in_2014.JPG",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Dassault_Rafale_cockpit_Aero_India_2011_%288481627789%29.jpg/1200px-Dassault_Rafale_cockpit_Aero_India_2011_%288481627789%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/f/f3/Rafale_arm%C3%A9_d%27un_missile_ASMP-A_-_meeting_de_Chateaudun.jpg"
            ],
            specifications: {
                crew: "1-2",
                length: "15.27 m",
                wingspan: "10.90 m",
                height: "5.34 m",
                emptyWeight: "10,300 kg (Rafale C), 10,600 kg (Rafale M)",
                maxTakeoffWeight: "24,500 kg",
                powerplant: "2× Snecma M88-2 turbofans",
                thrust: "75 kN per engine",
                maxSpeed: "Mach 1.8 (2,130 km/h)",
                combatRadius: "1,850 km",
                range: "3,700 km with drop tanks",
                serviceCeiling: "15,235 m",
                rateOfClimb: "305 m/s",
                gLimits: "+9.0 g"
            },
            armament: {
                gun: "1× 30 mm GIAT 30 cannon",
                hardpoints: "14 hardpoints (Rafale B/C), 13 (Rafale M)",
                airToAir: ["MICA IR/EM", "Meteor BVR", "Magic II"],
                airToGround: ["AASM", "Storm Shadow/SCALP", "Exocet anti-ship missile", "ASMP-A nuclear missile"]
            },
            capabilities: {
                stealth: 65,
                range: 80,
                avionics: 85,
                weapons: 90,
                maneuverability: 85,
                speed: 85
            },
            description: "The Dassault Rafale is a French twin-engine, canard delta wing, multirole fighter aircraft designed and built by Dassault Aviation. Equipped with a wide range of weapons, the Rafale is intended to perform air supremacy, interdiction, aerial reconnaissance, ground support, in-depth strike, anti-ship strike, and nuclear deterrence missions.",
            roles: [
                {
                    name: "Air Superiority",
                    icon: "shield",
                    description: "Advanced radar and Meteor missiles for air combat dominance."
                },
                {
                    name: "Ground Attack",
                    icon: "target",
                    description: "Precision strike capabilities with AASM and SCALP missiles."
                },
                {
                    name: "Nuclear Deterrence",
                    icon: "zap",
                    description: "Strategic nuclear delivery capability with ASMP-A missiles."
                }
            ],
            history: [
                {
                    year: 1986,
                    event: "Program Launch",
                    description: "France initiated the Rafale program."
                },
                {
                    year: 1991,
                    event: "First Flight",
                    description: "Prototype Rafale C01 made its first flight."
                },
                {
                    year: 2001,
                    event: "Service Entry",
                    description: "Entered service with the French Navy."
                },
                {
                    year: 2006,
                    event: "Air Force Delivery",
                    description: "First delivery to the French Air Force."
                }
            ]
        }
    ],
    tanks: [
        {
            id: "m1a2",
            name: "M1A2 Abrams",
            country: "United States",
            countryCode: "us",
            type: "Main Battle Tank",
            manufacturer: "General Dynamics Land Systems",
            inService: "1986-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/OCPA-2005-03-09-165522.jpg/1200px-OCPA-2005-03-09-165522.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Abrams_tank_at_Bergen-Hohne_Training_Area.jpg/1200px-Abrams_tank_at_Bergen-Hohne_Training_Area.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/M1A2_Abrams_tank_arrives_at_Chukanaburi_station_during_Cobra_Gold_2017.jpg/1200px-M1A2_Abrams_tank_arrives_at_Chukanaburi_station_during_Cobra_Gold_2017.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/9/9e/M1A2_Abrams_interior.jpg"
            ],
            specifications: {
                crew: "4 (commander, gunner, loader, driver)",
                weight: "64.6 tonnes",
                length: "9.77 m (gun forward), 7.93 m (hull)",
                width: "3.66 m",
                height: "2.44 m",
                mainArmament: "1× 120 mm M256 smoothbore gun (42 rounds)",
                secondaryArmament: "1× .50 caliber M2HB heavy machine gun, 2× 7.62 mm M240 machine guns",
                powerplant: "Honeywell AGT1500C multi-fuel turbine engine, 1,500 hp",
                operationalRange: "426 km",
                speed: "67 km/h (road), 40 km/h (off-road)"
            },
            armor: {
                type: "Composite armor with depleted uranium mesh",
                protection: "Classified. Effective against kinetic energy and chemical energy warheads",
                systems: ["Trophy active protection system", "TUSK urban survival kit"]
            },
            capabilities: {
                firepower: 90,
                protection: 95,
                mobility: 75,
                electronics: 90,
                reliability: 85
            },
            description: "The M1 Abrams is a third-generation American main battle tank designed by Chrysler Defense and produced by General Dynamics Land Systems. It features sophisticated armor, weaponry, and targeting systems, making it one of the most capable and survivable tanks in service.",
            roles: [
                {
                    name: "Armored Assault",
                    icon: "target",
                    description: "Superior firepower and protection for breakthrough operations."
                },
                {
                    name: "Infantry Support",
                    icon: "users",
                    description: "Protection and fire support for infantry units."
                },
                {
                    name: "Mobile Defense",
                    icon: "shield",
                    description: "Rapid response to threats with excellent survivability."
                }
            ],
            history: [
                {
                    year: 1972,
                    event: "Development Begins",
                    description: "MBT-70 replacement program initiated."
                },
                {
                    year: 1980,
                    event: "Production Start",
                    description: "First production M1 Abrams tanks delivered."
                },
                {
                    year: 1991,
                    event: "Gulf War",
                    description: "Combat debut in Operation Desert Storm."
                },
                {
                    year: 2003,
                    event: "Iraq War",
                    description: "Extensive use in urban environments."
                }
            ]
        },
        {
            id: "type99a",
            name: "Type 99A",
            country: "China",
            countryCode: "cn",
            type: "Main Battle Tank",
            manufacturer: "Norinco",
            inService: "2011-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/7/76/ZTZ-99A_tank_front_right_20170902.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/6/6b/Chinese_ZTZ-99A_MBT_20170716.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0b/Type_99KM_in_2015.jpg/1200px-Type_99KM_in_2015.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/2/24/Chinese_ZTZ-99A_main_battle_tank_20170902.jpg"
            ],
            specifications: {
                crew: "3 (commander, gunner, driver)",
                weight: "55-58 tonnes",
                length: "7.6 m (hull), 11 m (gun forward)",
                width: "3.5 m",
                height: "2.37 m",
                mainArmament: "1× 125 mm ZPT-98 smoothbore gun (42 rounds)",
                secondaryArmament: "1× 12.7 mm machine gun, 1× 7.62 mm coaxial machine gun",
                powerplant: "150HB-2 diesel engine, 1,500 hp",
                operationalRange: "500 km, 700 km with external fuel",
                speed: "80 km/h (road), 60 km/h (off-road)"
            },
            armor: {
                type: "Composite and reactive armor",
                protection: "New generation composite armor with reactive armor modules",
                systems: ["Active protection system", "Laser warning receivers", "Smoke grenade launchers"]
            },
            capabilities: {
                firepower: 85,
                protection: 85,
                mobility: 80,
                electronics: 80,
                reliability: 75
            },
            description: "The Type 99A (ZTZ-99A) is China's latest main battle tank, featuring significant improvements over the original Type 99. It incorporates advanced fire control systems, improved armor protection, and enhanced mobility, representing the cutting edge of Chinese tank technology.",
            roles: [
                {
                    name: "Breakthrough Operations",
                    icon: "target",
                    description: "High firepower and protection for offensive operations."
                },
                {
                    name: "Information Warfare",
                    icon: "radio",
                    description: "Advanced battle management system integration."
                },
                {
                    name: "Area Control",
                    icon: "map",
                    description: "Combined firepower and mobility for area domination."
                }
            ],
            history: [
                {
                    year: 1999,
                    event: "Type 99 Prototype",
                    description: "Initial Type 99 prototype unveiled."
                },
                {
                    year: 2001,
                    event: "Type 99 Production",
                    description: "Original Type 99 enters service."
                },
                {
                    year: 2007,
                    event: "Type 99A Development",
                    description: "Enhanced variant development begins."
                },
                {
                    year: 2011,
                    event: "Service Entry",
                    description: "Type 99A enters service with PLA."
                }
            ]
        },
        {
            id: "t90m",
            name: "T-90M Proryv",
            country: "Russia",
            countryCode: "ru",
            type: "Main Battle Tank",
            manufacturer: "Uralvagonzavod",
            inService: "2018-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/8/82/April_9th_rehearsal_in_Alabino_of_2014_Victory_Day_Parade_%28558-21%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/5/5d/Army2021-01.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/a/a0/T-90AM_%287%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/9/9b/T-90_main_battle_tank.jpg"
            ],
            specifications: {
                crew: "3 (commander, gunner, driver)",
                weight: "48 tonnes",
                length: "9.53 m (gun forward), 6.86 m (hull)",
                width: "3.78 m",
                height: "2.22 m",
                mainArmament: "1× 125 mm 2A46M-5 smoothbore gun (43 rounds)",
                secondaryArmament: "1× 12.7 mm Kord machine gun, 1× 7.62 mm PKT machine gun",
                powerplant: "V-92S2F diesel engine, 1,130 hp",
                operationalRange: "550 km",
                speed: "80 km/h (road), 45 km/h (off-road)"
            },
            armor: {
                type: "Kontakt-5 explosive reactive armor, Relikt ERA",
                protection: "Multi-layer composite armor with ERA",
                systems: ["Arena active protection system", "Shtora-1 countermeasures suite"]
            },
            capabilities: {
                firepower: 85,
                protection: 80,
                mobility: 75,
                electronics: 70,
                reliability: 70
            },
            description: "The T-90M Proryv (Breakthrough) is the latest upgrade of Russia's T-90 main battle tank. It features a new turret with improved armor, a more powerful engine, and enhanced fire control systems, significantly improving its battlefield effectiveness compared to older T-90 variants.",
            roles: [
                {
                    name: "Armored Warfare",
                    icon: "target",
                    description: "Balanced capabilities for general tank combat."
                },
                {
                    name: "Infantry Support",
                    icon: "users",
                    description: "Combined arms operations with infantry."
                },
                {
                    name: "Chemical/Biological Defense",
                    icon: "shield",
                    description: "Sealed compartment for NBC protection."
                }
            ],
            history: [
                {
                    year: 1992,
                    event: "T-90 Development",
                    description: "T-90 tank entered production."
                },
                {
                    year: 2004,
                    event: "T-90A Upgrade",
                    description: "T-90A with improved welded turret introduced."
                },
                {
                    year: 2016,
                    event: "T-90M Program",
                    description: "Proryv-3 upgrade program initiated."
                },
                {
                    year: 2018,
                    event: "Service Entry",
                    description: "T-90M enters service with Russian Army."
                }
            ]
        },
        {
            id: "k2",
            name: "K2 Black Panther",
            country: "South Korea",
            countryCode: "kr",
            type: "Main Battle Tank",
            manufacturer: "Hyundai Rotem",
            inService: "2014-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/8/8d/K2_black_panther3.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/5/52/ROK_Army_K2_Black_Panther_1.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/5/51/K2_Black_Panther_Tank_-_South_Korean_Main_Battle_Tank.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/b/b6/K2_tank_with_enhanced_visualization_system.jpg"
            ],
            specifications: {
                crew: "3 (commander, gunner, driver)",
                weight: "55 tonnes",
                length: "10.8 m (gun forward), 7.5 m (hull)",
                width: "3.6 m",
                height: "2.4 m",
                mainArmament: "1× CN-08 120 mm L/55 smoothbore gun (40 rounds)",
                secondaryArmament: "1× 12.7 mm K6 heavy MG, 1× 7.62 mm coaxial MG",
                powerplant: "Doosan DV27K 4-stroke diesel engine, 1,500 hp",
                operationalRange: "450 km",
                speed: "70 km/h (road), 50 km/h (off-road)"
            },
            armor: {
                type: "Special composite armor",
                protection: "Advanced modular composite armor",
                systems: ["Active protection system", "Soft-kill and hard-kill countermeasures"]
            },
            capabilities: {
                firepower: 90,
                protection: 85,
                mobility: 95,
                electronics: 95,
                reliability: 85
            },
            description: "The K2 Black Panther is a South Korean main battle tank designed by the Agency for Defense Development and manufactured by Hyundai Rotem. It is one of the most advanced MBTs currently in service, featuring sophisticated electronics, excellent mobility, and formidable firepower.",
            roles: [
                {
                    name: "High-Tech Warfare",
                    icon: "cpu",
                    description: "Advanced systems integration for modern battlefield."
                },
                {
                    name: "Rapid Response",
                    icon: "zap",
                    description: "Superior mobility for quick deployment."
                },
                {
                    name: "Precision Engagement",
                    icon: "crosshair",
                    description: "Advanced fire control for high first-hit probability."
                }
            ],
            history: [
                {
                    year: 1995,
                    event: "Development Start",
                    description: "Korea Tank Project initiated."
                },
                {
                    year: 2008,
                    event: "Prototype Testing",
                    description: "First prototypes undergo field testing."
                },
                {
                    year: 2014,
                    event: "Initial Production",
                    description: "K2 enters service with ROK Army."
                },
                {
                    year: 2022,
                    event: "Export Success",
                    description: "Poland orders 180 K2 tanks."
                }
            ]
        }
    ],
    carriers: [
        {
            id: "nimitz",
            name: "Nimitz-class",
            country: "United States",
            countryCode: "us",
            type: "Nuclear-powered Aircraft Carrier",
            manufacturer: "Newport News Shipbuilding",
            inService: "1975-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/USS_Nimitz_in_Victoria_Canada_036.jpg/1200px-USS_Nimitz_in_Victoria_Canada_036.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/2/2d/USS_Nimitz_%28CVN-68%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/9/9a/USS_Dwight_D._Eisenhower_%28CVN-69%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/3/39/F-35C_of_VFA-147_landing_on_USS_Carl_Vinson_%28CVN-70%29_in_November_2021.jpg"
            ],
            specifications: {
                displacement: "100,000+ tons full load",
                length: "332.8 m",
                beam: "76.8 m (flight deck)",
                draft: "11.3 m",
                propulsion: "2× Westinghouse A4W nuclear reactors, 4× steam turbines, 4× shafts",
                speed: "30+ knots (56+ km/h)",
                range: "Unlimited distance; 20-25 years",
                complement: "~5,500 (ship, air wing and staff)",
                aircraft: "~90 fixed-wing aircraft and helicopters"
            },
            armament: {
                defensive: "2–3× RIM-7 Sea Sparrow or NATO Sea Sparrow, 2–3× RIM-116 Rolling Airframe Missile, 3–4× Phalanx CIWS",
                airWing: "F/A-18E/F Super Hornet, EA-18G Growler, F-35C Lightning II, E-2D Advanced Hawkeye, MH-60R/S Seahawk"
            },
            capabilities: {
                projection: 100,
                airOperations: 95,
                endurance: 100,
                commandControl: 90,
                defenseSystems: 85
            },
            description: "The Nimitz class is a class of ten nuclear-powered aircraft carriers in service with the United States Navy. These supercarriers are the largest warships ever built and form the backbone of American naval power projection worldwide.",
            roles: [
                {
                    name: "Power Projection",
                    icon: "globe",
                    description: "Global reach and strike capabilities."
                },
                {
                    name: "Sea Control",
                    icon: "anchor",
                    description: "Dominating maritime regions through air power."
                },
                {
                    name: "Crisis Response",
                    icon: "alert-triangle",
                    description: "Rapid deployment to global trouble spots."
                }
            ],
            history: [
                {
                    year: 1968,
                    event: "First Keel Laid",
                    description: "Construction of USS Nimitz begins."
                },
                {
                    year: 1975,
                    event: "USS Nimitz Commission",
                    description: "Lead ship of class enters service."
                },
                {
                    year: 1981,
                    event: "Gulf of Sidra",
                    description: "First combat operations against Libya."
                },
                {
                    year: 2003,
                    event: "Iraq War",
                    description: "Multiple carriers participate in Operation Iraqi Freedom."
                }
            ]
        },
        {
            id: "liaoning",
            name: "Liaoning (Type 001)",
            country: "China",
            countryCode: "cn",
            type: "Aircraft Carrier",
            manufacturer: "Dalian Shipyard",
            inService: "2012-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/4/4e/Aircraft_Carrier_Liaoning_CV-16.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/0/08/Varyag2012.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/1/13/The_carrier-borne_fighter_jets_have_finished_test_flights_on_the_Liaoning.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/3/31/Liaoning_at_a_naval_review_in_2019.jpg"
            ],
            specifications: {
                displacement: "60,900 tons full load",
                length: "304.5 m",
                beam: "70.5 m (flight deck), 38 m (waterline)",
                draft: "10.5 m",
                propulsion: "Steam turbines, 4× shafts, 200,000 hp",
                speed: "30 knots (56 km/h)",
                range: "3,850 nautical miles at 29 knots",
                complement: "~1,960 crew, ~626 air group",
                aircraft: "~36 aircraft (J-15 fighters, helicopters)"
            },
            armament: {
                defensive: "3× HQ-10 SAM launchers, 3× Type 1130 CIWS",
                airWing: "Shenyang J-15 fighters, Z-18 helicopters, Z-9 helicopters"
            },
            capabilities: {
                projection: 70,
                airOperations: 65,
                endurance: 65,
                commandControl: 60,
                defenseSystems: 60
            },
            description: "The Liaoning is China's first aircraft carrier, a refitted Soviet Kuznetsov-class carrier. Originally laid down as the Riga and later renamed Varyag, the unfinished hull was purchased by China, completed, and commissioned into the People's Liberation Army Navy. It serves both as a training platform and operational carrier.",
            roles: [
                {
                    name: "Training Platform",
                    icon: "book",
                    description: "Developing carrier operations experience."
                },
                {
                    name: "Regional Power Projection",
                    icon: "map",
                    description: "Force projection in the Western Pacific."
                },
                {
                    name: "Naval Diplomacy",
                    icon: "flag",
                    description: "Symbolic presence for diplomatic influence."
                }
            ],
            history: [
                {
                    year: 1985,
                    event: "Construction Begins",
                    description: "Laid down as Riga at Nikolayev Shipyard, Soviet Union."
                },
                {
                    year: 1998,
                    event: "Acquisition",
                    description: "Purchased by China from Ukraine."
                },
                {
                    year: 2012,
                    event: "Commissioning",
                    description: "Enters service with PLAN as Liaoning."
                },
                {
                    year: 2016,
                    event: "Operational",
                    description: "Declared combat ready."
                }
            ]
        },
        {
            id: "queenelizabeth",
            name: "Queen Elizabeth-class",
            country: "United Kingdom",
            countryCode: "gb",
            type: "Aircraft Carrier",
            manufacturer: "Aircraft Carrier Alliance",
            inService: "2017-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/e/ed/HMS_Queen_Elizabeth_and_HMS_Prince_of_Wales_meet_at_sea_for_the_first_time.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/HMS_Queen_Elizabeth_in_Gibraltar_-_2018_%2828386226189%29.jpg/1200px-HMS_Queen_Elizabeth_in_Gibraltar_-_2018_%2828386226189%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/e/e9/F-35Bs_on_HMS_Queen_Elizabeth_%28R08%29_in_the_Atlantic_Ocean_on_28_September_2020_%28200928-N-UX677-1148%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/5/5c/HMS_Prince_of_Wales_at_Liverpool_Cruise_Terminal_-_49622327873.jpg"
            ],
            specifications: {
                displacement: "65,000 tonnes (standard), 70,600 tonnes (full load)",
                length: "280 m",
                beam: "73 m (flight deck), 39 m (waterline)",
                draft: "11 m",
                propulsion: "Integrated Electric Propulsion, 2× Rolls-Royce MT30 gas turbines, 4× diesel generators",
                speed: "25+ knots (46+ km/h)",
                range: "10,000 nautical miles",
                complement: "679 crew (basic), expandable to 1,600",
                aircraft: "~40 aircraft (F-35B Lightning II, helicopters)"
            },
            armament: {
                defensive: "Phalanx CIWS, 30mm guns, miniguns",
                airWing: "F-35B Lightning II, Merlin HM2/HC4, Wildcat HMA2"
            },
            capabilities: {
                projection: 75,
                airOperations: 70,
                endurance: 70,
                commandControl: 85,
                defenseSystems: 65
            },
            description: "The Queen Elizabeth class is a class of two aircraft carriers of the United Kingdom's Royal Navy. The lead ship, HMS Queen Elizabeth, was commissioned in 2017, with the second, HMS Prince of Wales, following in 2019. They are the largest warships ever built for the Royal Navy and represent a significant enhancement to Britain's naval capabilities.",
            roles: [
                {
                    name: "Carrier Strike",
                    icon: "target",
                    description: "Power projection with F-35B fighters."
                },
                {
                    name: "Amphibious Operations",
                    icon: "anchor",
                    description: "Support for amphibious landing forces."
                },
                {
                    name: "Humanitarian Assistance",
                    icon: "heart",
                    description: "Disaster relief and humanitarian operations."
                }
            ],
            history: [
                {
                    year: 2009,
                    event: "Construction Start",
                    description: "First steel cut for HMS Queen Elizabeth."
                },
                {
                    year: 2017,
                    event: "First Commissioning",
                    description: "HMS Queen Elizabeth enters service."
                },
                {
                    year: 2019,
                    event: "Second Ship",
                    description: "HMS Prince of Wales commissioned."
                },
                {
                    year: 2021,
                    event: "First Deployment",
                    description: "HMS Queen Elizabeth leads Carrier Strike Group 21 global deployment."
                }
            ]
        },
        {
            id: "charles",
            name: "Charles de Gaulle (R91)",
            country: "France",
            countryCode: "fr",
            type: "Nuclear-powered Aircraft Carrier",
            manufacturer: "DCNS",
            inService: "2001-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/French_aircraft_carrier_Charles_de_Gaulle_%28R91%29_underway_on_24_April_2019_%28190424-M-BP588-1005%29.jpg/1200px-French_aircraft_carrier_Charles_de_Gaulle_%28R91%29_underway_on_24_April_2019_%28190424-M-BP588-1005%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/1/12/French_Carrier_Charles_de_Gaulle.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/2/2f/FS_Charles_de_Gaulle_%28R_91%29_underway_in_the_Atlantic_Ocean_on_12_February_2020_%28200212-N-NO901-1002%29.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/c/c2/Rafale_M_-_R91_Charles_de_Gaulle.jpg"
            ],
            specifications: {
                displacement: "42,500 tonnes (full load)",
                length: "261.5 m",
                beam: "64.36 m (flight deck), 31.5 m (waterline)",
                draft: "9.43 m",
                propulsion: "2× K15 pressurized water nuclear reactors, 2× steam turbines",
                speed: "27 knots (50 km/h)",
                range: "Unlimited; 20-25 years",
                complement: "1,350 ship crew, 600 air wing",
                aircraft: "~40 aircraft (Rafale M, E-2C Hawkeye, helicopters)"
            },
            armament: {
                defensive: "SAAM missile system with Aster 15 missiles, 8× Sylver A43 VLS, 8× Simbad systems, 3× 20mm Phalanx CIWS",
                airWing: "Rafale M, E-2C Hawkeye, SA365 Dauphin, EC725 Caracal, NH90"
            },
            capabilities: {
                projection: 80,
                airOperations: 80,
                endurance: 90,
                commandControl: 85,
                defenseSystems: 75
            },
            description: "The Charles de Gaulle is France's first nuclear-powered surface vessel and its only aircraft carrier. It is the flagship of the French Navy and provides France with a powerful tool for power projection and diplomatic influence worldwide.",
            roles: [
                {
                    name: "Power Projection",
                    icon: "globe",
                    description: "French strategic interests worldwide."
                },
                {
                    name: "Air Superiority",
                    icon: "plane",
                    description: "Control of airspace in operational areas."
                },
                {
                    name: "Nuclear Deterrence Support",
                    icon: "shield",
                    description: "Supporting French nuclear deterrence strategy."
                }
            ],
            history: [
                {
                    year: 1986,
                    event: "Authorization",
                    description: "French government authorizes construction."
                },
                {
                    year: 1994,
                    event: "Launch",
                    description: "Hull launched at DCNS shipyard."
                },
                {
                    year: 2001,
                    event: "Commissioning",
                    description: "Enters service with French Navy."
                },
                {
                    year: 2019,
                    event: "Major Refit",
                    description: "Completes mid-life refurbishment."
                }
            ]
        }
    ],
    submarines: [
        {
            id: "virginia",
            name: "Virginia-class",
            country: "United States",
            countryCode: "us",
            type: "Nuclear-powered Attack Submarine",
            manufacturer: "General Dynamics Electric Boat & Huntington Ingalls Industries",
            inService: "2004-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/1/1e/USS_Virginia_SSN-774.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/a/a6/US_Navy_071205-N-8467N-001_The_nuclear-powered_attack_submarine_Pre-Commissioning_Unit_%28PCU%29_North_Carolina_%28SSN_777%29_transits_the_Thames_River.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/2/28/USS_North_Dakota_%28SSN-784%29_in_September_2013.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/0/0e/US_Navy_101101-N-0000X-001_The_Virginia-class_attack_submarine_USS_Missouri_%28SSN_780%29_gets_underway.jpg"
            ],
            specifications: {
                displacement: "7,900 tonnes (submerged)",
                length: "115 m",
                beam: "10.4 m",
                draft: "9.8 m",
                propulsion: "S9G nuclear reactor, pump-jet propulsor",
                speed: "25+ knots (submerged)",
                range: "Unlimited; 33 years",
                complement: "135 (15 officers, 120 enlisted)",
                testDepth: "490+ m (estimated)"
            },
            armament: {
                torpedoes: "4× 533mm torpedo tubes, Mk 48 ADCAP torpedoes",
                missiles: "12× Tomahawk cruise missiles in VLS, UGM-84 Harpoon anti-ship missiles",
                mines: "Capacity for naval mines"
            },
            capabilities: {
                subDetection: 95,
                stealth: 90,
                endurance: 100,
                strikeCapability: 85,
                intelligence: 95
            },
            description: "The Virginia class, also known as the SSN-774 class, is a class of nuclear-powered fast attack submarines in service with the United States Navy. Designed for a broad spectrum of open-ocean and littoral missions, they incorporate the latest in stealth, intelligence gathering, and weapons systems technology.",
            roles: [
                {
                    name: "Anti-Submarine Warfare",
                    icon: "target",
                    description: "Tracking and neutralizing enemy submarines."
                },
                {
                    name: "Land Attack",
                    icon: "map-pin",
                    description: "Strike missions against land targets with Tomahawk missiles."
                },
                {
                    name: "Intelligence Gathering",
                    icon: "radio",
                    description: "Covert surveillance and intelligence collection."
                }
            ],
            history: [
                {
                    year: 1998,
                    event: "Construction Start",
                    description: "Work begins on USS Virginia (SSN-774)."
                },
                {
                    year: 2004,
                    event: "Commissioning",
                    description: "USS Virginia enters service."
                },
                {
                    year: 2010,
                    event: "Block III",
                    description: "Introduction of redesigned bow section."
                },
                {
                    year: 2019,
                    event: "Block V",
                    description: "Contract for Block V submarines with VPM."
                }
            ]
        },
        {
            id: "type095",
            name: "Type 095",
            country: "China",
            countryCode: "cn",
            type: "Nuclear-powered Attack Submarine",
            manufacturer: "Bohai Shipyard",
            inService: "2017-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/9/9b/Type_093G_submarine_in_East_China_Sea_%28edited%29.jpg", // Note: This is Type 093G as 095 images are limited
                "https://upload.wikimedia.org/wikipedia/commons/e/e3/People%27s_Liberation_Army_Navy_-_panoramio.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/4/4e/Chinese_Type_093A_nuclear_powered_attack_submarine.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/f/f2/Chinese_nuclear_submarine.png"
            ],
            specifications: {
                displacement: "~7,500 tonnes (estimated, submerged)",
                length: "~110 m (estimated)",
                beam: "~10 m (estimated)",
                draft: "Unknown",
                propulsion: "Nuclear reactor, pump-jet propulsor (suspected)",
                speed: "30+ knots (submerged, estimated)",
                range: "Unlimited with nuclear power",
                complement: "~100 (estimated)",
                testDepth: "~500 m (estimated)"
            },
            armament: {
                torpedoes: "Six 533mm torpedo tubes",
                missiles: "YJ-18 anti-ship cruise missiles, land-attack cruise missiles",
                mines: "Capacity for naval mines"
            },
            capabilities: {
                subDetection: 80,
                stealth: 80,
                endurance: 85,
                strikeCapability: 75,
                intelligence: 75
            },
            description: "The Type 095 submarine (NATO reporting name: Tang class) is a class of nuclear-powered attack submarine being developed for the Chinese People's Liberation Army Navy. It is expected to be significantly quieter and more advanced than China's previous submarine classes, featuring improved sensors and weapons systems.",
            roles: [
                {
                    name: "Regional Dominance",
                    icon: "compass",
                    description: "Control of near-seas regions."
                },
                {
                    name: "A2/AD Operations",
                    icon: "shield",
                    description: "Anti-access/area denial capability."
                },
                {
                    name: "Fleet Protection",
                    icon: "anchor",
                    description: "Escort for carrier battle groups."
                }
            ],
            history: [
                {
                    year: 2010,
                    event: "Design Phase",
                    description: "Development of Type 095 begins."
                },
                {
                    year: 2015,
                    event: "Construction Start",
                    description: "First Type 095 hull begins construction."
                },
                {
                    year: 2017,
                    event: "Launch",
                    description: "First Type 095 submarine launched."
                },
                {
                    year: 2019,
                    event: "Additional Units",
                    description: "Construction of additional hulls underway."
                }
            ]
        },
        {
            id: "astute",
            name: "Astute-class",
            country: "United Kingdom",
            countryCode: "gb",
            type: "Nuclear-powered Attack Submarine",
            manufacturer: "BAE Systems Submarine Solutions",
            inService: "2010-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/9/91/HMS_Astute_Arrives_at_Faslane_for_the_First_Time_MOD_45150120.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/c/c7/HMS_Ambush_Underway_During_Sea_Trials_MOD_45153870.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/6/6e/HMS_Audacious_Leaves_Barrow.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/9/93/HMS_Anson_Submarine_Launched_20450465.jpg"
            ],
            specifications: {
                displacement: "7,400 tonnes (surfaced), 8,500-9,000 tonnes (submerged)",
                length: "97 m",
                beam: "11.3 m",
                draft: "10 m",
                propulsion: "Rolls-Royce PWR 2 reactor, MTU diesel generators, pump-jet propulsor",
                speed: "30+ knots (submerged)",
                range: "Unlimited; 25 years",
                complement: "98 (minimum), 109 (maximum)",
                testDepth: "~300 m (estimated)"
            },
            armament: {
                torpedoes: "6× 533mm torpedo tubes, Spearfish heavyweight torpedoes",
                missiles: "Tomahawk Block IV cruise missiles",
                mines: "Capacity for naval mines"
            },
            capabilities: {
                subDetection: 85,
                stealth: 90,
                endurance: 90,
                strikeCapability: 80,
                intelligence: 90
            },
            description: "The Astute class is the latest class of nuclear-powered attack submarines in service with the Royal Navy. The boats are being constructed by BAE Systems Submarine Solutions at Barrow-in-Furness. They feature advanced stealth technology and are equipped with Tomahawk cruise missiles.",
            roles: [
                {
                    name: "Anti-Submarine Warfare",
                    icon: "target",
                    description: "Tracking and neutralizing enemy submarines."
                },
                {
                    name: "Special Forces Support",
                    icon: "users",
                    description: "Deployment and recovery of special forces."
                },
                {
                    name: "Intelligence Collection",
                    icon: "eye",
                    description: "Covert surveillance and reconnaissance."
                }
            ],
            history: [
                {
                    year: 2001,
                    event: "Construction Start",
                    description: "Work begins on HMS Astute."
                },
                {
                    year: 2007,
                    event: "First Launch",
                    description: "HMS Astute launched at Barrow."
                },
                {
                    year: 2010,
                    event: "Commissioning",
                    description: "HMS Astute enters service with Royal Navy."
                },
                {
                    year: 2021,
                    event: "Latest Boat",
                    description: "HMS Anson launched."
                }
            ]
        },
        {
            id: "borei",
            name: "Borei-class",
            country: "Russia",
            countryCode: "ru",
            type: "Nuclear-powered Ballistic Missile Submarine",
            manufacturer: "Sevmash",
            inService: "2013-Present",
            images: [
                "https://upload.wikimedia.org/wikipedia/commons/a/aa/K-535_Yuri_Dolgorukiy.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/6/6d/K-535_Yuriy_Dolgorukiy.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/e/e4/SSBN_Knyaz_Vladimir_during_sea_trials.jpg",
                "https://upload.wikimedia.org/wikipedia/commons/2/21/K-549_Knyaz_Vladimir_in_Severomorsk.jpg"
            ],
            specifications: {
                displacement: "14,700 tonnes (surfaced), 24,000 tonnes (submerged)",
                length: "170 m",
                beam: "13.5 m",
                draft: "10 m",
                propulsion: "OK-650 nuclear reactor, pump-jet propulsor",
                speed: "25 knots (submerged)",
                range: "Unlimited; 20-30 years",
                complement: "107 (55 officers, 52 enlisted)",
                testDepth: "~450 m (estimated)"
            },
            armament: {
                torpedoes: "6× 533mm torpedo tubes",
                missiles: "16× Bulava SLBMs (Borei) or 20× Bulava SLBMs (Borei-A)",
                defenseSystems: "Countermeasures and decoys"
            },
            capabilities: {
                subDetection: 75,
                stealth: 85,
                endurance: 95,
                deterrentValue: 95,
                intelligence: 70
            },
            description: "The Borei class, also known as the Dolgorukiy class, is a series of nuclear-powered ballistic missile submarines built by Sevmash for the Russian Navy. Intended to replace the aging Delta III, Delta IV and Typhoon class submarines, the Borei class represents a significant upgrade in Russian strategic naval capabilities.",
            roles: [
                {
                    name: "Strategic Deterrence",
                    icon: "shield",
                    description: "Nuclear deterrent patrol missions."
                },
                {
                    name: "Second-Strike Capability",
                    icon: "target",
                    description: "Survivable nuclear retaliatory capability."
                },
                {
                    name: "Arctic Operations",
                    icon: "thermometer",
                    description: "Operations under Arctic ice."
                }
            ],
            history: [
                {
                    year: 1996,
                    event: "Construction Start",
                    description: "Work begins on Yury Dolgorukiy."
                },
                {
                    year: 2008,
                    event: "First Launch",
                    description: "Yury Dolgorukiy launched."
                },
                {
                    year: 2013,
                    event: "Commissioning",
                    description: "Yury Dolgorukiy enters service."
                },
                {
                    year: 2020,
                    event: "Latest Variant",
                    description: "First Borei-A class submarine commissioned."
                }
            ]
        }
    ]
};

// For comparison purposes
const equipmentComparisons = {
    "5th-gen-fighters": {
        title: "5th Generation Fighter Comparison",
        aircraft: ["f35a", "j20", "su57"],
        metrics: [
            {label: "Stealth", key: "stealth"},
            {label: "Range", key: "range"},
            {label: "Avionics", key: "avionics"},
            {label: "Weapons", key: "weapons"},
            {label: "Maneuverability", key: "maneuverability"},
            {label: "Speed", key: "speed"}
        ],
        analysis: "Fifth-generation fighters represent the cutting edge of aerial warfare technology. The F-35 excels in stealth and sensor fusion, while the J-20 offers superior range and speed. The Su-57 prioritizes supermaneuverability and raw performance, with somewhat less emphasis on all-aspect stealth. Each design reflects different national priorities and operational requirements."
    },
    
    "modern-mbts": {
        title: "Modern Main Battle Tank Comparison",
        tanks: ["m1a2", "type99a", "t90m", "k2"],
        metrics: [
            {label: "Firepower", key: "firepower"},
            {label: "Protection", key: "protection"},
            {label: "Mobility", key: "mobility"},
            {label: "Electronics", key: "electronics"},
            {label: "Reliability", key: "reliability"}
        ],
        analysis: "Modern main battle tanks balance firepower, protection, and mobility with increasingly sophisticated electronics. The M1A2 Abrams emphasizes armor protection and firepower, while the K2 Black Panther excels in electronics and mobility. The Type 99A represents China's most advanced armor with good all-around capabilities, while the T-90M continues Russia's tradition of compact, heavily armed MBTs with reactive armor."
    },
    
    "carriers": {
        title: "Aircraft Carrier Comparison",
        ships: ["nimitz", "liaoning", "queenelizabeth", "charles"],
        metrics: [
            {label: "Power Projection", key: "projection"},
            {label: "Air Operations", key: "airOperations"},
            {label: "Endurance", key: "endurance"},
            {label: "Command & Control", key: "commandControl"},
            {label: "Defense Systems", key: "defenseSystems"}
        ],
        analysis: "Aircraft carriers represent the pinnacle of naval power projection. The Nimitz-class sets the global standard with its nuclear propulsion, large air wing, and unlimited range. The Queen Elizabeth and Charles de Gaulle offer significant capabilities in smaller packages, with the French carrier also featuring nuclear propulsion. China's Liaoning, while less capable than Western carriers, represents an important step in China's development of carrier operations."
    },
    
    "nuclear-subs": {
        title: "Nuclear Submarine Comparison",
        submarines: ["virginia", "type095", "astute", "borei"],
        metrics: [
            {label: "Submarine Detection", key: "subDetection"},
            {label: "Stealth", key: "stealth"},
            {label: "Endurance", key: "endurance"},
            {label: "Strike Capability", key: "strikeCapability"},
            {label: "Intelligence Gathering", key: "intelligence"}
        ],
        analysis: "Nuclear submarines provide stealthy, long-endurance platforms for various missions. The Virginia-class and Astute-class represent the pinnacle of Western attack submarine technology, with exceptional stealth and sensor capabilities. China's Type 095 marks a significant advancement in Chinese submarine quieting and technology. The Russian Borei-class fulfills a different role as a ballistic missile submarine, focusing on strategic deterrence."
    }
};
