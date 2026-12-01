/* ============================================================================
   PLASTIC — 4-PROCESS AUTO-CHAINING & SCROLL-CHAINING VIDEO ENGINE + 26 GRADES
   ============================================================================ */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. COMPLETE 26-GRADE POLYMER & ELASTOMER CATALOG (Distinct Accurate Photos & ASTM TDS)
  // --------------------------------------------------------------------------
  const POLYMER_CATALOG = [
    // COMMODITY THERMOPLASTICS (7)
    { id: 'pp-homo', shortCode: 'PP', category: 'commodity', categoryLabel: 'Commodity', name: 'Polypropylene (PP)', rate: '₹118 / kg', grade: 'Homopolymer & Copolymer Injection/Raffia', density: '0.90–0.91 g/cm³', processes: ['Injection', 'Blow'], mfi: '12 g/10 min (230°C / 2.16 kg)', temp: '200°–240°C', tensile: '34 MPa', hdt: '102°C', drying: 'Not Required (<0.05%)', moldTemp: '30°–50°C', certs: ['ISO 9001', 'FDA 21 CFR', 'RoHS 3'], photo: 'assets/user_card_2_white.jpg', description: 'High stiffness, chemical resistance, and living-hinge fatigue durability for packaging, automotive trim, and medical moldings.' },
    { id: 'hdpe-cobalt', shortCode: 'HDPE', category: 'commodity', categoryLabel: 'Commodity', name: 'High-Density Polyethylene (HDPE)', rate: '₹124 / kg', grade: 'HMW Blow, Injection & Pressure Pipe Grade', density: '0.95–0.96 g/cm³', processes: ['Blow', 'Injection', 'Roto'], mfi: '0.35 g/10 min (190°C / 2.16 kg)', temp: '185°–225°C', tensile: '28 MPa', hdt: '82°C', drying: 'Not Required', moldTemp: '15°–35°C', certs: ['ISO 9001', 'FDA 21 CFR', 'ASTM D3350'], photo: 'assets/gemini_grade_2_hdpe.jpg', description: 'High melt strength and environmental stress-crack resistance for 20L–200L chemical blow drums, crates, and PE100 pipes.' },
    { id: 'ldpe-film', shortCode: 'LDPE', category: 'commodity', categoryLabel: 'Commodity', name: 'Low-Density Polyethylene (LDPE)', rate: '₹122 / kg', grade: 'Flexible Film, Squeeze & Cable Grade', density: '0.92 g/cm³', processes: ['Blow', 'Injection'], mfi: '2.0 g/10 min (190°C / 2.16 kg)', temp: '165°–210°C', tensile: '14 MPa', hdt: '48°C', drying: 'Not Required', moldTemp: '15°–30°C', certs: ['ISO 9001', 'FDA 21 CFR', 'REACH'], photo: 'assets/gemini_grade_3_ldpe.jpg', description: 'High flexibility, impact toughness, and clean melt flow for squeeze bottles, closures, liners, and cable jacketing.' },
    { id: 'lldpe-roto', shortCode: 'LLDPE', category: 'commodity', categoryLabel: 'Commodity', name: 'Linear Low-Density PE (LLDPE)', rate: '₹128 / kg', grade: 'UV-8 Stabilized 35-Mesh Roto Powder', density: '0.935 g/cm³', processes: ['Roto', 'Blow'], mfi: '5.0 g/10 min (190°C / 2.16 kg)', temp: '250°–280°C Oven', tensile: '19 MPa', hdt: '62°C', drying: 'Dry Powder Storage', moldTemp: 'Zero-Pressure Biaxial', certs: ['ISO 9001', 'FDA 21 CFR', 'UV-8'], photo: 'assets/process/roto_01_feed.jpg', description: 'Pulverized 35-mesh rotational moulding resin engineered for seamless multi-layer water storage tanks and chemical bins.' },
    { id: 'pvc-rigid', shortCode: 'PVC', category: 'commodity', categoryLabel: 'Commodity', name: 'Polyvinyl Chloride (uPVC / Flex)', rate: '₹108 / kg', grade: 'Rigid Conduit, Fitting & Flexible Compound', density: '1.40 g/cm³', processes: ['Injection', 'Blow'], mfi: 'K-Value 65 (ISO 1628)', temp: '175°–195°C', tensile: '48 MPa', hdt: '72°C', drying: '70°C × 1.5 hrs', moldTemp: '30°–50°C', certs: ['ISO 9001', 'UL94 V-0', 'REACH'], photo: 'assets/gemini_grade_6_pvc.jpg', description: 'Inherent UL94 V-0 flame retardancy, weatherability, and acid/alkali resistance for pressure fittings and electrical conduit.' },
    { id: 'pet-clear', shortCode: 'PET', category: 'commodity', categoryLabel: 'Commodity', name: 'PET Polyester Granules', rate: '₹114 / kg', grade: 'Optical Preform & Stretch Blow Grade', density: '1.36 g/cm³', processes: ['Blow', 'Injection'], mfi: 'IV 0.80 ± 0.02 dL/g', temp: '270°–285°C', tensile: '58 MPa', hdt: '70°C', drying: '165°C × 5 hrs (<0.005%)', moldTemp: '10°–20°C Chilled', certs: ['ISO 9001', 'FDA 21 CFR', 'RoHS 3'], photo: 'assets/gemini_grade_4_pet.jpg', description: 'Crystal optical clarity and CO₂/O₂ gas barrier performance for stretch-blown beverage bottles and food jars.' },
    { id: 'ps-hips', shortCode: 'PS / HIPS', category: 'commodity', categoryLabel: 'Commodity', name: 'Polystyrene (GPPS & HIPS)', rate: '₹132 / kg', grade: 'Crystal Clear GPPS & High-Impact HIPS', density: '1.05 g/cm³', processes: ['Injection'], mfi: '8.5 g/10 min (200°C / 5 kg)', temp: '195°–235°C', tensile: '32 MPa', hdt: '84°C', drying: '75°C × 2 hrs', moldTemp: '35°–55°C', certs: ['ISO 9001', 'FDA 21 CFR', 'RoHS 3'], photo: 'assets/tp_poly_2_pc.jpg', description: 'Low shrinkage dimensional accuracy and smooth surface finish for appliance liners, diagnostic trays, and housings.' },

    // ENGINEERING THERMOPLASTICS (8)
    { id: 'abs-hi', shortCode: 'ABS', category: 'engineering', categoryLabel: 'Engineering', name: 'ABS Engineering Resin', rate: '₹152 / kg', grade: 'High-Gloss & Flame-Retardant Molding', density: '1.05 g/cm³', processes: ['Injection'], mfi: '22 g/10 min (220°C / 10 kg)', temp: '215°–250°C', tensile: '45 MPa', hdt: '96°C', drying: '80°C × 3 hrs (<0.1%)', moldTemp: '50°–75°C', certs: ['IATF 16949', 'RoHS 3', 'REACH'], photo: 'assets/gemini_grade_5_abs.jpg', description: 'Balanced Izod impact toughness, high surface gloss, and electroplating readiness for automotive fascia and electronics.' },
    { id: 'pc-optical', shortCode: 'PC', category: 'engineering', categoryLabel: 'Engineering', name: 'Polycarbonate (PC)', rate: '₹210 / kg', grade: 'High-Impact Optical & UL94-V0 Grade', density: '1.20 g/cm³', processes: ['Injection', 'Blow'], mfi: '15 g/10 min (300°C / 1.2 kg)', temp: '285°–315°C', tensile: '65 MPa', hdt: '132°C', drying: '120°C × 4 hrs (<0.02%)', moldTemp: '80°–110°C', certs: ['UL94 V-0', 'ISO 9001', 'RoHS 3'], photo: 'assets/tp_poly_2_pc.jpg', description: 'Virtually unbreakable impact strength and optical transparency for automotive headlamp lenses, visors, and switchgear.' },
    { id: 'pa6-eng', shortCode: 'PA6', category: 'engineering', categoryLabel: 'Engineering', name: 'Polyamide 6 (Nylon 6)', rate: '₹185 / kg', grade: 'Unfilled & 30% Glass-Filled Gear Grade', density: '1.14–1.35 g/cm³', processes: ['Injection', 'Roto'], mfi: 'RV 2.7 (ISO 307)', temp: '245°–275°C', tensile: '82–175 MPa', hdt: '195°C (GF30)', drying: '80°C × 4 hrs (<0.12%)', moldTemp: '70°–90°C', certs: ['IATF 16949', 'ISO 9001', 'REACH'], photo: 'assets/user_upload_3_red_mound.jpg', description: 'High fatigue strength, wear resistance, and vibration damping for dynamic spur gears, bearings, and power tool housings.' },
    { id: 'pa66-thermal', shortCode: 'PA66', category: 'engineering', categoryLabel: 'Engineering', name: 'Polyamide 66 (Nylon 66)', rate: '₹195 / kg', grade: 'Heat-Stabilized Structural & GF30 Grade', density: '1.15–1.37 g/cm³', processes: ['Injection'], mfi: 'RV 2.8 (ISO 307)', temp: '275°–300°C', tensile: '88–195 MPa', hdt: '250°C (GF30)', drying: '85°C × 4 hrs (<0.10%)', moldTemp: '80°–100°C', certs: ['IATF 16949', 'UL94 V-0', 'RoHS 3'], photo: 'assets/user_upload_2_green_bowl.jpg', description: 'Elevated continuous thermal resistance and tensile rigidity for radiator end tanks, engine mounts, and HV connectors.' },
    { id: 'pom-acetal', shortCode: 'POM', category: 'engineering', categoryLabel: 'Engineering', name: 'Polyoxymethylene (POM / Acetal)', rate: '₹205 / kg', grade: 'Low-Friction Precision Gear Copolymer', density: '1.41 g/cm³', processes: ['Injection'], mfi: '9.0 g/10 min (190°C / 2.16 kg)', temp: '190°–215°C', tensile: '64 MPa', hdt: '110°C', drying: '80°C × 2 hrs', moldTemp: '80°–100°C', certs: ['IATF 16949', 'FDA 21 CFR', 'ISO 9001'], photo: 'assets/process/inj_04_output.jpg', description: 'Exceptional dimensional stability, spring resilience, and low sliding friction for precision helical gears, fuel pumps, and valves.' },
    { id: 'pbt-elec', shortCode: 'PBT', category: 'engineering', categoryLabel: 'Engineering', name: 'Polybutylene Terephthalate (PBT)', rate: '₹198 / kg', grade: 'Dielectric Connector & UL94-V0 GF30 Grade', density: '1.53 g/cm³', processes: ['Injection'], mfi: '25 g/10 min (250°C / 2.16 kg)', temp: '245°–265°C', tensile: '135 MPa', hdt: '210°C', drying: '120°C × 3.5 hrs (<0.04%)', moldTemp: '60°–85°C', certs: ['UL94 V-0', 'IATF 16949', 'RoHS 3'], photo: 'assets/gemini_grade_6_pvc.jpg', description: 'Rapid crystallization and high CTI dielectric insulation stability for EV sensor housings and ignition coil bobbins.' },
    { id: 'pmma-acrylic', shortCode: 'PMMA', category: 'engineering', categoryLabel: 'Engineering', name: 'Acrylic (PMMA)', rate: '₹188 / kg', grade: '92% Light-Transmission UV Optical Grade', density: '1.19 g/cm³', processes: ['Injection'], mfi: '6.0 g/10 min (230°C / 3.8 kg)', temp: '225°–255°C', tensile: '72 MPa', hdt: '98°C', drying: '85°C × 3 hrs (<0.05%)', moldTemp: '55°–75°C', certs: ['ISO 9001', 'RoHS 3', 'UV Stable'], photo: 'assets/gemini_grade_4_pet.jpg', description: 'Glass-like 92% optical transmittance and scratch/UV weather resistance for automotive tail lamps and light guides.' },
    { id: 'asa-san', shortCode: 'ASA / SAN', category: 'engineering', categoryLabel: 'Engineering', name: 'ASA Weatherable Engineering Resin', rate: '₹174 / kg', grade: 'Outdoor UV-Resistant Exterior Grade', density: '1.07 g/cm³', processes: ['Injection'], mfi: '12 g/10 min (220°C / 10 kg)', temp: '230°–260°C', tensile: '47 MPa', hdt: '99°C', drying: '80°C × 3 hrs', moldTemp: '55°–75°C', certs: ['IATF 16949', 'ISO 9001', 'REACH'], photo: 'assets/process/inj_01_feed.jpg', description: 'Long-term outdoor UV color retention and impact toughness without painting for exterior mirror housings and solar enclosures.' },

    // HIGH-PERFORMANCE SPECIALTY POLYMERS (4)
    { id: 'peek-hp', shortCode: 'PEEK', category: 'highperf', categoryLabel: 'High-Perf', name: 'PEEK High-Temp Polymer', rate: '₹5,400 / kg', grade: 'Aerospace 250°C Continuous Structural Grade', density: '1.31 g/cm³', processes: ['Injection', 'Compression'], mfi: '14 g/10 min (400°C / 2.16 kg)', temp: '375°–400°C', tensile: '100 MPa', hdt: '156°C (315°C GF30)', drying: '150°C × 3 hrs (<0.02%)', moldTemp: '175°–205°C Oil-Heated', certs: ['ISO 9001', 'UL94 V-0', 'Aerospace'], photo: 'assets/grade_peek_beige.jpg', description: 'Natural warm-beige polyaryletherketone delivering extreme thermal, chemical, and wear performance for aerospace and oilfield parts.' },
    { id: 'ptfe-teflon', shortCode: 'PTFE', category: 'highperf', categoryLabel: 'High-Perf', name: 'PTFE Fluoropolymer', rate: '₹1,150 / kg', grade: 'Granular Compression & Free-Sintering Resin', density: '2.16 g/cm³', processes: ['Compression'], mfi: '25–35 µm Compression Powder', temp: '365°–380°C Sinter', tensile: '28 MPa', hdt: '260°C Continuous', drying: 'Dry Cleanroom Storage', moldTemp: '23°C Preform / 375°C Sinter', certs: ['FDA 21 CFR', 'ISO 9001', 'RoHS 3'], photo: 'assets/user_card_2_white.jpg', description: 'Universal acid/solvent chemical inertness and ultra-low 0.04 friction coefficient for valve seats, bellows, and chemical gaskets.' },
    { id: 'pps-gf40', shortCode: 'PPS', category: 'highperf', categoryLabel: 'High-Perf', name: 'Polyphenylene Sulfide (PPS GF40)', rate: '₹620 / kg', grade: '40% Glass-Reinforced Under-Hood Grade', density: '1.65 g/cm³', processes: ['Injection'], mfi: '32 g/10 min (316°C / 5 kg)', temp: '305°–335°C', tensile: '185 MPa', hdt: '265°C', drying: '135°C × 3 hrs (<0.02%)', moldTemp: '135°–150°C', certs: ['IATF 16949', 'UL94 V-0', 'RoHS 3'], photo: 'assets/grade_pps_ivory.jpg', description: 'Zero-creep dimensional stability above 200°C with inherent UL94 V-0 flame retardancy for EV coolant pumps and fuel manifolds.' },
    { id: 'pei-ultem', shortCode: 'PEI', category: 'highperf', categoryLabel: 'High-Perf', name: 'Polyetherimide (PEI / Ultem)', rate: '₹1,480 / kg', grade: 'High-Dielectric 217°C Tg Amber Grade', density: '1.27 g/cm³', processes: ['Injection'], mfi: '12 g/10 min (337°C / 6.6 kg)', temp: '350°–385°C', tensile: '110 MPa', hdt: '201°C', drying: '150°C × 4 hrs (<0.02%)', moldTemp: '140°–165°C', certs: ['UL94 V-0', 'ISO 9001', 'REACH'], photo: 'assets/grade_pei_amber.jpg', description: 'Transparent amber amorphous resin with 217°C glass transition and low FST smoke toxicity for aviation cabins and RF connectors.' },

    // ELASTOMERS & INDUSTRIAL RUBBERS (7)
    { id: 'tpu-elastomer', shortCode: 'TPU', category: 'elastomer', categoryLabel: 'Elastomer', name: 'Thermoplastic Polyurethane (TPU)', rate: '₹265 / kg', grade: 'Shore 85A–95A High-Abrasion Ether/Ester', density: '1.20 g/cm³', processes: ['Injection', 'Blow'], mfi: 'Shore 85A (ASTM D2240)', temp: '195°–220°C', tensile: '42 MPa (480% Elong.)', hdt: '80°C Max Service', drying: '95°C × 3 hrs (<0.03%)', moldTemp: '25°–45°C', certs: ['ISO 9001', 'RoHS 3', 'REACH'], photo: 'assets/gemini_grade_3_ldpe.jpg', description: 'Combines rubber elasticity with extreme Taber abrasion and tear strength for caster wheels, hydraulic hoses, and mining seals.' },
    { id: 'tpe-tpr', shortCode: 'TPE / TPR', category: 'elastomer', categoryLabel: 'Elastomer', name: 'Thermoplastic Elastomer (TPE)', rate: '₹178 / kg', grade: 'Shore 40A–75A Soft-Touch Overmolding', density: '0.98 g/cm³', processes: ['Injection'], mfi: 'Shore 55A (ASTM D2240)', temp: '185°–210°C', tensile: '8.5 MPa (550% Elong.)', hdt: '95°C Max Service', drying: '70°C × 2 hrs', moldTemp: '25°–45°C', certs: ['ISO 9001', 'FDA 21 CFR', 'REACH'], photo: 'assets/gemini_grade_2_hdpe.jpg', description: 'Clean co-injection overmolding adhesion to PP and ABS substrates for ergonomic tool grips, medical plungers, and grommets.' },
    { id: 'epdm-black', shortCode: 'EPDM', category: 'elastomer', categoryLabel: 'Elastomer', name: 'EPDM Rubber Compound', rate: '₹168 / kg', grade: 'Shore 70A Peroxide/Sulfur Steam & Ozone Cure', density: '1.15 g/cm³', processes: ['Compression', 'Injection'], mfi: 'Shore 70A ± 5 (ASTM D2240)', temp: '175°C × 6 min Cure', tensile: '14 MPa (380% Elong.)', hdt: '-50°C to +150°C', drying: 'Mill Masticated Preform', moldTemp: '170°–185°C Steam Platen', certs: ['ASTM D2000', 'IATF 16949', 'RoHS 3'], photo: 'assets/grade_elastomer_epdm.png', description: 'Superior ozone, UV, and superheated water/steam aging stability for bolted flange gaskets, radiator hoses, and weatherstrips.' },
    { id: 'nbr-elastomer', shortCode: 'NBR', category: 'elastomer', categoryLabel: 'Elastomer', name: 'NBR Nitrile Elastomer', rate: '₹192 / kg', grade: 'Shore 70A High-ACN Oil & Hydraulic Grade', density: '1.21 g/cm³', processes: ['Compression', 'Injection'], mfi: 'Shore 70A ± 5 (36% ACN)', temp: '170°C × 5 min Cure', tensile: '16 MPa (350% Elong.)', hdt: '-35°C to +120°C', drying: 'Mill Masticated Preform', moldTemp: '165°–180°C Heated Die', certs: ['ASTM D2000', 'ISO 9001', 'REACH'], photo: 'assets/grade_elastomer_nbr.png', description: 'Low swell in petroleum oils, diesel, and hydraulic fluids with <15% compression set for O-rings, rotary shaft seals, and diaphragms.' },
    { id: 'sbr-rubber', shortCode: 'SBR', category: 'elastomer', categoryLabel: 'Elastomer', name: 'Styrene-Butadiene Rubber (SBR)', rate: '₹154 / kg', grade: 'Shore 65A High-Abrasion Industrial Compound', density: '1.19 g/cm³', processes: ['Compression'], mfi: 'Shore 65A ± 5 (ASTM D2240)', temp: '165°C × 7 min Cure', tensile: '15 MPa (420% Elong.)', hdt: '-40°C to +100°C', drying: 'Sheet Preform Charge', moldTemp: '160°–175°C Heated Platen', certs: ['ASTM D2000', 'ISO 9001'], photo: 'assets/grade_sbr_rubber.webp', description: 'Tough carbon-black reinforced compound for machinery anti-vibration mounts, heavy conveyor belts, and impact buffers.' },
    { id: 'silicone-vmq', shortCode: 'VMQ', category: 'elastomer', categoryLabel: 'Elastomer', name: 'Silicone Rubber (VMQ)', rate: '₹390 / kg', grade: 'Shore 60A Platinum-Cure FDA & EV Grade', density: '1.17 g/cm³', processes: ['Compression', 'Injection'], mfi: 'Shore 60A ± 5 (ASTM D2240)', temp: '175°C Cure + 200°C Post', tensile: '9.8 MPa (450% Elong.)', hdt: '-60°C to +225°C', drying: 'Sealed Clean Compound', moldTemp: '170°–190°C Heated Die', certs: ['FDA 21 CFR', 'ISO 9001', 'RoHS 3'], photo: 'assets/user_card_2_white.jpg', description: 'Extreme -60°C to +225°C flexibility, dielectric strength, and odorless purity for pharma gaskets and EV battery pack seals.' },
    { id: 'fkm-viton', shortCode: 'FKM', category: 'elastomer', categoryLabel: 'Elastomer', name: 'FKM Fluoroelastomer (Viton)', rate: '₹1,850 / kg', grade: 'Shore 75A 68% Fluorine Chemical & Fuel Grade', density: '1.86 g/cm³', processes: ['Compression'], mfi: 'Shore 75A ± 5 (ASTM D2240)', temp: '180°C Press + 230°C Post', tensile: '15 MPa (240% Elong.)', hdt: '-25°C to +230°C', drying: 'Controlled Preform', moldTemp: '175°–195°C Heated Die', certs: ['ASTM D2000', 'IATF 16949', 'Aerospace'], photo: 'assets/process/comp_04_output.jpg', description: '68%-fluorine fluoroelastomer withstanding sour fuels, concentrated acids, and 230°C aerospace turbine & refinery seals.' }
  ];

  // --------------------------------------------------------------------------
  // 2. COMPLETE 4-PROCESS FULL-VIEW 60FPS VIDEO SCROLL HERO:
  //    - Process 1 (Injection Moulding,   0.00 -> 0.30): User's 2 Untouched Videos (240 frames)
  //    - Process 2 (Blow Moulding,        0.30 -> 0.58): User's Untouched Video (180 frames) + Water Bottle Output (40 frames)
  //    - Process 3 (Compression Moulding, 0.58 -> 0.79): User's Untouched Video (180 full-16:9 frames)
  //    - Process 4 (Rotational Moulding,  0.79 -> 1.00): User's Untouched Video (180 full-16:9 frames)
  // --------------------------------------------------------------------------
  const INJ_CLIP1_COUNT = 80;     // gemini_generated_video_5a1a98ac.mp4 (5.03s)
  const INJ_CLIP2_COUNT = 160;    // gemini_generated_video_edc7f759.mp4 (10.03s)
  const INJ_TOTAL_FRAMES = INJ_CLIP1_COUNT + INJ_CLIP2_COUNT; // 240
  const BLOW_TOTAL_FRAMES = 220;  // gemini_generated_video_758b19e6.mp4 (180 frames) + Water Bottle Output (40 frames)
  const COMP_TOTAL_FRAMES = 180;  // Video_Project_4.mp4 (8.67s, 1280x720)
  const ROTO_TOTAL_FRAMES = 180;  // Video_Project_4_(1).mp4 (6.20s, 1280x720)

  const INJ_SCROLL_END = 0.30;
  const BLOW_SCROLL_END = 0.58;
  const COMP_SCROLL_END = 0.79;
  const FRAME_VER = 'clientReady11';

  let currentLang = localStorage.getItem('plasticLang') === 'hi' ? 'hi' : 'en';

  const INJ_CAPTIONS = [
    { at: 0,   key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'Raw Polymer Feed', titleHi: 'कच्चा पॉलिमर फीड', desc: 'Virgin pellets poured cleanly into the stainless hopper.', descHi: 'स्टेनलेस हॉपर में शुद्ध पॉलिमर दाने डाले जाते हैं।' },
    { at: 27,  key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'Screw Barrel Melting', titleHi: 'स्क्रू बैरल मेल्टिंग', desc: 'Solid granules melt evenly along the heated rotating screw.', descHi: 'गर्म घूमते स्क्रू के साथ ठोस दाने समान रूप से पिघलते हैं।' },
    { at: 45,  key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'High-Pressure Cavity Fill', titleHi: 'उच्च-दबाव कैविटी भराव', desc: 'Molten polymer fills every contour of the clamped steel mould.', descHi: 'पिघला हुआ पॉलिमर स्टील मोल्ड के हर हिस्से को भरता है।' },
    { at: 80,  key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'Precision Moulding Cycle', titleHi: 'सटीक मोल्डिंग चक्र', desc: 'Synchronized barrel melting and cavity forming on the factory floor.', descHi: 'फैक्ट्री फ्लोर पर समन्वित बैरल मेल्टिंग और मोल्डिंग प्रक्रिया।' },
    { at: 136, key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'Operator Quality Extraction', titleHi: 'गुणवत्ता जांच व निकासी', desc: 'Finished precision housing extracted and inspected by hand.', descHi: 'तैयार सटीक पार्ट को निकालकर गुणवत्ता के लिए जांचा जाता है।' },
    { at: 192, key: 'injection', kicker: 'Injection Moulding', kickerHi: 'इंजेक्शन मोल्डिंग', title: 'Inspection Conveyor Delivery', titleHi: 'कन्वेयर पर अंतिम डिलीवरी', desc: 'Moulded industrial components placed smoothly onto the line.', descHi: 'तैयार औद्योगिक घटक सुचारू रूप से कन्वेयर लाइन पर रखे जाते हैं।' }
  ];

  const BLOW_CAPTIONS = [
    { at: 0,   key: 'blow', kicker: 'Blow Moulding', kickerHi: 'ब्लो मोल्डिंग', title: 'Heated Barrel Extrusion', titleHi: 'गर्म बैरल एक्सट्रूज़न', desc: 'Rotating screw melts virgin polymer pellets evenly inside the heated barrel.', descHi: 'घूमता स्क्रू गर्म बैरल के अंदर शुद्ध पॉलिमर दानों को समान रूप से पिघलाता है।' },
    { at: 46,  key: 'blow', kicker: 'Blow Moulding', kickerHi: 'ब्लो मोल्डिंग', title: 'Molten Parison Drop', titleHi: 'पिघला पैरिसन ड्रॉप', desc: 'A continuous hollow parison tube extrudes cleanly down from the die head.', descHi: 'डाई हेड से लगातार खोखली पैरिसन ट्यूब नीचे की ओर निकलती है।' },
    { at: 90,  key: 'blow', kicker: 'Blow Moulding', kickerHi: 'ब्लो मोल्डिंग', title: 'Split Mould Clamping', titleHi: 'स्प्लिट मोल्ड क्लैम्पिंग', desc: 'Heavy machined steel mould halves close tightly around the glowing hot parison.', descHi: 'भारी स्टील मोल्ड के दोनों हिस्से गर्म पैरिसन के चारों ओर कसकर बंद होते हैं।' },
    { at: 135, key: 'blow', kicker: 'Blow Moulding', kickerHi: 'ब्लो मोल्डिंग', title: 'High-Pressure Air Inflation', titleHi: 'उच्च-दबाव वायु इन्फ्लेशन', desc: 'Compressed air expands the softened parison cleanly against every bottle contour.', descHi: 'संपीड़ित हवा नरम पैरिसन को बोतल के हर आकार में सटीक रूप से फैलाती है।' },
    { at: 180, key: 'blow', kicker: 'Blow Moulding', kickerHi: 'ब्लो मोल्डिंग', title: 'Finished Water Bottle Output', titleHi: 'तैयार पानी की बोतल आउटपुट', desc: 'Cooled split moulds release finished water bottles smoothly onto the factory conveyor.', descHi: 'ठंडे मोल्ड से तैयार पानी की बोतलें सीधे फैक्ट्री कन्वेयर पर निकलती हैं।' }
  ];

  const COMP_CAPTIONS = [
    { at: 0,   key: 'compression', kicker: 'Compression Moulding', kickerHi: 'कम्प्रेशन मोल्डिंग', title: 'Precision Charge Loading', titleHi: 'सटीक चार्ज लोडिंग', desc: 'Gloved operator seats the measured elastomer block inside the heated steel cavity.', descHi: 'ऑपरेटर मापा हुआ इलास्टोमर ब्लॉक गर्म स्टील कैविटी में रखता है।' },
    { at: 56,  key: 'compression', kicker: 'Compression Moulding', kickerHi: 'कम्प्रेशन मोल्डिंग', title: 'Hydraulic Press Forming', titleHi: 'हाइड्रोलिक प्रेस फॉर्मिंग', desc: 'The vertical hydraulic platen compresses the compound evenly around every bolt pin.', descHi: 'हाइड्रोलिक प्रेस हर बोल्ट पिन के चारों ओर कंपाउंड को समान रूप से दबाता है।' },
    { at: 118, key: 'compression', kicker: 'Compression Moulding', kickerHi: 'कम्प्रेशन मोल्डिंग', title: 'Press Opening & Demould', titleHi: 'प्रेस ओपनिंग व डीमोल्ड', desc: 'The cured seal releases cleanly as the hydraulic upper platen rises.', descHi: 'ऊपरी हाइड्रोलिक प्लैटन उठते ही तैयार सील साफ-सुथरे ढंग से निकलती है।' },
    { at: 148, key: 'compression', kicker: 'Compression Moulding', kickerHi: 'कम्प्रेशन मोल्डिंग', title: 'Finished Gasket Inspection', titleHi: 'तैयार गैस्केट निरीक्षण', desc: 'Operator lifts and inspects the precision multi-bolt cured flange gasket.', descHi: 'ऑपरेटर तैयार मल्टी-बोल्ट फ्लैंज गैस्केट को उठाकर जांचता है।' }
  ];

  const ROTO_CAPTIONS = [
    { at: 0,   key: 'roto', kicker: 'Rotational Moulding', kickerHi: 'रोटेशनल मोल्डिंग', title: 'Fine Powder Charging', titleHi: 'फाइन पाउडर चार्जिंग', desc: 'Operator pours pure-white LLDPE powder cleanly into the cast-aluminium mould.', descHi: 'ऑपरेटर एल्युमिनियम मोल्ड में शुद्ध सफेद LLDPE पाउडर डालता है।' },
    { at: 69,  key: 'roto', kicker: 'Rotational Moulding', kickerHi: 'रोटेशनल मोल्डिंग', title: 'Biaxial Oven Sintering', titleHi: 'बाइएक्सियल ओवन सिंटरिंग', desc: 'Rotating inside the gas-fired oven coats every inner rib with an even molten wall.', descHi: 'ओवन में दोनों अक्षों पर घूमने से अंदर की हर सतह पर समान परत बनती है।' },
    { at: 96,  key: 'roto', kicker: 'Rotational Moulding', kickerHi: 'रोटेशनल मोल्डिंग', title: 'Controlled Air Cooling', titleHi: 'नियंत्रित एयर कूलिंग', desc: 'Axial cooling fans solidify a thick, seamless, stress-free polymer tank shell.', descHi: 'कूलिंग फैन एक मजबूत, सीमलेस और तनाव-मुक्त पॉलिमर टैंक तैयार करते हैं।' },
    { at: 152, key: 'roto', kicker: 'Rotational Moulding', kickerHi: 'रोटेशनल मोल्डिंग', title: 'Seamless Tank Demoulding', titleHi: 'सीमलेस टैंक डीमोल्डिंग', desc: 'Hinged aluminium moulds swing open as the finished seamless tank is lifted out.', descHi: 'एल्युमिनियम मोल्ड खुलने पर तैयार सीमलेस टैंक को बाहर निकाला जाता है।' }
  ];

  const heroZone = document.getElementById('home');
  const injCanvas = document.getElementById('hero-inj-canvas');
  const injCtx = injCanvas ? injCanvas.getContext('2d', { alpha: false }) : null;
  const captionBox = document.getElementById('cinema-hero-caption');
  const heroKicker = document.getElementById('hero-clean-kicker');
  const heroStepTitle = document.getElementById('hero-step-title');
  const heroStepDesc = document.getElementById('hero-step-desc');
  const navProcessBtns = Array.from(document.querySelectorAll('[data-process-trigger]'));

  // Frame caches: 240 Injection + 200 Blow + 180 Compression + 180 Rotational
  const injFrames = new Array(INJ_TOTAL_FRAMES).fill(null);
  const injLoaded = new Uint8Array(INJ_TOTAL_FRAMES);
  const injRequested = new Uint8Array(INJ_TOTAL_FRAMES);

  const blowFrames = new Array(BLOW_TOTAL_FRAMES).fill(null);
  const blowLoaded = new Uint8Array(BLOW_TOTAL_FRAMES);
  const blowRequested = new Uint8Array(BLOW_TOTAL_FRAMES);

  const compFrames = new Array(COMP_TOTAL_FRAMES).fill(null);
  const compLoaded = new Uint8Array(COMP_TOTAL_FRAMES);
  const compRequested = new Uint8Array(COMP_TOTAL_FRAMES);

  const rotoFrames = new Array(ROTO_TOTAL_FRAMES).fill(null);
  const rotoLoaded = new Uint8Array(ROTO_TOTAL_FRAMES);
  const rotoRequested = new Uint8Array(ROTO_TOTAL_FRAMES);

  function injFrameUrl(idx) {
    if (idx < INJ_CLIP1_COUNT) {
      return `assets/frames/user_inj/c1_${String(idx + 1).padStart(3, '0')}.webp?v=${FRAME_VER}`;
    }
    const c2Num = idx - INJ_CLIP1_COUNT + 1;
    return `assets/frames/user_inj/c2_${String(c2Num).padStart(3, '0')}.webp?v=${FRAME_VER}`;
  }
  function blowFrameUrl(idx) { return `assets/frames/user_blow/b_${String(idx + 1).padStart(3, '0')}.webp?v=${FRAME_VER}`; }
  function compFrameUrl(idx) { return `assets/frames/user_comp/m_${String(idx + 1).padStart(3, '0')}.webp?v=${FRAME_VER}`; }
  function rotoFrameUrl(idx) { return `assets/frames/user_roto/r_${String(idx + 1).padStart(3, '0')}.webp?v=${FRAME_VER}`; }

  let injCssW = 0;
  let injCssH = 0;
  let lastCanvasKey = '';
  let currentProgressSnap = 0;

  function resizeInjCanvas() {
    if (!injCanvas || !injCtx) return;
    const rect = injCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(320, Math.round(rect.width));
    const h = Math.max(240, Math.round(rect.height));
    if (w !== injCssW || h !== injCssH) {
      injCssW = w;
      injCssH = h;
      injCanvas.width = Math.round(w * dpr);
      injCanvas.height = Math.round(h * dpr);
      injCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastCanvasKey = '';
    }
  }

  function drawCoverLayer(img, alpha, focusY = 0.5, focusX = 0.5) {
    if (!injCtx || !img || !img.naturalWidth || !injCssW || !injCssH) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    const scale = Math.max(injCssW / iw, injCssH / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (injCssW - dw) * focusX;
    const dy = (injCssH - dh) * focusY;
    injCtx.save();
    injCtx.globalAlpha = alpha;
    injCtx.drawImage(img, dx, dy, dw, dh);
    injCtx.restore();
  }

  // Draws Blow Moulding 100% uncropped (full top-to-bottom visibility on desktop) with seamless blurred ambient backdrop
  function drawBlowCompleteView(img, alpha) {
    if (!injCtx || !img || !img.naturalWidth || !injCssW || !injCssH) return;
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;

    injCtx.save();
    injCtx.globalAlpha = alpha;

    // 1. Full-bleed blurred ambient widescreen backdrop derived live from current frame
    const bgScale = Math.max(injCssW / iw, injCssH / ih) * 1.1;
    const bgW = iw * bgScale;
    const bgH = ih * bgScale;
    const bgX = (injCssW - bgW) * 0.5;
    const bgY = (injCssH - bgH) * 0.5;
    injCtx.save();
    injCtx.filter = 'blur(32px) brightness(0.40) saturate(1.18)';
    injCtx.drawImage(img, bgX, bgY, bgW, bgH);
    injCtx.restore();

    // 2. 100% uncropped full-height Blow Moulding frame (trim 4px source encoder edge seam cleanly)
    const srcPad = Math.min(6, Math.floor(iw * 0.008));
    const srcW = iw - srcPad * 2;
    const fgScale = Math.min(injCssW / srcW, injCssH / ih);
    const fgW = srcW * fgScale;
    const fgH = ih * fgScale;
    const fgX = (injCssW - fgW) * 0.5;
    const fgY = (injCssH - fgH) * 0.5;
    injCtx.drawImage(img, srcPad, 0, srcW, ih, fgX, fgY, fgW, fgH);

    // 3. Soft feathered side blend so edges melt cleanly into the ambient widescreen glow
    const edgeW = Math.min(54, fgW * 0.12);
    const gradL = injCtx.createLinearGradient(fgX, 0, fgX + edgeW, 0);
    gradL.addColorStop(0, 'rgba(5, 8, 13, 0.52)');
    gradL.addColorStop(1, 'rgba(5, 8, 13, 0)');
    injCtx.fillStyle = gradL;
    injCtx.fillRect(fgX, fgY, edgeW, fgH);

    const gradR = injCtx.createLinearGradient(fgX + fgW - edgeW, 0, fgX + fgW, 0);
    gradR.addColorStop(0, 'rgba(5, 8, 13, 0)');
    gradR.addColorStop(1, 'rgba(5, 8, 13, 0.52)');
    injCtx.fillStyle = gradR;
    injCtx.fillRect(fgX + fgW - edgeW, fgY, edgeW, fgH);

    injCtx.restore();
  }

  function requestInjFrame(idx) {
    if (idx < 0 || idx >= INJ_TOTAL_FRAMES || injRequested[idx]) return;
    injRequested[idx] = 1;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      injFrames[idx] = img;
      injLoaded[idx] = 1;
      if (!lastCanvasKey || currentProgressSnap < INJ_SCROLL_END + 0.01) lastCanvasKey = '';
    };
    img.src = injFrameUrl(idx);
  }

  function requestBlowFrame(idx) {
    if (idx < 0 || idx >= BLOW_TOTAL_FRAMES || blowRequested[idx]) return;
    blowRequested[idx] = 1;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      blowFrames[idx] = img;
      blowLoaded[idx] = 1;
      if (currentProgressSnap >= INJ_SCROLL_END - 0.03 && currentProgressSnap <= BLOW_SCROLL_END + 0.01) lastCanvasKey = '';
    };
    img.src = blowFrameUrl(idx);
  }

  function requestCompFrame(idx) {
    if (idx < 0 || idx >= COMP_TOTAL_FRAMES || compRequested[idx]) return;
    compRequested[idx] = 1;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      compFrames[idx] = img;
      compLoaded[idx] = 1;
      if (currentProgressSnap >= BLOW_SCROLL_END - 0.03 && currentProgressSnap <= COMP_SCROLL_END + 0.01) lastCanvasKey = '';
    };
    img.src = compFrameUrl(idx);
  }

  function requestRotoFrame(idx) {
    if (idx < 0 || idx >= ROTO_TOTAL_FRAMES || rotoRequested[idx]) return;
    rotoRequested[idx] = 1;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      rotoFrames[idx] = img;
      rotoLoaded[idx] = 1;
      if (currentProgressSnap >= COMP_SCROLL_END - 0.03) lastCanvasKey = '';
    };
    img.src = rotoFrameUrl(idx);
  }

  function findNearestLoaded(loadedArr, total, targetIdx) {
    if (loadedArr[targetIdx]) return targetIdx;
    for (let d = 1; d < total; d++) {
      if (targetIdx - d >= 0 && loadedArr[targetIdx - d]) return targetIdx - d;
      if (targetIdx + d < total && loadedArr[targetIdx + d]) return targetIdx + d;
    }
    return -1;
  }

  function startVideoPreload() {
    const queue = [];
    queue.push({ t: 'inj', i: 0 }, { t: 'inj', i: 1 }, { t: 'blow', i: 0 }, { t: 'comp', i: 0 }, { t: 'roto', i: 0 }, { t: 'roto', i: 1 });
    for (let i = 0; i < INJ_CLIP1_COUNT; i += 2) queue.push({ t: 'inj', i });
    for (let i = 0; i < BLOW_TOTAL_FRAMES; i += 4) queue.push({ t: 'blow', i });
    for (let i = 0; i < COMP_TOTAL_FRAMES; i += 4) queue.push({ t: 'comp', i });
    for (let i = 0; i < ROTO_TOTAL_FRAMES; i += 3) queue.push({ t: 'roto', i });
    for (let i = INJ_CLIP1_COUNT; i < INJ_TOTAL_FRAMES; i += 3) queue.push({ t: 'inj', i });
    for (let i = 0; i < INJ_TOTAL_FRAMES; i++) queue.push({ t: 'inj', i });
    for (let i = 0; i < BLOW_TOTAL_FRAMES; i++) queue.push({ t: 'blow', i });
    for (let i = 0; i < COMP_TOTAL_FRAMES; i++) queue.push({ t: 'comp', i });
    for (let i = 0; i < ROTO_TOTAL_FRAMES; i++) queue.push({ t: 'roto', i });

    let cursor = 0;
    function pump() {
      let n = 0;
      while (cursor < queue.length && n < 18) {
        const item = queue[cursor++];
        if (item.t === 'inj' && !injRequested[item.i]) { requestInjFrame(item.i); n++; }
        else if (item.t === 'blow' && !blowRequested[item.i]) { requestBlowFrame(item.i); n++; }
        else if (item.t === 'comp' && !compRequested[item.i]) { requestCompFrame(item.i); n++; }
        else if (item.t === 'roto' && !rotoRequested[item.i]) { requestRotoFrame(item.i); n++; }
      }
      if (cursor < queue.length) setTimeout(pump, 40);
    }
    pump();
  }

  function renderInjFrame(exactFrame, blowCrossBlend) {
    if (!injCtx) return;
    if (!injCssW) resizeInjCanvas();
    const clamped = Math.max(0, Math.min(INJ_TOTAL_FRAMES - 1, exactFrame));
    const idx = Math.round(clamped);

    for (let off = -6; off <= 10; off++) requestInjFrame(idx + off);
    if (blowCrossBlend > 0) for (let k = 0; k < 6; k++) requestBlowFrame(k);

    const drawIdx = findNearestLoaded(injLoaded, INJ_TOTAL_FRAMES, idx);
    if (drawIdx < 0) return;

    const seamStart = INJ_CLIP1_COUNT - 2;
    const seamEnd = INJ_CLIP1_COUNT;
    let key = `inj:${drawIdx}:b${blowCrossBlend.toFixed(3)}`;

    if (clamped >= seamStart && clamped <= seamEnd && injLoaded[INJ_CLIP1_COUNT] && injLoaded[drawIdx]) {
      const t = Math.max(0, Math.min(1, (clamped - seamStart) / (seamEnd - seamStart)));
      const blend = t * t * (3 - 2 * t);
      key = `injSeam:${drawIdx}:${blend.toFixed(3)}:b${blowCrossBlend.toFixed(3)}`;
      if (key === lastCanvasKey) return;
      lastCanvasKey = key;
      drawCoverLayer(injFrames[Math.min(INJ_CLIP1_COUNT - 1, drawIdx)], 1, 0.0, 0.56);
      drawCoverLayer(injFrames[INJ_CLIP1_COUNT], blend, 0.08, 0.5);
    } else {
      if (key === lastCanvasKey) return;
      lastCanvasKey = key;
      const isClip1 = drawIdx < INJ_CLIP1_COUNT;
      drawCoverLayer(injFrames[drawIdx], 1, isClip1 ? 0.0 : 0.08, isClip1 ? 0.56 : 0.5);
    }

    if (blowCrossBlend > 0.002 && blowLoaded[0]) {
      drawCoverLayer(blowFrames[0], blowCrossBlend, 0.28, 0.5);
    }
  }

  function renderBlowFrame(exactFrame, compCrossBlend) {
    if (!injCtx) return;
    if (!injCssW) resizeInjCanvas();
    const clamped = Math.max(0, Math.min(BLOW_TOTAL_FRAMES - 1, exactFrame));
    const idx = Math.round(clamped);

    for (let off = -6; off <= 10; off++) requestBlowFrame(idx + off);
    if (compCrossBlend > 0) for (let k = 0; k < 6; k++) requestCompFrame(k);

    const drawIdx = findNearestLoaded(blowLoaded, BLOW_TOTAL_FRAMES, idx);
    if (drawIdx < 0) return;

    const key = `blow:${drawIdx}:c${compCrossBlend.toFixed(3)}`;
    if (key === lastCanvasKey) return;
    lastCanvasKey = key;
    drawCoverLayer(blowFrames[drawIdx], 1, 0.28, 0.5);

    if (compCrossBlend > 0.002 && compLoaded[0]) {
      drawCoverLayer(compFrames[0], compCrossBlend, 0.12, 0.5);
    }
  }

  function renderCompFrame(exactFrame, rotoCrossBlend) {
    if (!injCtx) return;
    if (!injCssW) resizeInjCanvas();
    const clamped = Math.max(0, Math.min(COMP_TOTAL_FRAMES - 1, exactFrame));
    const idx = Math.round(clamped);

    for (let off = -6; off <= 10; off++) requestCompFrame(idx + off);
    if (rotoCrossBlend > 0) for (let k = 0; k < 6; k++) requestRotoFrame(k);

    const drawIdx = findNearestLoaded(compLoaded, COMP_TOTAL_FRAMES, idx);
    if (drawIdx < 0) return;

    const key = `comp:${drawIdx}:r${rotoCrossBlend.toFixed(3)}`;
    if (key === lastCanvasKey) return;
    lastCanvasKey = key;
    drawCoverLayer(compFrames[drawIdx], 1, 0.12, 0.5);

    if (rotoCrossBlend > 0.002 && rotoLoaded[0]) {
      drawCoverLayer(rotoFrames[0], rotoCrossBlend, 0.10, 0.5);
    }
  }

  function renderRotoFrame(exactFrame) {
    if (!injCtx) return;
    if (!injCssW) resizeInjCanvas();
    const clamped = Math.max(0, Math.min(ROTO_TOTAL_FRAMES - 1, exactFrame));
    const idx = Math.round(clamped);

    for (let off = -6; off <= 10; off++) requestRotoFrame(idx + off);

    const drawIdx = findNearestLoaded(rotoLoaded, ROTO_TOTAL_FRAMES, idx);
    if (drawIdx < 0) return;

    const key = `roto:${drawIdx}`;
    if (key === lastCanvasKey) return;
    lastCanvasKey = key;
    drawCoverLayer(rotoFrames[drawIdx], 1, 0.10, 0.5);
  }

  let activeCaptionKey = '';
  let activeNavKey = '';
  let captionSwapTimer = null;
  let lastCaptionScene = null;

  function setCaptionData(scene, forceImmediate) {
    if (!scene) return;
    lastCaptionScene = scene;
    const isHi = currentLang === 'hi';
    const kickerText = isHi && scene.kickerHi ? scene.kickerHi : scene.kicker;
    const titleText = isHi && scene.titleHi ? scene.titleHi : scene.title;
    const descText = isHi && scene.descHi ? scene.descHi : scene.desc;
    const capKey = `${currentLang}:${scene.key}:${scene.title}`;
    if (!forceImmediate && capKey === activeCaptionKey) return;
    const isInitial = activeCaptionKey === '' || forceImmediate;
    activeCaptionKey = capKey;

    if (scene.key !== activeNavKey) {
      activeNavKey = scene.key;
      navProcessBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-process-trigger') === scene.key);
      });
    }

    if (isInitial || !captionBox) {
      if (heroKicker) heroKicker.textContent = kickerText;
      if (heroStepTitle) heroStepTitle.textContent = titleText;
      if (heroStepDesc) heroStepDesc.textContent = descText;
      return;
    }

    if (captionSwapTimer) clearTimeout(captionSwapTimer);
    captionBox.classList.add('is-fading');
    captionSwapTimer = setTimeout(() => {
      if (heroKicker) heroKicker.textContent = kickerText;
      if (heroStepTitle) heroStepTitle.textContent = titleText;
      if (heroStepDesc) heroStepDesc.textContent = descText;
      captionBox.classList.remove('is-fading');
    }, 120);
  }

  function resolveTimelineCaption(list, frameIdx) {
    for (let i = list.length - 1; i >= 0; i--) {
      if (frameIdx >= list[i].at) return list[i];
    }
    return list[0];
  }

  function renderInjAt(pOverride) {
    applyShowcaseProgress(typeof pOverride === 'number' ? pOverride : currentProgressSnap);
  }

  function applyShowcaseProgress(progress) {
    const p = Math.max(0, Math.min(1, progress || 0));
    currentProgressSnap = p;

    const injToBlowStart = INJ_SCROLL_END - 0.014;
    const blowToCompStart = BLOW_SCROLL_END - 0.014;
    const compToRotoStart = COMP_SCROLL_END - 0.014;

    if (p < INJ_SCROLL_END) {
      const injFrac = Math.max(0, Math.min(1, p / INJ_SCROLL_END));
      const exactInjFrame = injFrac * (INJ_TOTAL_FRAMES - 1);
      let blowBlend = 0;
      if (p > injToBlowStart) {
        const t = Math.max(0, Math.min(1, (p - injToBlowStart) / (INJ_SCROLL_END - injToBlowStart)));
        blowBlend = t * t * (3 - 2 * t);
      }
      renderInjFrame(exactInjFrame, blowBlend);
      setCaptionData(blowBlend >= 0.5 ? BLOW_CAPTIONS[0] : resolveTimelineCaption(INJ_CAPTIONS, Math.round(exactInjFrame)));
      return;
    }

    if (p < BLOW_SCROLL_END) {
      const blowFrac = Math.max(0, Math.min(1, (p - INJ_SCROLL_END) / (BLOW_SCROLL_END - INJ_SCROLL_END)));
      const exactBlowFrame = blowFrac * (BLOW_TOTAL_FRAMES - 1);
      let compBlend = 0;
      if (p > blowToCompStart) {
        const t = Math.max(0, Math.min(1, (p - blowToCompStart) / (BLOW_SCROLL_END - blowToCompStart)));
        compBlend = t * t * (3 - 2 * t);
      }
      renderBlowFrame(exactBlowFrame, compBlend);
      setCaptionData(compBlend >= 0.5 ? COMP_CAPTIONS[0] : resolveTimelineCaption(BLOW_CAPTIONS, Math.round(exactBlowFrame)));
      return;
    }

    if (p < COMP_SCROLL_END) {
      const compFrac = Math.max(0, Math.min(1, (p - BLOW_SCROLL_END) / (COMP_SCROLL_END - BLOW_SCROLL_END)));
      const exactCompFrame = compFrac * (COMP_TOTAL_FRAMES - 1);
      let rotoBlend = 0;
      if (p > compToRotoStart) {
        const t = Math.max(0, Math.min(1, (p - compToRotoStart) / (COMP_SCROLL_END - compToRotoStart)));
        rotoBlend = t * t * (3 - 2 * t);
      }
      renderCompFrame(exactCompFrame, rotoBlend);
      setCaptionData(rotoBlend >= 0.5 ? ROTO_CAPTIONS[0] : resolveTimelineCaption(COMP_CAPTIONS, Math.round(exactCompFrame)));
      return;
    }

    // PROCESS 4: Rotational Moulding (User's Video_Project_4_(1).mp4 — 180 full-16:9 frames)
    const rotoFrac = Math.max(0, Math.min(1, (p - COMP_SCROLL_END) / (1 - COMP_SCROLL_END)));
    const exactRotoFrame = rotoFrac * (ROTO_TOTAL_FRAMES - 1);
    renderRotoFrame(exactRotoFrame);
    setCaptionData(resolveTimelineCaption(ROTO_CAPTIONS, Math.round(exactRotoFrame)));
  }

  // GSAP ScrollTrigger bi-directional scrub proxy (snappy & responsive forward & reverse)
  const scrubProxy = { progress: 0 };

  function getTotalHeroScrollable() {
    if (!heroZone) return 1000;
    return Math.max(400, heroZone.offsetHeight - (window.innerHeight - 66));
  }

  function initHeroScrollTrigger() {
    if (!heroZone) return;
    resizeInjCanvas();
    requestInjFrame(0);
    requestBlowFrame(0);
    requestCompFrame(0);
    requestRotoFrame(0);
    startVideoPreload();

    if (window.gsap && window.ScrollTrigger) {
      window.gsap.registerPlugin(window.ScrollTrigger);
      window.gsap.to(scrubProxy, {
        progress: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroZone,
          start: 'top 66px',
          end: 'bottom bottom',
          scrub: 0.32,
          invalidateOnRefresh: true
        }
      });
    } else {
      window.addEventListener('scroll', () => {
        const startY = Math.max(0, heroZone.offsetTop - 66);
        scrubProxy.progress = Math.max(0, Math.min(1, ((window.scrollY || 0) - startY) / getTotalHeroScrollable()));
      }, { passive: true });
    }

    // Automatically glide straight into the 26 resins catalog right after the 4th moulding process completes
    let lastScrollY = window.scrollY || 0;
    let autoAdvancedToMaterials = false;
    window.addEventListener('scroll', () => {
      const currY = window.scrollY || 0;
      const scrollingDown = currY > lastScrollY;
      lastScrollY = currY;
      const matEl = document.getElementById('materials');
      if (!heroZone || !matEl) return;

      const startY = Math.max(0, heroZone.offsetTop - 66);
      const totalScroll = getTotalHeroScrollable();
      const frac = (currY - startY) / Math.max(1, totalScroll);
      const matY = Math.max(0, matEl.offsetTop - 66);

      if (frac < 0.85) {
        autoAdvancedToMaterials = false;
      } else if (scrollingDown && frac >= 0.96 && currY < matY - 24 && !autoAdvancedToMaterials) {
        autoAdvancedToMaterials = true;
        window.scrollTo({ top: matY, behavior: 'smooth' });
      }
    }, { passive: true });
  }

  initHeroScrollTrigger();
  applyShowcaseProgress(0);

  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNavDrawer = document.getElementById('mobile-nav-drawer');
  function closeMobileDrawer() {
    if (mobileNavDrawer) mobileNavDrawer.hidden = true;
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
  if (mobileMenuBtn && mobileNavDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = mobileNavDrawer.hidden;
      mobileNavDrawer.hidden = !open;
      mobileMenuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mobileNavDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  // Process nav jump map anchored accurately below #hero-landing
  const PROCESS_JUMP_FRAC = {
    injection: 0,
    blow: INJ_SCROLL_END + 0.002,
    compression: BLOW_SCROLL_END + 0.002,
    roto: COMP_SCROLL_END + 0.002
  };

  navProcessBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      closeMobileDrawer();
      const key = btn.getAttribute('data-process-trigger');
      const frac = PROCESS_JUMP_FRAC[key];
      if (typeof frac !== 'number' || !heroZone) return;
      const sectionStart = Math.max(0, heroZone.offsetTop - 66);
      const targetY = Math.round(sectionStart + frac * getTotalHeroScrollable());
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  // Hero "Explore Processes" & "Scroll to Processes" jump cleanly to exact Frame 0 of Injection Moulding
  const exploreProcBtn = document.getElementById('btn-explore-processes');
  const scrollCueBtn = document.querySelector('.mech-scroll-cue');
  function jumpToInjectionStart(e) {
    if (e) e.preventDefault();
    if (!heroZone) return;
    const sectionStart = Math.max(0, heroZone.offsetTop - 66);
    window.scrollTo({ top: sectionStart, behavior: 'smooth' });
  }
  if (exploreProcBtn) exploreProcBtn.addEventListener('click', jumpToInjectionStart);
  if (scrollCueBtn) scrollCueBtn.addEventListener('click', jumpToInjectionStart);

  // Skip Processes button jumps cleanly straight past all 4 moulding videos to #materials
  const skipProcBtn = document.getElementById('btn-skip-processes');
  if (skipProcBtn) {
    skipProcBtn.addEventListener('click', () => {
      const matEl = document.getElementById('materials');
      if (matEl) {
        const y = Math.max(0, matEl.offsetTop - 66);
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 3. 26-GRADE SEARCHABLE CATALOG + HOVER/TOUCH-SAFE MARQUEE + ASTM TDS MODAL
  // --------------------------------------------------------------------------
  const searchInput = document.getElementById('catalog-search-input');
  const countPill = document.getElementById('catalog-count-pill');
  const cardsViewport = document.getElementById('cards-viewport');
  const cardsTrack = document.getElementById('cards-track');
  const emptyMsg = document.getElementById('empty-search-msg');
  const prevBtn = document.getElementById('cards-prev-btn');
  const nextBtn = document.getElementById('cards-next-btn');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab[data-filter]'));
  const procPills = Array.from(document.querySelectorAll('.proc-pill[data-proc-filter]'));

  const modalBackdrop = document.getElementById('polymer-modal-backdrop');
  const modalCloseBtn = document.getElementById('polymer-modal-close');
  const modalQuoteBtn = document.getElementById('btn-modal-quote-grade');
  const modalOpenTdsBtn = document.getElementById('btn-modal-open-tds');

  const tdsBackdrop = document.getElementById('datasheet-modal-backdrop');
  const tdsCloseBtn = document.getElementById('tds-modal-close');
  const tdsQuoteBtn = document.getElementById('btn-tds-quote');
  const tdsPrintBtn = document.getElementById('btn-tds-print');

  let activeCategory = 'all';
  let activeProcessFilter = 'all';
  let searchQuery = '';
  let filteredPolymers = POLYMER_CATALOG.slice();
  let isCardsPaused = false;
  let marqueeOffsetPx = 0;
  let marqueeLoopWidth = 0;
  let marqueeEnabled = false;
  const MARQUEE_SPEED_PX_SEC = 56;
  let selectedPolymer = POLYMER_CATALOG[0];

  function buildCard(poly) {
    const card = document.createElement('article');
    card.className = 'material-rect-card';
    card.setAttribute('role', 'listitem');
    const specsTxt = currentLang === 'hi' ? 'विवरण' : 'Specs';
    const tdsTxt = currentLang === 'hi' ? 'डेटाशीट' : 'TDS';
    card.innerHTML = `
      <div class="material-card-photo">
        <img src="${poly.photo}" alt="${poly.name}" loading="lazy" />
        <span class="card-code-tag">${poly.shortCode}</span>
        <span class="card-rate-tag">${poly.rate}</span>
      </div>
      <div class="material-card-body">
        <div>
          <h3 class="material-card-title">${poly.name}</h3>
          <p class="material-card-spec">${poly.grade}</p>
          <div class="material-card-density-line">
            <span>${poly.density}</span>
            <span>${poly.processes.join(' · ')}</span>
          </div>
        </div>
        <div class="material-card-actions">
          <button type="button" class="btn btn-outline-dark btn-view-spec">${specsTxt}</button>
          <button type="button" class="btn btn-primary btn-view-tds">${tdsTxt}</button>
        </div>
      </div>
    `;
    card.querySelector('.btn-view-spec').addEventListener('click', () => openPolymerModal(poly));
    card.querySelector('.btn-view-tds').addEventListener('click', () => openDatasheetModal(poly));
    return card;
  }

  function applyFilters() {
    const q = searchQuery.trim().toLowerCase();
    filteredPolymers = POLYMER_CATALOG.filter(p => {
      const catOk = activeCategory === 'all' || p.category === activeCategory;
      const procOk = activeProcessFilter === 'all' || p.processes.includes(activeProcessFilter);
      const qOk =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortCode.toLowerCase().includes(q) ||
        p.grade.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.processes.some(pr => pr.toLowerCase().includes(q));
      return catOk && procOk && qOk;
    });

    if (countPill) {
      countPill.textContent = `${filteredPolymers.length} Grade${filteredPolymers.length === 1 ? '' : 's'}`;
    }
    renderMaterialCards();
  }

  function renderMaterialCards() {
    if (!cardsTrack || !cardsViewport) return;
    cardsTrack.innerHTML = '';
    marqueeOffsetPx = 0;
    cardsTrack.style.transform = 'translate3d(0,0,0)';

    if (!filteredPolymers.length) {
      if (emptyMsg) emptyMsg.hidden = false;
      marqueeEnabled = false;
      return;
    }
    if (emptyMsg) emptyMsg.hidden = true;

    // Only run continuous marquee on wide desktop when unfiltered All (26); use crisp static grid when filtered or on mobile!
    const isUnfilteredAll = activeCategory === 'all' && activeProcessFilter === 'all' && !searchQuery.trim();
    const useMarquee = isUnfilteredAll && window.innerWidth > 900;
    marqueeEnabled = useMarquee;
    cardsViewport.classList.toggle('is-static-grid', !useMarquee);

    filteredPolymers.forEach(p => cardsTrack.appendChild(buildCard(p)));
    if (useMarquee) {
      filteredPolymers.forEach(p => {
        const clone = buildCard(p);
        clone.setAttribute('aria-hidden', 'true');
        cardsTrack.appendChild(clone);
      });
      requestAnimationFrame(() => {
        marqueeLoopWidth = cardsTrack.scrollWidth / 2;
      });
    } else {
      marqueeLoopWidth = 0;
    }
  }

  if (cardsViewport) {
    cardsViewport.addEventListener('mouseenter', () => { isCardsPaused = true; });
    cardsViewport.addEventListener('mouseleave', () => { isCardsPaused = false; });
    cardsViewport.addEventListener('focusin', () => { isCardsPaused = true; });
    cardsViewport.addEventListener('focusout', () => { isCardsPaused = false; });
    cardsViewport.addEventListener('touchstart', () => { isCardsPaused = true; }, { passive: true });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      if (marqueeEnabled && marqueeLoopWidth > 0) {
        marqueeOffsetPx = (marqueeOffsetPx - 335 + marqueeLoopWidth) % marqueeLoopWidth;
        cardsTrack.style.transform = `translate3d(${-marqueeOffsetPx}px,0,0)`;
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (marqueeEnabled && marqueeLoopWidth > 0) {
        marqueeOffsetPx = (marqueeOffsetPx + 335) % marqueeLoopWidth;
        cardsTrack.style.transform = `translate3d(${-marqueeOffsetPx}px,0,0)`;
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value || '';
      applyFilters();
    });
  }

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeCategory = tab.getAttribute('data-filter') || 'all';
      filterTabs.forEach(t => {
        const act = t === tab;
        t.classList.toggle('is-active', act);
        t.setAttribute('aria-selected', act ? 'true' : 'false');
      });
      applyFilters();
    });
  });

  procPills.forEach(pill => {
    pill.addEventListener('click', () => {
      activeProcessFilter = pill.getAttribute('data-proc-filter') || 'all';
      procPills.forEach(p => p.classList.toggle('is-active', p === pill));
      applyFilters();
    });
  });

  // --------------------------------------------------------------------------
  // 4. SPEC MODAL, FULL ASTM DATASHEET (TDS) MODAL & B2B QUOTE FORM
  // --------------------------------------------------------------------------
  function openPolymerModal(poly) {
    selectedPolymer = poly;
    if (!modalBackdrop) return;
    const setTxt = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    const img = document.getElementById('modal-polymer-img');
    if (img) { img.src = poly.photo; img.alt = poly.name; }
    setTxt('modal-polymer-rate', poly.rate);
    setTxt('modal-polymer-code', `${poly.shortCode} • ${poly.categoryLabel.toUpperCase()}`);
    setTxt('modal-polymer-name', poly.name);
    setTxt('modal-polymer-desc', poly.description);
    setTxt('modal-polymer-grade', poly.grade);
    setTxt('modal-polymer-density', poly.density);
    setTxt('modal-polymer-processes', poly.processes.join(', '));
    setTxt('modal-polymer-certs', poly.certs.join(' · '));
    modalBackdrop.hidden = false;
  }

  function closePolymerModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  function openDatasheetModal(poly) {
    selectedPolymer = poly;
    closePolymerModal();
    if (!tdsBackdrop) return;
    const codeEl = document.getElementById('tds-modal-code');
    const titleEl = document.getElementById('tds-modal-title');
    const descEl = document.getElementById('tds-modal-desc');
    const tbody = document.getElementById('tds-table-body');
    const certsRow = document.getElementById('tds-modal-certs');

    if (codeEl) codeEl.textContent = `TECHNICAL DATASHEET • ${poly.shortCode} (${poly.categoryLabel.toUpperCase()})`;
    if (titleEl) titleEl.textContent = poly.name;
    if (descEl) descEl.textContent = poly.description;
    if (tbody) {
      const rows = [
        ['Commercial Grade Spec', poly.grade, 'Plastic QC Spec'],
        ['Specific Gravity / Density', poly.density, 'ASTM D792 / ISO 1183'],
        ['Melt Flow / Durometer', poly.mfi, poly.category === 'elastomer' ? 'ASTM D2240' : 'ASTM D1238'],
        ['Tensile Strength (Yield/Break)', poly.tensile, poly.category === 'elastomer' ? 'ASTM D412' : 'ASTM D638'],
        ['Thermal Service / HDT (1.8 MPa)', poly.hdt, 'ASTM D648 / UL746B'],
        ['Processing Melt / Cure Window', poly.temp, 'Shop-Floor SOP'],
        ['Pre-Drying Schedule', poly.drying, 'Karl Fischer <0.05%'],
        ['Recommended Tooling / Mold Temp', poly.moldTemp, 'Tooling Engineering'],
        ['Compatible Moulding Lines', `${poly.processes.join(', ')} Moulding`, 'Production Validated'],
        ['Indicative Ex-Works Reference', poly.rate, '25 kg Bag / MT Bulk']
      ];
      tbody.innerHTML = rows.map(r => `<tr><td>${r[0]}</td><td><strong>${r[1]}</strong></td><td>${r[2]}</td></tr>`).join('');
    }
    if (certsRow) {
      certsRow.innerHTML = poly.certs.map(c => `<span class="tds-cert-pill">${c}</span>`).join('');
    }
    tdsBackdrop.hidden = false;
  }

  function closeDatasheetModal() {
    if (tdsBackdrop) tdsBackdrop.hidden = true;
  }

  function jumpToQuoteForSelected() {
    closePolymerModal();
    closeDatasheetModal();
    const sel = document.getElementById('rfq-polymer');
    if (sel && selectedPolymer) sel.value = selectedPolymer.name;
    const qSec = document.getElementById('quote-form');
    if (qSec) qSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closePolymerModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', e => { if (e.target === modalBackdrop) closePolymerModal(); });
  if (modalQuoteBtn) modalQuoteBtn.addEventListener('click', jumpToQuoteForSelected);
  if (modalOpenTdsBtn) modalOpenTdsBtn.addEventListener('click', () => openDatasheetModal(selectedPolymer));

  if (tdsCloseBtn) tdsCloseBtn.addEventListener('click', closeDatasheetModal);
  if (tdsBackdrop) tdsBackdrop.addEventListener('click', e => { if (e.target === tdsBackdrop) closeDatasheetModal(); });
  if (tdsQuoteBtn) tdsQuoteBtn.addEventListener('click', jumpToQuoteForSelected);
  if (tdsPrintBtn) tdsPrintBtn.addEventListener('click', () => window.print());

  const rfqForm = document.getElementById('rfq-form');
  const rfqPolymerSelect = document.getElementById('rfq-polymer');
  const rfqError = document.getElementById('rfq-error');
  const rfqSubmitBtn = document.getElementById('rfq-submit-btn');
  const rfqSuccessPanel = document.getElementById('rfq-success-panel');
  const rfqRefId = document.getElementById('rfq-ref-id');
  const rfqSuccessSummary = document.getElementById('rfq-success-summary');
  const rfqResetBtn = document.getElementById('rfq-reset-btn');

  function populatePolymerSelect() {
    if (!rfqPolymerSelect) return;
    rfqPolymerSelect.innerHTML =
      '<option value="">Select polymer or elastomer grade...</option>' +
      POLYMER_CATALOG.map(p => `<option value="${p.name}">${p.shortCode} — ${p.name} (${p.rate})</option>`).join('');
  }

  if (rfqForm) {
    rfqForm.addEventListener('submit', async e => {
      e.preventDefault();
      if (rfqError) rfqError.hidden = true;
      const name = document.getElementById('rfq-name')?.value.trim() || '';
      const company = document.getElementById('rfq-company')?.value.trim() || '';
      const contact = document.getElementById('rfq-contact')?.value.trim() || '';
      const quantity = document.getElementById('rfq-quantity')?.value || '2 MT – 10 MT';
      const polymer = rfqPolymerSelect?.value || '';
      const notes = document.getElementById('rfq-notes')?.value.trim() || '';

      const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      const isPhone = /^[+\d][\d\s\-()]{7,18}$/.test(contact);

      if (!name || !contact || !polymer) {
        if (rfqError) {
          rfqError.textContent = 'Please provide your name, email or phone number, and material grade.';
          rfqError.hidden = false;
        }
        return;
      }
      if (!isEmail && !isPhone) {
        if (rfqError) {
          rfqError.textContent = 'Please enter a valid business email address or phone number.';
          rfqError.hidden = false;
        }
        return;
      }

      if (rfqSubmitBtn) { rfqSubmitBtn.disabled = true; rfqSubmitBtn.textContent = 'Submitting...'; }
      try {
        const res = await fetch('/api/enquiry', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, company, contact, quantity, polymer, notes })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Submission error');
        if (rfqRefId) rfqRefId.textContent = data.referenceId || 'PLS-2026';
        if (rfqSuccessSummary) {
          const followUp = isEmail ? `Quotation & COA/TDS sent to ${contact}.` : `Technical sales will reach you on ${contact}.`;
          rfqSuccessSummary.textContent = `Logged ${quantity} of ${polymer} for ${name}. ${followUp}`;
        }
        rfqForm.hidden = true;
        if (rfqSuccessPanel) rfqSuccessPanel.hidden = false;
      } catch (err) {
        if (rfqError) { rfqError.textContent = err.message; rfqError.hidden = false; }
      } finally {
        if (rfqSubmitBtn) { rfqSubmitBtn.disabled = false; rfqSubmitBtn.textContent = 'Submit Quote Request'; }
      }
    });
  }
  if (rfqResetBtn && rfqForm && rfqSuccessPanel) {
    rfqResetBtn.addEventListener('click', () => { rfqForm.reset(); rfqSuccessPanel.hidden = true; rfqForm.hidden = false; });
  }

  // --------------------------------------------------------------------------
  // 5. RELIABLE SCROLL REVEAL, CERTIFICATES MODAL & TECHNICAL DESK CHATBOT
  // --------------------------------------------------------------------------
  const legalBackdrop = document.getElementById('legal-modal-backdrop');
  const legalTitle = document.getElementById('legal-modal-title');
  const legalBody = document.getElementById('legal-modal-body');
  const legalClose = document.getElementById('legal-modal-close');

  const LEGAL_DOCS = {
    privacy: { title: 'Privacy Policy — Plastic', html: '<p>Submitted technical specifications and B2B RFQ details are used exclusively to issue quotations, batch Certificates of Analysis (COA), and Technical Datasheets (TDS). Contact <strong>sales@plasticpolymers.com</strong>.</p>' },
    terms: { title: 'Terms of Supply — Plastic', html: '<p>Published per-kg rates represent indicative ex-works Chennai reference pricing for standard natural grades. Every commercial dispatch ships with signed batch QC test reports from Plot 42, SIPCOT Industrial Corridor, Chennai.</p>' }
  };

  document.querySelectorAll('[data-legal-modal]').forEach(btn => {
    btn.addEventListener('click', () => {
      const doc = LEGAL_DOCS[btn.getAttribute('data-legal-modal')];
      if (!doc || !legalBackdrop) return;
      if (legalTitle) legalTitle.textContent = doc.title;
      if (legalBody) legalBody.innerHTML = doc.html;
      legalBackdrop.hidden = false;
    });
  });
  if (legalClose && legalBackdrop) {
    legalClose.addEventListener('click', () => { legalBackdrop.hidden = true; });
    legalBackdrop.addEventListener('click', e => { if (e.target === legalBackdrop) legalBackdrop.hidden = true; });
  }

  document.querySelectorAll('.cert-plaque').forEach(plaque => {
    plaque.addEventListener('click', () => {
      if (!legalBackdrop || !legalTitle || !legalBody) return;
      const std = plaque.querySelector('.cert-standard')?.textContent || 'Certificate';
      const reg = plaque.querySelector('.cert-reg-no')?.textContent || '';
      const scope = plaque.querySelector('h3')?.textContent || '';
      const desc = plaque.querySelector('p')?.textContent || '';
      const auditor = plaque.querySelector('.cert-plaque-footer strong')?.textContent || '';
      const valid = plaque.querySelector('.cert-valid')?.textContent || '';
      legalTitle.textContent = `${std} — Compliance Verification`;
      legalBody.innerHTML = `
        <table class="tds-spec-table" style="margin-bottom:12px">
          <tbody>
            <tr><td>Registered Facility</td><td><strong>Plastic — Plot 42, SIPCOT Industrial Corridor, Chennai</strong></td></tr>
            <tr><td>Certificate / Report ID</td><td><strong>${reg}</strong></td></tr>
            <tr><td>Audit / Testing Body</td><td><strong>${auditor}</strong></td></tr>
            <tr><td>Validity Status</td><td><strong>${valid}</strong></td></tr>
            <tr><td>Certified Scope</td><td><strong>${scope}</strong></td></tr>
          </tbody>
        </table>
        <p>${desc} Signed lot-specific COA &amp; compliance declarations accompany every shipment.</p>
      `;
      legalBackdrop.hidden = false;
    });
  });

  function initRevealAndSpotlight() {
    const els = Array.from(document.querySelectorAll('.reveal-card'));
    if ('IntersectionObserver' in window && els.length) {
      const obs = new IntersectionObserver(
        entries => {
          entries.forEach(en => {
            if (en.isIntersecting) {
              // Reveal all sibling cards in the same grid together so zero single-card holes ever occur!
              const parentGrid = en.target.parentElement;
              if (parentGrid) {
                parentGrid.querySelectorAll('.reveal-card').forEach(sib => {
                  sib.classList.add('is-revealed');
                  obs.unobserve(sib);
                });
              } else {
                en.target.classList.add('is-revealed');
                obs.unobserve(en.target);
              }
            }
          });
        },
        { threshold: 0.04, rootMargin: '60px 0px' }
      );
      els.forEach(el => obs.observe(el));
    } else {
      els.forEach(el => el.classList.add('is-revealed'));
    }

    document.querySelectorAll('.industry-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        if (!card.classList.contains('is-revealed')) card.classList.add('is-revealed');
        const r = card.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
        card.style.transform = `perspective(700px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // Technical Desk Chatbot
  const chatLauncher = document.getElementById('chatbot-launcher');
  const chatWindow = document.getElementById('chatbot-window');
  const chatClose = document.getElementById('chatbot-close-btn');
  const chatMessages = document.getElementById('chatbot-messages');
  const chatForm = document.getElementById('chatbot-form');
  const chatInput = document.getElementById('chatbot-input');
  let chatInit = false;

  function appendChat(role, text) {
    if (!chatMessages) return;
    const b = document.createElement('div');
    b.className = `chat-bubble ${role}`;
    b.textContent = text;
    chatMessages.appendChild(b);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function toggleChat() {
    if (!chatWindow || !chatLauncher) return;
    const open = chatWindow.hidden;
    chatWindow.hidden = !open;
    chatLauncher.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open && !chatInit) {
      chatInit = true;
      appendChat('bot', 'Welcome to Plastic Technical Desk. Ask about Injection, Blow, Compression, Roto Moulding or any of our 26 polymer & elastomer grades.');
    }
    if (open && chatInput) chatInput.focus();
  }

  async function sendChat(q) {
    const clean = String(q || '').trim();
    if (!clean) return;
    appendChat('user', clean);
    if (chatInput) chatInput.value = '';
    try {
      const res = await fetch('/api/chatbot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean, polymerId: selectedPolymer.id })
      });
      const data = await res.json();
      appendChat('bot', (data.reply || 'Contact sales@plasticpolymers.com or +91 44 4812 9400.').replace(/\*\*/g, ''));
    } catch (_) {
      appendChat('bot', 'Reach Plastic Technical Sales at +91 44 4812 9400 or sales@plasticpolymers.com.');
    }
  }

  if (chatLauncher) chatLauncher.addEventListener('click', toggleChat);
  if (chatClose) chatClose.addEventListener('click', toggleChat);
  if (chatForm) chatForm.addEventListener('submit', e => { e.preventDefault(); sendChat(chatInput?.value); });
  document.querySelectorAll('.chat-quick-chip').forEach(c => c.addEventListener('click', () => sendChat(c.getAttribute('data-quick-query'))));

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (tdsBackdrop && !tdsBackdrop.hidden) closeDatasheetModal();
      else if (modalBackdrop && !modalBackdrop.hidden) closePolymerModal();
      else if (legalBackdrop && !legalBackdrop.hidden) legalBackdrop.hidden = true;
      else if (chatWindow && !chatWindow.hidden) toggleChat();
    }
  });

  // 60fps Continuous Master Loop: Silky Interpolated Scroll Frames + Catalog Marquee
  let lastTs = performance.now();
  let visualProgress = 0;
  function tick(now) {
    const dtMs = Math.min(60, Math.max(4, now - lastTs));
    const dtSec = dtMs / 1000;
    lastTs = now;

    const targetP = scrubProxy.progress || 0;
    const diff = targetP - visualProgress;
    if (Math.abs(diff) < 0.0004) visualProgress = targetP;
    else visualProgress += diff * Math.min(1, dtSec * 12);

    applyShowcaseProgress(visualProgress);

    const modalsClosed = (!modalBackdrop || modalBackdrop.hidden) && (!tdsBackdrop || tdsBackdrop.hidden);
    if (marqueeEnabled && marqueeLoopWidth > 0 && !isCardsPaused && modalsClosed && cardsTrack) {
      marqueeOffsetPx = (marqueeOffsetPx + MARQUEE_SPEED_PX_SEC * dtSec) % marqueeLoopWidth;
      cardsTrack.style.transform = `translate3d(${-marqueeOffsetPx}px,0,0)`;
    }
    requestAnimationFrame(tick);
  }

  let lastIsMobile = window.innerWidth <= 900;
  window.addEventListener('resize', () => {
    resizeInjCanvas();
    renderInjAt(currentProgressSnap);
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    const nowMobile = window.innerWidth <= 900;
    if (nowMobile !== lastIsMobile) {
      lastIsMobile = nowMobile;
      renderMaterialCards();
    } else if (marqueeEnabled && cardsTrack) {
      marqueeLoopWidth = cardsTrack.scrollWidth / 2;
    }
    if (window.innerWidth > 1140) closeMobileDrawer();
  }, { passive: true });

  // --------------------------------------------------------------------------
  // 6. DARK / LIGHT THEME TOGGLE, EN / HINDI I18N & LIVE ADMIN CATALOG SYNC
  // --------------------------------------------------------------------------
  const UI_STRINGS = {
    en: {
      'brand.sub': 'Polymers & Elastomers',
      'nav.home': 'Home',
      'nav.injection': 'Injection',
      'nav.blow': 'Blow',
      'nav.compression': 'Compression',
      'nav.roto': 'Roto',
      'nav.grades': 'Grades',
      'nav.about': 'About',
      'nav.contact': 'Contact Us',
      'nav.certifications': 'Certifications',
      'nav.quote': 'Request Quote',
      'mnav.injection': '01 Injection Moulding',
      'mnav.blow': '02 Blow Moulding',
      'mnav.compression': '03 Compression Moulding',
      'mnav.roto': '04 Roto Moulding',
      'mnav.grades': 'Polymer & Elastomer Grades',
      'hero.kicker': 'Injection Moulding & Polymer Engineering',
      'hero.title1': 'Precision Moulding,',
      'hero.title2': 'Engineered in Motion.',
      'hero.lead': 'Injection, Blow, Compression & Rotational moulding lines powered by certified engineering polymers and industrial elastomers.',
      'hero.explore': 'Explore Processes',
      'hero.grades': 'Resin Grades',
      'hero.scroll': 'Scroll to Processes',
      'skip.btn': 'Skip Processes',
      'mat.kicker': 'Resin & Rubber Index',
      'mat.heading': 'Polymer & Elastomer Grades',
      'mat.search': 'Search',
      'mat.empty': 'No matching polymer or elastomer grade found. Try searching PP, LLDPE, EPDM, or Roto.',
      'filter.all': 'All',
      'filter.commodity': 'Commodity',
      'filter.engineering': 'Engineering',
      'filter.highperf': 'High-Perf',
      'filter.elastomer': 'Elastomers',
      'proc.all': 'All Processes',
      'ind.kicker': 'Sector Applications',
      'ind.heading': 'Industries Powered by Plastic',
      'ind.lead': 'Engineered flow indices, thermal ratings, and cured elastomer compounds.',
      'ind.c1t': 'Automotive & EV',
      'ind.c1d': 'Precision gears, connectors, battery seals & structural under-hood parts.',
      'ind.c2t': 'Blow & Rigid Packaging',
      'ind.c2d': 'FDA food containers, PET preforms, chemical drums & closures.',
      'ind.c3t': 'Industrial Seals & Rubber',
      'ind.c3d': 'Compression-molded oil, steam & chemical-resistant O-rings and gaskets.',
      'ind.c4t': 'Roto Tanks & Infrastructure',
      'ind.c4d': 'Seamless rotational-molded water tanks, pressure pipes & industrial silos.',
      'ind.c5t': 'Electrical & Aerospace',
      'ind.c5d': 'UL94-V0 switchgear enclosures, high-temp PEEK & PTFE insulators.',
      'ind.c6t': 'Medical & Cleanroom',
      'ind.c6d': 'Autoclavable optical PC, virgin PP housings & biocompatible silicone.',
      'cert.kicker': 'Audited Global Standards',
      'cert.heading': 'Official Certificates',
      'lab.kicker': 'In-House Lab',
      'lab.title': 'Batch Release QC',
      'lab.cta': 'Request Sample + COA',
      'rfq.kicker': 'Direct Technical Desk',
      'rfq.heading': 'Request Quote or Trial Sample',
      'rfq.lead': '25 kg trial bags to 25 MT full truckloads with signed COA & TDS.',
      'rfq.sales': 'Sales Desk',
      'rfq.email': 'Email',
      'rfq.plant': 'Plant',
      'rfq.name': 'Full Name',
      'rfq.company': 'Company',
      'rfq.contact': 'Email or Phone',
      'rfq.volume': 'Volume / MOQ',
      'rfq.grade': 'Polymer or Elastomer Grade',
      'rfq.notes': 'Process & Spec Notes',
      'rfq.submit': 'Submit Quote Request',
      'rfq.logged': 'Enquiry Logged',
      'rfq.received': 'Quote Request Received',
      'rfq.another': 'Submit Another Request',
      'footer.tagline': 'Real-time engineered thermoplastic polymers, high-performance resins & elastomer compounds.',
      'footer.processes': 'Moulding Processes',
      'footer.inj': 'Injection Moulding',
      'footer.blow': 'Blow Moulding',
      'footer.comp': 'Compression Moulding',
      'footer.roto': 'Roto Moulding',
      'footer.contact': 'Contact',
      'footer.rights': 'All rights reserved.',
      'footer.privacy': 'Privacy',
      'footer.terms': 'Terms',
      'footer.admin': 'Admin Console',
      'footer.adminShort': 'Admin',
      'chat.title': 'Plastic Technical Desk',
      'chat.sub': 'Polymers • 4 Moulding Lines',
      'chat.rubber': 'Rubber',
      'chat.placeholder': 'Ask about PP, LLDPE, PEEK, EPDM...'
    },
    hi: {
      'brand.sub': 'पॉलिमर और इलास्टोमर',
      'nav.home': 'होम',
      'nav.injection': 'इंजेक्शन',
      'nav.blow': 'ब्लो',
      'nav.compression': 'कम्प्रेशन',
      'nav.roto': 'रोटो',
      'nav.grades': 'ग्रेड्स',
      'nav.about': 'हमारे बारे में',
      'nav.contact': 'संपर्क करें',
      'nav.certifications': 'प्रमाणपत्र',
      'nav.quote': 'कोट अनुरोध',
      'mnav.injection': '01 इंजेक्शन मोल्डिंग',
      'mnav.blow': '02 ब्लो मोल्डिंग',
      'mnav.compression': '03 कम्प्रेशन मोल्डिंग',
      'mnav.roto': '04 रोटो मोल्डिंग',
      'mnav.grades': 'पॉलिमर और इलास्टोमर ग्रेड्स',
      'hero.kicker': 'इंजेक्शन मोल्डिंग और पॉलिमर इंजीनियरिंग',
      'hero.title1': 'सटीक मोल्डिंग,',
      'hero.title2': 'गति में इंजीनियरिंग।',
      'hero.lead': 'प्रमाणित इंजीनियरिंग पॉलिमर और औद्योगिक इलास्टोमर से संचालित इंजेक्शन, ब्लो, कम्प्रेशन और रोटेशनल मोल्डिंग लाइनें।',
      'hero.explore': 'प्रक्रियाएं देखें',
      'hero.grades': 'रेज़िन ग्रेड्स',
      'hero.scroll': 'प्रक्रियाओं तक स्क्रॉल करें',
      'skip.btn': 'प्रक्रिया छोड़ें',
      'mat.kicker': 'रेज़िन और रबर सूचकांक',
      'mat.heading': 'पॉलिमर और इलास्टोमर ग्रेड्स',
      'mat.search': 'खोजें',
      'mat.empty': 'कोई मेल खाने वाला ग्रेड नहीं मिला। PP, LLDPE, EPDM या Roto खोजें।',
      'filter.all': 'सभी',
      'filter.commodity': 'कमोडिटी',
      'filter.engineering': 'इंजीनियरिंग',
      'filter.highperf': 'हाई-परफॉर्मेंस',
      'filter.elastomer': 'इलास्टोमर',
      'proc.all': 'सभी प्रक्रियाएं',
      'ind.kicker': 'औद्योगिक उपयोग',
      'ind.heading': 'प्लास्टिक से संचालित उद्योग',
      'ind.lead': 'इंजीनियर्ड फ्लो इंडेक्स, थर्मल रेटिंग और प्रमाणित इलास्टोमर कंपाउंड।',
      'ind.c1t': 'ऑटोमोटिव और ईवी',
      'ind.c1d': 'सटीक गियर, कनेक्टर, बैटरी सील और अंडर-हुड संरचनात्मक पार्ट्स।',
      'ind.c2t': 'ब्लो और कठोर पैकेजिंग',
      'ind.c2d': 'FDA फूड कंटेनर, PET प्रीफॉर्म, केमिकल ड्रम और क्लोज़र।',
      'ind.c3t': 'औद्योगिक सील और रबर',
      'ind.c3d': 'तेल, भाप और रसायन प्रतिरोधी ओ-रिंग्स और गैस्केट।',
      'ind.c4t': 'रोटो टैंक और इन्फ्रास्ट्रक्चर',
      'ind.c4d': 'सीमलेस रोटेशनल-मोल्डेड पानी टैंक, प्रेशर पाइप और औद्योगिक साइलो।',
      'ind.c5t': 'इलेक्ट्रिकल और एयरोस्पेस',
      'ind.c5d': 'UL94-V0 स्विचगियर एनक्लोज़र, उच्च-ताप PEEK और PTFE इंसुलेटर।',
      'ind.c6t': 'मेडिकल और क्लीनरूम',
      'ind.c6d': 'ऑटोक्लेवेबल ऑप्टिकल PC, वर्जिन PP हाउसिंग और सिलिकॉन।',
      'cert.kicker': 'वैश्विक गुणवत्ता मानक',
      'cert.heading': 'आधिकारिक प्रमाणपत्र',
      'lab.kicker': 'इन-हाउस लैब',
      'lab.title': 'बैच रिलीज़ गुणवत्ता जांच',
      'lab.cta': 'सैंपल + COA का अनुरोध करें',
      'rfq.kicker': 'प्रत्यक्ष तकनीकी डेस्क',
      'rfq.heading': 'कोटेशन या ट्रायल सैंपल का अनुरोध करें',
      'rfq.lead': 'हस्ताक्षरित COA और TDS के साथ 25 किग्रा ट्रायल बैग से 25 MT ट्रकलोड तक।',
      'rfq.sales': 'सेल्स डेस्क',
      'rfq.email': 'ईमेल',
      'rfq.plant': 'प्लांट',
      'rfq.name': 'पूरा नाम',
      'rfq.company': 'कंपनी',
      'rfq.contact': 'ईमेल या फोन',
      'rfq.volume': 'मात्रा / MOQ',
      'rfq.grade': 'पॉलिमर या इलास्टोमर ग्रेड',
      'rfq.notes': 'प्रक्रिया और विनिर्देश नोट्स',
      'rfq.submit': 'कोट अनुरोध भेजें',
      'rfq.logged': 'अनुरोध दर्ज',
      'rfq.received': 'कोट अनुरोध प्राप्त हुआ',
      'rfq.another': 'एक और अनुरोध भेजें',
      'footer.tagline': 'इंजीनियर्ड थर्मोप्लास्टिक पॉलिमर, हाई-परफॉर्मेंस रेज़िन और इलास्टोमर कंपाउंड।',
      'footer.processes': 'मोल्डिंग प्रक्रियाएं',
      'footer.inj': 'इंजेक्शन मोल्डिंग',
      'footer.blow': 'ब्लो मोल्डिंग',
      'footer.comp': 'कम्प्रेशन मोल्डिंग',
      'footer.roto': 'रोटो मोल्डिंग',
      'footer.contact': 'संपर्क',
      'footer.rights': 'सर्वाधिकार सुरक्षित।',
      'footer.privacy': 'गोपनीयता',
      'footer.terms': 'नियम और शर्तें',
      'footer.admin': 'एडमिन कंसोल',
      'footer.adminShort': 'एडमिन',
      'chat.title': 'प्लास्टिक तकनीकी डेस्क',
      'chat.sub': 'पॉलिमर • 4 मोल्डिंग लाइनें',
      'chat.rubber': 'रबर',
      'chat.placeholder': 'PP, LLDPE, PEEK, EPDM के बारे में पूछें...'
    }
  };

  function initThemeToggle() {
    const btn = document.getElementById('btn-theme-toggle');
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    let theme = localStorage.getItem('plasticTheme') === 'light' ? 'light' : 'dark';

    function applyTheme(next) {
      theme = next === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
      localStorage.setItem('plasticTheme', theme);
      if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#05080d');
      if (btn) btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }

    applyTheme(theme);
    if (btn) {
      btn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));
    }
  }

  function applyLanguage(lang) {
    currentLang = lang === 'hi' ? 'hi' : 'en';
    localStorage.setItem('plasticLang', currentLang);
    document.documentElement.lang = currentLang;
    const dict = UI_STRINGS[currentLang] || UI_STRINGS.en;

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    const langBtn = document.getElementById('btn-lang-toggle');
    if (langBtn) {
      langBtn.textContent = currentLang === 'en' ? 'हिंदी' : 'EN';
      langBtn.setAttribute('aria-label', currentLang === 'en' ? 'Switch language to Hindi' : 'Switch language to English');
    }

    if (lastCaptionScene) setCaptionData(lastCaptionScene, true);
    renderMaterialCards();
  }

  function initLanguageToggle() {
    const langBtn = document.getElementById('btn-lang-toggle');
    applyLanguage(currentLang);
    if (langBtn) {
      langBtn.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'hi' : 'en'));
    }
  }

  async function syncLiveCatalogRates() {
    try {
      const res = await fetch('/api/catalog', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!Array.isArray(data.catalog)) return;
      let changed = false;
      data.catalog.forEach(remote => {
        const local = POLYMER_CATALOG.find(p => p.id === remote.id);
        if (local && remote.priceStatus && local.rate !== remote.priceStatus) {
          local.rate = remote.priceStatus;
          changed = true;
        }
      });
      if (changed) {
        populatePolymerSelect();
        renderMaterialCards();
      }
    } catch (_) {
      // Offline / static fallback gracefully keeps bundled catalog
    }
  }

  initThemeToggle();
  populatePolymerSelect();
  initLanguageToggle();
  initRevealAndSpotlight();
  syncLiveCatalogRates();
  requestAnimationFrame(tick);
})();
