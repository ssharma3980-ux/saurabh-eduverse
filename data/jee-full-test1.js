/* JEE Main Full Test 1 · Original paper (2026 pattern) */
const JEE_FULL_TEST_1 = {
 "status": "Original – Saurabh Eduverse, JEE Main 2026 pattern",
 "title": "JEE Main Full Test 1 · Original paper",
 "exam": "JEE Main (Paper 1)",
 "structure": "75 questions · Physics, Chemistry, Mathematics · each 20 MCQ + 5 numerical · +4 / −1 (both sections) · 180 min.",
 "note": "Original questions on the same chapters and skills as the JEE Main 2026 (22 Jan, Shift 1) paper, written fresh by Saurabh Eduverse. Not a PYQ and not an official NTA paper. The official paper is on the NTA website: jeemain.nta.nic.in.",
 "questions": [
  {
   "id": "jf1_01",
   "section": "Physics",
   "chapter": "Ray Optics",
   "type": "MCQ",
   "q": "A thin-walled equilateral prism (A = 60°) is made of glass of refractive index √3. Its angle of minimum deviation is:",
   "o": [
    "30°",
    "60°",
    "90°",
    "45°"
   ],
   "a": 1,
   "ex": "n = sin((A + D)/2) / sin(A/2). So sin((60° + D)/2) = √3 × sin 30° = √3/2, giving (60° + D)/2 = 60° and D = 60°."
  },
  {
   "id": "jf1_02",
   "section": "Physics",
   "chapter": "Kinetic Theory",
   "type": "MCQ",
   "q": "Oxygen gas is at 27 °C. At what temperature will hydrogen molecules have the same rms speed as the oxygen molecules? (Molar masses: O₂ = 32 g/mol, H₂ = 2 g/mol)",
   "o": [
    "18.75 K",
    "300 K",
    "4800 K",
    "75 K"
   ],
   "a": 0,
   "ex": "v_rms = √(3RT/M), so T/M must be equal: T_H₂ = 300 K × 2/32 = 18.75 K."
  },
  {
   "id": "jf1_03",
   "section": "Physics",
   "chapter": "Electric Potential",
   "type": "MCQ",
   "q": "The electric field along the x-axis is E = 2x î N/C (x in metres). If the potential at x = 1 m is 10 V, the potential at x = 3 m is:",
   "o": [
    "18 V",
    "−8 V",
    "8 V",
    "2 V"
   ],
   "a": 3,
   "ex": "V(3) − V(1) = −∫₁³ 2x dx = −(9 − 1) = −8 V. So V(3) = 10 − 8 = 2 V."
  },
  {
   "id": "jf1_04",
   "section": "Physics",
   "chapter": "Electromagnetic Induction",
   "type": "MCQ",
   "q": "A rod of length 0.5 m slides on two smooth parallel rails joined by a 2 Ω resistor, in a uniform magnetic field of 0.2 T perpendicular to the plane of the rails. The force needed to keep the rod moving at a steady 4 m/s is (ignore other resistances):",
   "o": [
    "0.01 N",
    "0.04 N",
    "0.02 N",
    "0.2 N"
   ],
   "a": 2,
   "ex": "emf = Blv = 0.4 V, I = 0.2 A, magnetic force = BIl = 0.2 × 0.2 × 0.5 = 0.02 N. The applied force must balance it."
  },
  {
   "id": "jf1_05",
   "section": "Physics",
   "chapter": "Thermal Conduction",
   "type": "MCQ",
   "q": "Two rods of equal length and equal cross-section, with thermal conductivities K and 2K, are joined end to end. The free end of the K rod is kept at 100 °C and the free end of the 2K rod at 0 °C. In the steady state, the junction temperature is about:",
   "o": [
    "66.7 °C",
    "33.3 °C",
    "50 °C",
    "25 °C"
   ],
   "a": 1,
   "ex": "The same heat current flows through both: K(100 − T) = 2K(T − 0), so T = 100/3 ≈ 33.3 °C."
  },
  {
   "id": "jf1_06",
   "section": "Physics",
   "chapter": "Units and Dimensions",
   "type": "MCQ",
   "q": "Planck's constant has the same dimensions as:",
   "o": [
    "angular momentum",
    "linear momentum",
    "power",
    "energy"
   ],
   "a": 0,
   "ex": "h = E/ν has dimensions [ML²T⁻²]/[T⁻¹] = [ML²T⁻¹], the same as angular momentum (mvr)."
  },
  {
   "id": "jf1_07",
   "section": "Physics",
   "chapter": "Fluids and Surface Tension",
   "type": "MCQ",
   "q": "The excess pressure inside a soap bubble of radius 1 cm is (surface tension of soap solution = 0.03 N/m):",
   "o": [
    "6 Pa",
    "3 Pa",
    "24 Pa",
    "12 Pa"
   ],
   "a": 3,
   "ex": "A soap bubble has two surfaces, so ΔP = 4T/r = 4 × 0.03 / 0.01 = 12 Pa."
  },
  {
   "id": "jf1_08",
   "section": "Physics",
   "chapter": "Rotational Motion",
   "type": "MCQ",
   "q": "A solid sphere starts from rest and rolls without slipping down an incline through a vertical height of 1.4 m. Its speed at the bottom is (g = 10 m/s²):",
   "o": [
    "√28 m/s",
    "√14 m/s",
    "√20 m/s",
    "√10 m/s"
   ],
   "a": 2,
   "ex": "mgh = ½mv²(1 + 2/5), so v = √(10gh/7) = √(10 × 10 × 1.4 / 7) = √20 m/s."
  },
  {
   "id": "jf1_09",
   "section": "Physics",
   "chapter": "Electrostatics",
   "type": "MCQ",
   "q": "Two point charges repel with a force F. If each charge is doubled and the distance between them is halved, the force becomes:",
   "o": [
    "4F",
    "16F",
    "8F",
    "F"
   ],
   "a": 1,
   "ex": "F ∝ q₁q₂/r². Doubling both charges multiplies F by 4, and halving r multiplies it by 4 again: 16F."
  },
  {
   "id": "jf1_10",
   "section": "Physics",
   "chapter": "Projectile Motion",
   "type": "MCQ",
   "q": "A ball thrown at 45° to the horizontal has a horizontal range R on level ground. Its maximum height is:",
   "o": [
    "R/4",
    "R/2",
    "R",
    "R/8"
   ],
   "a": 0,
   "ex": "At 45°, R = u²/g and H = u² sin²45°/(2g) = u²/(4g) = R/4."
  },
  {
   "id": "jf1_11",
   "section": "Physics",
   "chapter": "Gravitation",
   "type": "MCQ",
   "q": "A planet has the same mean density as the Earth but twice its radius. The escape speed from its surface, in terms of the Earth's escape speed vₑ, is:",
   "o": [
    "vₑ/2",
    "√2 vₑ",
    "4vₑ",
    "2vₑ"
   ],
   "a": 3,
   "ex": "vₑ = √(2GM/R) and M ∝ ρR³, so vₑ ∝ R√ρ. Twice the radius at the same density gives 2vₑ."
  },
  {
   "id": "jf1_12",
   "section": "Physics",
   "chapter": "Semiconductors",
   "type": "MCQ",
   "q": "A logic gate gives output 0 only when both inputs are 1, and output 1 for every other input combination. The gate is:",
   "o": [
    "AND",
    "NOR",
    "NAND",
    "XOR"
   ],
   "a": 2,
   "ex": "That truth table (11 → 0, otherwise 1) is the NOT of AND, which is NAND."
  },
  {
   "id": "jf1_13",
   "section": "Physics",
   "chapter": "Moving Charges and Magnetism",
   "type": "MCQ",
   "q": "A proton and an alpha particle with the same kinetic energy move at right angles to the same uniform magnetic field. The ratio of the radius of the proton's path to that of the alpha particle is:",
   "o": [
    "1 : 2",
    "1 : 1",
    "2 : 1",
    "1 : 4"
   ],
   "a": 1,
   "ex": "r = √(2mK)/(qB). For the alpha particle m is 4 times and q is 2 times that of the proton, so √4/2 = 1: the radii are equal."
  },
  {
   "id": "jf1_14",
   "section": "Physics",
   "chapter": "Thermodynamics",
   "type": "MCQ",
   "q": "Two moles of an ideal gas expand isothermally and reversibly at 300 K from 10 L to 20 L. The work done by the gas is about (R = 8.314 J mol⁻¹ K⁻¹, ln 2 = 0.693):",
   "o": [
    "3.46 kJ",
    "1.73 kJ",
    "6.92 kJ",
    "4.99 kJ"
   ],
   "a": 0,
   "ex": "W = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × 0.693 ≈ 3458 J ≈ 3.46 kJ."
  },
  {
   "id": "jf1_15",
   "section": "Physics",
   "chapter": "Nuclear Physics",
   "type": "MCQ",
   "q": "The mass defect of a nucleus is 0.02 u. Its binding energy is about (1 u = 931 MeV/c²):",
   "o": [
    "9.31 MeV",
    "1.86 MeV",
    "931 MeV",
    "18.6 MeV"
   ],
   "a": 3,
   "ex": "BE = Δm × 931 MeV/u = 0.02 × 931 ≈ 18.6 MeV."
  },
  {
   "id": "jf1_16",
   "section": "Physics",
   "chapter": "Electric Field",
   "type": "MCQ",
   "q": "A very long straight wire carries a uniform charge of 2 μC per metre. The electric field 18 cm from the wire is (1/4πε₀ = 9 × 10⁹ N m² C⁻²):",
   "o": [
    "4 × 10⁵ N/C",
    "1 × 10⁵ N/C",
    "2 × 10⁵ N/C",
    "2 × 10⁴ N/C"
   ],
   "a": 2,
   "ex": "E = λ/(2πε₀r) = 2 × 9 × 10⁹ × 2 × 10⁻⁶ / 0.18 = 2 × 10⁵ N/C."
  },
  {
   "id": "jf1_17",
   "section": "Physics",
   "chapter": "Atoms (Rutherford Scattering)",
   "type": "MCQ",
   "q": "In a Rutherford scattering experiment, the kinetic energy of the alpha particles is doubled. The distance of closest approach to the nucleus in a head-on collision becomes:",
   "o": [
    "double",
    "half",
    "four times",
    "one quarter"
   ],
   "a": 1,
   "ex": "At closest approach, K = kZe·2e/r₀, so r₀ ∝ 1/K. Doubling K halves r₀."
  },
  {
   "id": "jf1_18",
   "section": "Physics",
   "chapter": "Gravitation",
   "type": "MCQ",
   "q": "Satellite A orbits the Earth just above its surface. Satellite B orbits at a distance of 4R from the Earth's centre (R = Earth's radius). The ratio of B's period to A's period is:",
   "o": [
    "8",
    "4",
    "16",
    "2"
   ],
   "a": 0,
   "ex": "Kepler's third law: T ∝ r^(3/2), so T_B/T_A = 4^(3/2) = 8."
  },
  {
   "id": "jf1_19",
   "section": "Physics",
   "chapter": "Current Electricity (Metre Bridge)",
   "type": "MCQ",
   "q": "In a metre bridge, an unknown resistance X is in the left gap and 6 Ω is in the right gap. The balance point is 40 cm from the left end. X is:",
   "o": [
    "6 Ω",
    "9 Ω",
    "2.4 Ω",
    "4 Ω"
   ],
   "a": 3,
   "ex": "X/6 = 40/60, so X = 4 Ω."
  },
  {
   "id": "jf1_20",
   "section": "Physics",
   "chapter": "Oscillations (SHM)",
   "type": "MCQ",
   "q": "A particle executes SHM with amplitude A and maximum speed v₀. Its speed when its displacement is A/2 is:",
   "o": [
    "v₀/√2",
    "v₀/2",
    "(√3/2) v₀",
    "(3/4) v₀"
   ],
   "a": 2,
   "ex": "v = ω√(A² − x²) = ω√(A² − A²/4) = (√3/2)ωA = (√3/2)v₀."
  },
  {
   "id": "jf1_21",
   "section": "Physics",
   "chapter": "Electromagnetic Waves",
   "type": "NVT",
   "q": "A plane electromagnetic wave travels in vacuum. The amplitude of its electric field is 60 V/m. The amplitude of its magnetic field is ____ × 10⁻⁷ T. (c = 3 × 10⁸ m/s)",
   "ans": 2,
   "ex": "B₀ = E₀/c = 60 / (3 × 10⁸) = 2 × 10⁻⁷ T."
  },
  {
   "id": "jf1_22",
   "section": "Physics",
   "chapter": "Wave Interference",
   "type": "NVT",
   "q": "Two coherent sources produce waves of intensities I and 4I at a point where they overlap. The ratio of maximum to minimum intensity in the interference pattern is ____.",
   "ans": 9,
   "ex": "Amplitudes are in the ratio 1 : 2. I_max/I_min = (2 + 1)²/(2 − 1)² = 9."
  },
  {
   "id": "jf1_23",
   "section": "Physics",
   "chapter": "Refraction at a Spherical Surface",
   "type": "NVT",
   "q": "A point object in air is 30 cm in front of a convex spherical glass surface of radius of curvature 10 cm (refractive index of glass = 1.5). The image forms inside the glass at a distance of ____ cm from the surface.",
   "ans": 90,
   "ex": "μ₂/v − μ₁/u = (μ₂ − μ₁)/R with u = −30 cm, R = +10 cm: 1.5/v + 1/30 = 0.05, so 1.5/v = 1/60 and v = 90 cm."
  },
  {
   "id": "jf1_24",
   "section": "Physics",
   "chapter": "Rotational Motion",
   "type": "NVT",
   "q": "A wheel of moment of inertia 2 kg m² spins at 10 rad/s. A constant retarding torque of 4 N m acts on it. The wheel stops after ____ s.",
   "ans": 5,
   "ex": "α = τ/I = 2 rad/s², so t = ω/α = 10/2 = 5 s."
  },
  {
   "id": "jf1_25",
   "section": "Physics",
   "chapter": "Capacitors",
   "type": "NVT",
   "q": "Three capacitors of 6 μF each are connected so that two are in series and that pair is in parallel with the third. The equivalent capacitance is ____ μF.",
   "ans": 9,
   "ex": "Two 6 μF in series give 3 μF. In parallel with 6 μF: 3 + 6 = 9 μF."
  },
  {
   "id": "jf1_26",
   "section": "Chemistry",
   "chapter": "Biomolecules",
   "type": "MCQ",
   "q": "Which of the following is a non-reducing sugar?",
   "o": [
    "Glucose",
    "Sucrose",
    "Fructose",
    "Maltose"
   ],
   "a": 1,
   "ex": "In sucrose the anomeric carbons of glucose (C1) and fructose (C2) are joined in the glycosidic bond, so it has no free hemiacetal group and does not reduce Tollens' or Fehling's reagent."
  },
  {
   "id": "jf1_27",
   "section": "Chemistry",
   "chapter": "Phenols (Kolbe's Reaction)",
   "type": "MCQ",
   "q": "Sodium phenoxide is heated with CO₂ under pressure (about 400 K, 4 to 7 atm) and the product is acidified. The main product is:",
   "o": [
    "Salicylic acid",
    "Salicylaldehyde",
    "Benzoic acid",
    "Phenyl acetate"
   ],
   "a": 0,
   "ex": "This is Kolbe's reaction: the phenoxide ion is carboxylated mainly at the ortho position, giving 2-hydroxybenzoic acid (salicylic acid) after acidification."
  },
  {
   "id": "jf1_28",
   "section": "Chemistry",
   "chapter": "Aromatic Compounds",
   "type": "MCQ",
   "q": "Which of the following species is aromatic?",
   "o": [
    "Cyclopentadienyl cation",
    "Cycloheptatriene",
    "Cyclooctatetraene (tub form)",
    "Cyclopentadienyl anion"
   ],
   "a": 3,
   "ex": "The cyclopentadienyl anion is planar, cyclic and fully conjugated with 6 π electrons, which fits Hückel's (4n + 2) rule with n = 1."
  },
  {
   "id": "jf1_29",
   "section": "Chemistry",
   "chapter": "Mole Concept",
   "type": "MCQ",
   "q": "The number of moles of oxygen atoms in 18 g of glucose (C₆H₁₂O₆, molar mass 180 g/mol) is:",
   "o": [
    "0.1",
    "6",
    "0.6",
    "1.2"
   ],
   "a": 2,
   "ex": "18 g is 0.1 mol of glucose, and each molecule has 6 O atoms: 0.1 × 6 = 0.6 mol."
  },
  {
   "id": "jf1_30",
   "section": "Chemistry",
   "chapter": "Haloarenes",
   "type": "MCQ",
   "q": "In electrophilic substitution, the chlorine atom of chlorobenzene is:",
   "o": [
    "activating and ortho/para directing",
    "deactivating and ortho/para directing",
    "deactivating and meta directing",
    "activating and meta directing"
   ],
   "a": 1,
   "ex": "Chlorine withdraws electrons by its −I effect (so it deactivates the ring) but donates by resonance (+R) to the ortho and para positions, so it directs ortho/para."
  },
  {
   "id": "jf1_31",
   "section": "Chemistry",
   "chapter": "p-Block Elements",
   "type": "MCQ",
   "q": "Among the hydrides of group 15 (NH₃, PH₃, AsH₃, SbH₃, BiH₃), the strongest reducing agent is:",
   "o": [
    "BiH₃",
    "PH₃",
    "SbH₃",
    "NH₃"
   ],
   "a": 0,
   "ex": "Down the group the E–H bond gets weaker, so thermal stability falls and reducing character rises. BiH₃ is the strongest reducing agent."
  },
  {
   "id": "jf1_32",
   "section": "Chemistry",
   "chapter": "Atomic Structure",
   "type": "MCQ",
   "q": "The number of radial nodes in a 3p orbital is:",
   "o": [
    "0",
    "1",
    "2",
    "3"
   ],
   "a": 1,
   "ex": "Radial nodes = n − l − 1 = 3 − 1 − 1 = 1."
  },
  {
   "id": "jf1_33",
   "section": "Chemistry",
   "chapter": "SN1 Reactivity",
   "type": "MCQ",
   "q": "Which alkyl bromide reacts fastest by the SN1 mechanism?",
   "o": [
    "CH₃Br",
    "CH₃CH₂Br",
    "(CH₃)₃CBr",
    "(CH₃)₂CHBr"
   ],
   "a": 2,
   "ex": "SN1 goes through a carbocation. The tertiary carbocation from (CH₃)₃CBr is the most stable, so it reacts fastest."
  },
  {
   "id": "jf1_34",
   "section": "Chemistry",
   "chapter": "Coordination Compounds",
   "type": "MCQ",
   "q": "The spin-only magnetic moment of [Fe(CN)₆]³⁻ is about:",
   "o": [
    "5.92 BM",
    "1.73 BM",
    "3.87 BM",
    "0 BM"
   ],
   "a": 1,
   "ex": "Fe³⁺ is d⁵. CN⁻ is a strong-field ligand, so the complex is low spin (t₂g⁵) with 1 unpaired electron: μ = √(1 × 3) ≈ 1.73 BM."
  },
  {
   "id": "jf1_35",
   "section": "Chemistry",
   "chapter": "Chemical Kinetics",
   "type": "MCQ",
   "q": "A first-order reaction has a half-life of 30 minutes. The time needed for 75% of the reactant to react is:",
   "o": [
    "60 min",
    "90 min",
    "120 min",
    "45 min"
   ],
   "a": 0,
   "ex": "75% reacted means 25% left, which is two half-lives: 2 × 30 = 60 min."
  },
  {
   "id": "jf1_36",
   "section": "Chemistry",
   "chapter": "p-Block (Nitrogen)",
   "type": "MCQ",
   "q": "In the brown ring test for nitrate ions, the brown ring is due to:",
   "o": [
    "[Fe(NO)₂]²⁺",
    "[Fe(H₂O)₆]³⁺",
    "Fe₂(SO₄)₃",
    "[Fe(H₂O)₅(NO)]²⁺"
   ],
   "a": 3,
   "ex": "NO formed by reducing the nitrate binds to Fe²⁺, giving the brown complex [Fe(H₂O)₅(NO)]²⁺."
  },
  {
   "id": "jf1_37",
   "section": "Chemistry",
   "chapter": "Solutions (Henry's Law)",
   "type": "MCQ",
   "q": "Henry's law constants (K_H) of four gases in water at the same temperature are: He 144.97 kbar, H₂ 69.16 kbar, N₂ 76.48 kbar, O₂ 34.86 kbar. Which gas is the least soluble?",
   "o": [
    "O₂",
    "N₂",
    "He",
    "H₂"
   ],
   "a": 2,
   "ex": "p = K_H·x, so at the same partial pressure the mole fraction dissolved is x = p/K_H. The largest K_H (He) gives the smallest solubility."
  },
  {
   "id": "jf1_38",
   "section": "Chemistry",
   "chapter": "Carbonyl Compounds",
   "type": "MCQ",
   "q": "Which of the following does NOT give a silver mirror with Tollens' reagent?",
   "o": [
    "Methanal",
    "Propanone",
    "Benzaldehyde",
    "Ethanal"
   ],
   "a": 1,
   "ex": "Tollens' reagent oxidises aldehydes, which have a C–H on the carbonyl carbon. Propanone is a ketone with no such hydrogen, so it gives no silver mirror."
  },
  {
   "id": "jf1_39",
   "section": "Chemistry",
   "chapter": "Solutions (Henry's Law)",
   "type": "MCQ",
   "q": "For N₂ in water, K_H = 76.48 kbar at 298 K. If the partial pressure of N₂ over the water is 0.7648 bar, the mole fraction of N₂ dissolved is:",
   "o": [
    "1 × 10⁻⁵",
    "1 × 10⁻⁴",
    "1 × 10⁻³",
    "1 × 10⁻⁶"
   ],
   "a": 0,
   "ex": "x = p/K_H = 0.7648 bar / 76 480 bar = 1 × 10⁻⁵."
  },
  {
   "id": "jf1_40",
   "section": "Chemistry",
   "chapter": "Nucleophilicity",
   "type": "MCQ",
   "q": "In a polar protic solvent such as water, the strongest nucleophile among the halide ions is:",
   "o": [
    "F⁻",
    "Cl⁻",
    "Br⁻",
    "I⁻"
   ],
   "a": 3,
   "ex": "Small ions like F⁻ are strongly solvated by hydrogen bonding, which blocks them. The large, polarisable I⁻ is least solvated and is the best nucleophile in protic solvents."
  },
  {
   "id": "jf1_41",
   "section": "Chemistry",
   "chapter": "Chemical Bonding",
   "type": "MCQ",
   "q": "The bond order of the superoxide ion, O₂⁻, is:",
   "o": [
    "1",
    "1.5",
    "2",
    "2.5"
   ],
   "a": 1,
   "ex": "O₂⁻ has 17 electrons: 10 in bonding and 7 in antibonding molecular orbitals. Bond order = (10 − 7)/2 = 1.5."
  },
  {
   "id": "jf1_42",
   "section": "Chemistry",
   "chapter": "d-Block (Copper)",
   "type": "MCQ",
   "q": "Cu⁺ is unstable in aqueous solution because it:",
   "o": [
    "is oxidised by water to Cu³⁺",
    "disproportionates into Cu²⁺ and Cu, as Cu²⁺(aq) has a much higher hydration enthalpy",
    "forms a stable hydride",
    "is reduced by water to Cu only"
   ],
   "a": 1,
   "ex": "2Cu⁺(aq) → Cu²⁺(aq) + Cu(s). The much more negative hydration enthalpy of the smaller, more highly charged Cu²⁺ more than makes up for the second ionisation enthalpy."
  },
  {
   "id": "jf1_43",
   "section": "Chemistry",
   "chapter": "Thermodynamics",
   "type": "MCQ",
   "q": "A process is spontaneous at every temperature when:",
   "o": [
    "ΔH < 0 and ΔS > 0",
    "ΔH < 0 and ΔS < 0",
    "ΔH > 0 and ΔS < 0",
    "ΔH > 0 and ΔS > 0"
   ],
   "a": 0,
   "ex": "ΔG = ΔH − TΔS. With ΔH negative and ΔS positive, ΔG is negative at every temperature."
  },
  {
   "id": "jf1_44",
   "section": "Chemistry",
   "chapter": "Amines (Hofmann Bromamide)",
   "type": "MCQ",
   "q": "Propanamide (CH₃CH₂CONH₂) is treated with Br₂ and aqueous NaOH. The amine formed is:",
   "o": [
    "Propan-1-amine",
    "Propan-2-amine",
    "Methanamine",
    "Ethanamine"
   ],
   "a": 3,
   "ex": "The Hofmann bromamide reaction removes the carbonyl carbon: RCONH₂ → RNH₂. With R = C₂H₅, the product is ethanamine, one carbon shorter."
  },
  {
   "id": "jf1_45",
   "section": "Chemistry",
   "chapter": "Chemical Bonding (Formal Charge)",
   "type": "MCQ",
   "q": "In the most stable Lewis structure of ozone (O₃), the formal charge on the central oxygen atom is:",
   "o": [
    "0",
    "−1",
    "+1",
    "+2"
   ],
   "a": 2,
   "ex": "The central O has 6 valence electrons, 1 lone pair (2 electrons) and 3 bonds (6 shared, counted as 3). FC = 6 − 2 − 3 = +1."
  },
  {
   "id": "jf1_46",
   "section": "Chemistry",
   "chapter": "Quantitative Analysis",
   "type": "NVT",
   "q": "In a Carius estimation, 0.15 g of an organic compound gave 0.12 g of AgBr. The percentage of bromine in the compound, to the nearest integer, is ____. (Molar mass of AgBr = 188 g/mol, Br = 80)",
   "ans": 34,
   "ex": "% Br = (80/188) × (0.12/0.15) × 100 ≈ 34.04, so 34."
  },
  {
   "id": "jf1_47",
   "section": "Chemistry",
   "chapter": "Hydrocarbons",
   "type": "NVT",
   "q": "The number of structurally different monochloro products (ignoring stereoisomers) formed on chlorination of 2-methylbutane is ____.",
   "ans": 4,
   "ex": "2-methylbutane, CH₃CH(CH₃)CH₂CH₃, has 4 kinds of hydrogen, giving 1-chloro-2-methylbutane, 2-chloro-2-methylbutane, 2-chloro-3-methylbutane and 1-chloro-3-methylbutane."
  },
  {
   "id": "jf1_48",
   "section": "Chemistry",
   "chapter": "Chemical Equilibrium",
   "type": "NVT",
   "q": "1 mol of H₂ and 1 mol of I₂ are heated in a 1 L flask: H₂(g) + I₂(g) ⇌ 2HI(g), K_c = 64. At equilibrium the concentration of HI is ____ × 10⁻¹ mol L⁻¹.",
   "ans": 16,
   "ex": "(2x)²/(1 − x)² = 64, so 2x/(1 − x) = 8 and x = 0.8. [HI] = 2x = 1.6 mol L⁻¹ = 16 × 10⁻¹."
  },
  {
   "id": "jf1_49",
   "section": "Chemistry",
   "chapter": "Chemical Kinetics (Arrhenius)",
   "type": "NVT",
   "q": "The rate constant of a reaction doubles when the temperature rises from 300 K to 310 K. The activation energy is ____ kJ/mol (nearest integer). (R = 8.314 J K⁻¹ mol⁻¹, ln 2 = 0.693)",
   "ans": 54,
   "ex": "ln 2 = (Eₐ/R)(1/300 − 1/310), so Eₐ = 0.693 × 8.314 × 9300 ≈ 53 600 J/mol ≈ 54 kJ/mol."
  },
  {
   "id": "jf1_50",
   "section": "Chemistry",
   "chapter": "Electrochemistry",
   "type": "NVT",
   "q": "The standard emf of the Daniell cell, Zn | Zn²⁺ || Cu²⁺ | Cu, is 1.10 V. The magnitude of ΔG° for the cell reaction is ____ kJ/mol (nearest integer). (F = 96 500 C/mol)",
   "ans": 212,
   "ex": "ΔG° = −nFE° = −2 × 96 500 × 1.10 = −212 300 J/mol, so |ΔG°| ≈ 212 kJ/mol."
  },
  {
   "id": "jf1_51",
   "section": "Mathematics",
   "chapter": "Probability",
   "type": "MCQ",
   "q": "Two fair dice are thrown. The probability that the sum of the numbers is 8 is:",
   "o": [
    "1/6",
    "5/36",
    "1/9",
    "7/36"
   ],
   "a": 1,
   "ex": "Favourable outcomes: (2,6), (3,5), (4,4), (5,3), (6,2), so 5/36."
  },
  {
   "id": "jf1_52",
   "section": "Mathematics",
   "chapter": "Inverse Trigonometric Functions",
   "type": "MCQ",
   "q": "tan⁻¹(1/2) + tan⁻¹(1/3) equals:",
   "o": [
    "π/4",
    "π/3",
    "π/2",
    "π/6"
   ],
   "a": 0,
   "ex": "tan⁻¹a + tan⁻¹b = tan⁻¹((a + b)/(1 − ab)) when ab < 1: (5/6)/(5/6) = 1, so the sum is π/4."
  },
  {
   "id": "jf1_53",
   "section": "Mathematics",
   "chapter": "Hyperbola",
   "type": "MCQ",
   "q": "The eccentricity of the hyperbola x²/16 − y²/9 = 1 is:",
   "o": [
    "5/3",
    "4/5",
    "3/4",
    "5/4"
   ],
   "a": 3,
   "ex": "e = √(1 + b²/a²) = √(1 + 9/16) = 5/4."
  },
  {
   "id": "jf1_54",
   "section": "Mathematics",
   "chapter": "Equations with Modulus",
   "type": "MCQ",
   "q": "The number of real solutions of |x − 1| + |x − 3| = 2 is:",
   "o": [
    "0",
    "1",
    "infinitely many",
    "2"
   ],
   "a": 2,
   "ex": "For 1 ≤ x ≤ 3 the left side is (x − 1) + (3 − x) = 2 for every x, so every x in [1, 3] is a solution."
  },
  {
   "id": "jf1_55",
   "section": "Mathematics",
   "chapter": "Relations",
   "type": "MCQ",
   "q": "The number of reflexive relations on a set with 3 elements is:",
   "o": [
    "8",
    "64",
    "27",
    "512"
   ],
   "a": 1,
   "ex": "A reflexive relation must contain the 3 pairs (a, a). Each of the other 9 − 3 = 6 pairs may be in or out: 2⁶ = 64."
  },
  {
   "id": "jf1_56",
   "section": "Mathematics",
   "chapter": "Circles",
   "type": "MCQ",
   "q": "The radius of the circle x² + y² − 4x + 6y − 12 = 0 is:",
   "o": [
    "5",
    "√12",
    "√13",
    "25"
   ],
   "a": 0,
   "ex": "Centre (2, −3); r = √(2² + 3² + 12) = √25 = 5."
  },
  {
   "id": "jf1_57",
   "section": "Mathematics",
   "chapter": "Differential Equations",
   "type": "MCQ",
   "q": "If dy/dx = y/x with y(1) = 2, then y(3) is:",
   "o": [
    "3",
    "9",
    "2/3",
    "6"
   ],
   "a": 3,
   "ex": "dy/y = dx/x gives y = cx. y(1) = 2 means c = 2, so y(3) = 6."
  },
  {
   "id": "jf1_58",
   "section": "Mathematics",
   "chapter": "Parabola",
   "type": "MCQ",
   "q": "The length of the latus rectum of the parabola y² = 12x is:",
   "o": [
    "3",
    "6",
    "12",
    "4"
   ],
   "a": 2,
   "ex": "For y² = 4ax, 4a = 12, and the latus rectum is 4a = 12."
  },
  {
   "id": "jf1_59",
   "section": "Mathematics",
   "chapter": "Matrices and Determinants",
   "type": "MCQ",
   "q": "A is a 3 × 3 matrix with det A = 4. The value of det(2 · adj A) is:",
   "o": [
    "32",
    "128",
    "16",
    "64"
   ],
   "a": 1,
   "ex": "det(adj A) = (det A)² = 16 for a 3 × 3 matrix, and det(2B) = 2³ det B. So 8 × 16 = 128."
  },
  {
   "id": "jf1_60",
   "section": "Mathematics",
   "chapter": "Definite Integrals",
   "type": "MCQ",
   "q": "∫₀^(π/2) sin x / (sin x + cos x) dx equals:",
   "o": [
    "π/4",
    "1",
    "0",
    "π/2"
   ],
   "a": 0,
   "ex": "Call it I. Replacing x by π/2 − x gives ∫ cos x/(sin x + cos x) dx = I. Adding, 2I = ∫₀^(π/2) 1 dx = π/2, so I = π/4."
  },
  {
   "id": "jf1_61",
   "section": "Mathematics",
   "chapter": "Vectors",
   "type": "MCQ",
   "q": "If a = î + 2ĵ + 2k̂ and b = 2î − ĵ + 2k̂, the cosine of the angle between a and b is:",
   "o": [
    "0",
    "2/9",
    "1/3",
    "4/9"
   ],
   "a": 3,
   "ex": "a·b = 2 − 2 + 4 = 4 and |a| = |b| = 3, so cos θ = 4/9."
  },
  {
   "id": "jf1_62",
   "section": "Mathematics",
   "chapter": "Area under Curves",
   "type": "MCQ",
   "q": "The area of the region bounded by the parabola y² = 4x and the line x = 1 is:",
   "o": [
    "4/3",
    "2",
    "8/3",
    "16/3"
   ],
   "a": 2,
   "ex": "The region is symmetric about the x-axis: area = 2∫₀¹ 2√x dx = 4 × (2/3) = 8/3."
  },
  {
   "id": "jf1_63",
   "section": "Mathematics",
   "chapter": "Application of Derivatives",
   "type": "MCQ",
   "q": "The minimum value of f(x) = x + 4/x for x > 0 is:",
   "o": [
    "2",
    "4",
    "8",
    "5"
   ],
   "a": 1,
   "ex": "f′(x) = 1 − 4/x² = 0 at x = 2, and f″(2) > 0. f(2) = 2 + 2 = 4."
  },
  {
   "id": "jf1_64",
   "section": "Mathematics",
   "chapter": "Sequences and Series",
   "type": "MCQ",
   "q": "The sum of the first 20 terms of the AP 3, 7, 11, … is:",
   "o": [
    "820",
    "780",
    "840",
    "800"
   ],
   "a": 0,
   "ex": "S = n/2 [2a + (n − 1)d] = 10 × (6 + 76) = 820."
  },
  {
   "id": "jf1_65",
   "section": "Mathematics",
   "chapter": "Probability Distribution",
   "type": "MCQ",
   "q": "A binomial random variable has n = 10 and p = 0.3. Its variance is:",
   "o": [
    "3",
    "0.21",
    "7",
    "2.1"
   ],
   "a": 3,
   "ex": "Variance = npq = 10 × 0.3 × 0.7 = 2.1."
  },
  {
   "id": "jf1_66",
   "section": "Mathematics",
   "chapter": "Binomial Theorem",
   "type": "MCQ",
   "q": "The coefficient of x³ in the expansion of (1 + 2x)⁵ is:",
   "o": [
    "40",
    "10",
    "80",
    "160"
   ],
   "a": 2,
   "ex": "⁵C₃ × 2³ = 10 × 8 = 80."
  },
  {
   "id": "jf1_67",
   "section": "Mathematics",
   "chapter": "3D Geometry",
   "type": "MCQ",
   "q": "The distance of the point (1, 2, 3) from the plane 2x − y + 2z = 5 is:",
   "o": [
    "1",
    "1/3",
    "5/3",
    "2/3"
   ],
   "a": 1,
   "ex": "|2(1) − 2 + 2(3) − 5| / √(4 + 1 + 4) = 1/3."
  },
  {
   "id": "jf1_68",
   "section": "Mathematics",
   "chapter": "Functions (Domain)",
   "type": "MCQ",
   "q": "The domain of f(x) = log(x − 1) / √(3 − x) is:",
   "o": [
    "(1, 3)",
    "(1, 3]",
    "[1, 3]",
    "[1, 3)"
   ],
   "a": 0,
   "ex": "log needs x − 1 > 0, and the square root in the denominator needs 3 − x > 0. So 1 < x < 3."
  },
  {
   "id": "jf1_69",
   "section": "Mathematics",
   "chapter": "Differential Equations",
   "type": "MCQ",
   "q": "The order and degree of the differential equation (d²y/dx²)³ + (dy/dx)² + y = 0 are:",
   "o": [
    "order 3, degree 2",
    "order 3, degree 3",
    "order 2, degree 2",
    "order 2, degree 3"
   ],
   "a": 3,
   "ex": "The highest derivative is d²y/dx² (order 2), and it appears to the power 3 in a polynomial equation (degree 3)."
  },
  {
   "id": "jf1_70",
   "section": "Mathematics",
   "chapter": "3D Geometry",
   "type": "MCQ",
   "q": "The angle between two lines with direction ratios 1, 1, 0 and 0, 1, 1 is:",
   "o": [
    "90°",
    "45°",
    "60°",
    "30°"
   ],
   "a": 2,
   "ex": "cos θ = (0 + 1 + 0)/(√2 × √2) = 1/2, so θ = 60°."
  },
  {
   "id": "jf1_71",
   "section": "Mathematics",
   "chapter": "Trigonometry",
   "type": "NVT",
   "q": "The value of 16 sin 10° sin 30° sin 50° sin 70° is ____.",
   "ans": 1,
   "ex": "sin θ sin(60° − θ) sin(60° + θ) = (1/4) sin 3θ. With θ = 10°: sin 10° sin 50° sin 70° = (1/4) sin 30° = 1/8. Then 16 × (1/2) × (1/8) = 1."
  },
  {
   "id": "jf1_72",
   "section": "Mathematics",
   "chapter": "Matrices",
   "type": "NVT",
   "q": "If A = [[1, 2], [3, 4]], the trace of A² is ____.",
   "ans": 29,
   "ex": "A² = [[7, 10], [15, 22]], so the trace is 7 + 22 = 29."
  },
  {
   "id": "jf1_73",
   "section": "Mathematics",
   "chapter": "Permutations and Combinations",
   "type": "NVT",
   "q": "The number of distinct arrangements of the letters of the word LEVEL is ____.",
   "ans": 30,
   "ex": "5 letters with L twice and E twice: 5!/(2! 2!) = 30."
  },
  {
   "id": "jf1_74",
   "section": "Mathematics",
   "chapter": "Complex Numbers",
   "type": "NVT",
   "q": "The value of (1 + i)⁸ is ____.",
   "ans": 16,
   "ex": "(1 + i)² = 2i, so (1 + i)⁸ = (2i)⁴ = 16."
  },
  {
   "id": "jf1_75",
   "section": "Mathematics",
   "chapter": "Indefinite Integration",
   "type": "NVT",
   "q": "F(x) = ∫ (2x + 3)/(x² + 3x + 2) dx with F(0) = ln 2. The value of e^(F(1)) is ____.",
   "ans": 6,
   "ex": "The numerator is the derivative of the denominator, so F(x) = ln(x² + 3x + 2) + C. F(0) = ln 2 gives C = 0, and e^(F(1)) = 1 + 3 + 2 = 6."
  }
 ]
};
