/* Original JEE Main-style Physics mock test (Saurabh Eduverse) */
const JEE_PHY_MOCK_1 = {
 "status": "Approved – checked by Saurabh Sir",
 "title": "JEE Main Physics – Mock Test 1",
 "exam": "JEE Main (Paper 1) – Physics",
 "structure": "Section A: 20 MCQs (single correct, +4/−1); Section B: 5 numerical-value questions (+4/−1, integer or decimal).",
 "note": "Original questions written for practice in JEE Main pattern. Not an official NTA paper and not a PYQ.",
 "questions": [
  {
   "id": "jeeM1_P_01",
   "section": "A",
   "topic": "Kinematics",
   "type": "MCQ",
   "q": "A ball is thrown vertically upward with speed 20 m/s. Take g = 10 m/s². The time to reach the highest point and the maximum height reached are:",
   "o": [
    "4 s and 40 m",
    "2 s and 40 m",
    "2 s and 20 m",
    "1 s and 10 m"
   ],
   "a": 2,
   "ex": "v = u − gt gives 0 = 20 − 10t, so t = 2 s. H = u²/(2g) = 400/20 = 20 m. Common trap: using the total flight time (4 s) for the highest point.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_02",
   "section": "A",
   "topic": "Projectile motion",
   "type": "MCQ",
   "q": "A projectile is launched from ground level with speed 20 m/s at 30° above the horizontal (g = 10 m/s²). Its total time of flight is:",
   "o": [
    "2 s",
    "4 s",
    "3 s",
    "1 s"
   ],
   "a": 0,
   "ex": "T = 2u sinθ / g = 2(20)(1/2)/10 = 2 s.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_03",
   "section": "A",
   "topic": "Friction",
   "type": "MCQ",
   "q": "A 5 kg block rests on a rough horizontal floor with μs = 0.4 and μk = 0.3 (g = 10 m/s²). A horizontal force of 15 N is applied. The acceleration and the friction force are:",
   "o": [
    "1.5 m/s² and 15 N",
    "0 m/s² and 20 N",
    "0 m/s² and 15 N",
    "2 m/s² and 10 N"
   ],
   "a": 2,
   "ex": "Maximum static friction = μs·N = 0.4 × 50 = 20 N, which exceeds 15 N, so the block stays at rest. Friction equals the applied force, 15 N, and acceleration is 0. Check the limiting case before using kinetic friction.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_04",
   "section": "A",
   "topic": "Work–energy theorem",
   "type": "MCQ",
   "q": "A 2 kg block slides from rest down a frictionless incline from a vertical height of 5 m. Its speed at the bottom (g = 10 m/s²) is:",
   "o": [
    "7.07 m/s",
    "10 m/s",
    "5 m/s",
    "20 m/s"
   ],
   "a": 1,
   "ex": "Energy conservation: ½mv² = mgh, so v = √(2gh) = √(2 × 10 × 5) = 10 m/s. The mass does not affect the answer.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_05",
   "section": "A",
   "topic": "Circular motion",
   "type": "MCQ",
   "q": "A car moves on a level circular road of radius 40 m. The coefficient of friction between tyres and road is 0.5 (g = 10 m/s²). The maximum speed without skidding is:",
   "o": [
    "√200 ≈ 14.1 m/s",
    "10 m/s",
    "20 m/s",
    "8 m/s"
   ],
   "a": 0,
   "ex": "Maximum friction provides centripetal force: μmg = mv²/r, so v = √(μgr) = √(0.5 × 10 × 40) = √200 m/s.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_06",
   "section": "A",
   "topic": "Gravitation",
   "type": "MCQ",
   "q": "The escape velocity on Earth is about 11.2 km/s. A planet has 4 times Earth's mass and twice its radius. Its escape velocity is approximately:",
   "o": [
    "22.4 km/s",
    "11.2 km/s",
    "5.6 km/s",
    "15.8 km/s"
   ],
   "a": 3,
   "ex": "v_e = √(2GM/R). The ratio is √((4M/2R)/(M/R)) = √2, so v = 11.2 × √2 ≈ 15.8 km/s.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_07",
   "section": "A",
   "topic": "Simple harmonic motion",
   "type": "MCQ",
   "q": "A block of mass 2 kg is attached to a spring of spring constant 200 N/m and oscillates on a frictionless surface. Its time period is:",
   "o": [
    "π/10 s",
    "5π s",
    "2π/5 s",
    "π/5 s"
   ],
   "a": 3,
   "ex": "ω = √(k/m) = √(200/2) = 10 rad/s, so T = 2π/ω = π/5 s ≈ 0.63 s.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_08",
   "section": "A",
   "topic": "Thermodynamics",
   "type": "MCQ",
   "q": "One mole of an ideal gas at 300 K expands isothermally and reversibly from volume V to 2V (R = 8.314 J mol⁻¹K⁻¹). The work done by the gas is:",
   "o": [
    "0.90 kJ",
    "1.73 kJ",
    "2.49 kJ",
    "3.46 kJ"
   ],
   "a": 1,
   "ex": "For isothermal expansion W = nRT ln(V₂/V₁) = 1 × 8.314 × 300 × ln 2 ≈ 1729 J ≈ 1.73 kJ.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_09",
   "section": "A",
   "topic": "Calorimetry",
   "type": "MCQ",
   "q": "200 g of water at 20 °C is mixed with 100 g of water at 80 °C. Neglecting heat loss, the final temperature is:",
   "o": [
    "60 °C",
    "50 °C",
    "30 °C",
    "40 °C"
   ],
   "a": 3,
   "ex": "Heat lost by hot = heat gained by cold: 100(80 − T) = 200(T − 20), so 8000 − 100T = 200T − 4000, giving T = 40 °C.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_10",
   "section": "A",
   "topic": "Electrostatics",
   "type": "MCQ",
   "q": "Two point charges of +2 μC each are placed 2 m apart in vacuum. The magnitude of the force between them is (k = 9 × 10⁹ N m² C⁻²):",
   "o": [
    "9 mN",
    "0.9 mN",
    "18 mN",
    "4.5 mN"
   ],
   "a": 0,
   "ex": "F = k q₁q₂ / r² = 9×10⁹ × (2×10⁻⁶)² / 4 = 9×10⁻³ N = 9 mN.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_11",
   "section": "A",
   "topic": "Capacitors",
   "type": "MCQ",
   "q": "A 2 μF and a 3 μF capacitor are connected in series. The equivalent capacitance is:",
   "o": [
    "1.2 μF",
    "2.5 μF",
    "0.83 μF",
    "5 μF"
   ],
   "a": 0,
   "ex": "1/C = 1/2 + 1/3 = 5/6, so C = 6/5 = 1.2 μF. The series value is always less than the smallest capacitor.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_12",
   "section": "A",
   "topic": "Current electricity",
   "type": "MCQ",
   "q": "A 6 Ω and a 3 Ω resistor are connected in parallel across an ideal 12 V battery. The total current drawn from the battery is:",
   "o": [
    "12 A",
    "6 A",
    "4 A",
    "2 A"
   ],
   "a": 1,
   "ex": "R_eq = (6×3)/(6+3) = 2 Ω. I = V/R_eq = 12/2 = 6 A.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_13",
   "section": "A",
   "topic": "Magnetic force",
   "type": "MCQ",
   "q": "A straight conductor of length 0.5 m carrying 4 A is placed perpendicular to a uniform magnetic field of 0.2 T. The force on it is:",
   "o": [
    "0.4 N",
    "0.1 N",
    "0.8 N",
    "1.6 N"
   ],
   "a": 0,
   "ex": "F = BIL sinθ with θ = 90°: F = 0.2 × 4 × 0.5 = 0.4 N.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_14",
   "section": "A",
   "topic": "Electromagnetic induction",
   "type": "MCQ",
   "q": "A coil of 100 turns has its magnetic flux change from 0.02 Wb to 0.07 Wb in 0.5 s. The magnitude of the average induced emf is:",
   "o": [
    "20 V",
    "10 V",
    "2 V",
    "50 V"
   ],
   "a": 1,
   "ex": "ε = N ΔΦ/Δt = 100 × (0.07 − 0.02)/0.5 = 10 V.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_15",
   "section": "A",
   "topic": "Alternating current",
   "type": "MCQ",
   "q": "An alternating current is given by i = 5√2 sin(ωt) A. Its root-mean-square value is:",
   "o": [
    "2.5 A",
    "10 A",
    "5√2 A",
    "5 A"
   ],
   "a": 3,
   "ex": "The peak current is i₀ = 5√2 A. The rms value is i₀/√2 = 5 A.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_16",
   "section": "A",
   "topic": "Ray optics",
   "type": "MCQ",
   "q": "An object is placed 30 cm in front of a concave mirror of focal length 10 cm. The nature, position and magnification of the image are:",
   "o": [
    "Real, 30 cm in front of mirror, magnification −1",
    "Virtual, 15 cm behind mirror, magnification +2",
    "Real, 15 cm in front of mirror, magnification −1/2",
    "Virtual, 6 cm behind mirror, magnification +1/5"
   ],
   "a": 2,
   "ex": "Mirror formula: 1/v = 1/f − 1/u = 1/10 − 1/30 = 1/15, so v = 15 cm (real, in front). m = −v/u = −15/30 = −1/2 (inverted, diminished).",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_17",
   "section": "A",
   "topic": "Photoelectric effect / photon energy",
   "type": "MCQ",
   "q": "The energy of a photon of wavelength 500 nm is (hc = 1240 eV·nm):",
   "o": [
    "3.10 eV",
    "2.48 eV",
    "1.24 eV",
    "4.96 eV"
   ],
   "a": 1,
   "ex": "E = hc/λ = 1240/500 = 2.48 eV.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_18",
   "section": "A",
   "topic": "Rotational dynamics",
   "type": "MCQ",
   "q": "A uniform rod of mass M and length L is pivoted at one end and released from rest in a horizontal position. Its initial angular acceleration is:",
   "o": [
    "3g/L",
    "2g/(3L)",
    "3g/(2L)",
    "g/L"
   ],
   "a": 2,
   "ex": "Torque about the pivot τ = Mg·(L/2) = MgL/2. Moment of inertia I = ML²/3. α = τ/I = (MgL/2)/(ML²/3) = 3g/(2L).",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_19",
   "section": "A",
   "topic": "Kinetic theory",
   "type": "MCQ",
   "q": "At the same temperature, the ratio v_rms(H₂) / v_rms(O₂) is (molar masses 2 and 32):",
   "o": [
    "16",
    "1/4",
    "2",
    "4"
   ],
   "a": 3,
   "ex": "v_rms = √(3RT/M), so the ratio is √(M_O₂/M_H₂) = √(32/2) = 4.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_20",
   "section": "A",
   "topic": "Doppler effect",
   "type": "MCQ",
   "q": "A source of frequency 500 Hz moves towards a stationary observer at 20 m/s. Speed of sound is 340 m/s. The observed frequency is:",
   "o": [
    "500 Hz",
    "680 Hz",
    "531 Hz",
    "470 Hz"
   ],
   "a": 2,
   "ex": "f' = f·v/(v − v_s) = 500 × 340/(340 − 20) = 531.25 Hz ≈ 531 Hz.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_21",
   "section": "B",
   "topic": "Projectile motion",
   "type": "NVT",
   "q": "A ball is thrown horizontally from the top of a 20 m high cliff with speed 10 m/s. Find the horizontal distance (in m) it travels before hitting the ground. Take g = 10 m/s².",
   "ans": 20,
   "unit": "",
   "ex": "t = √(2h/g) = √4 = 2 s. Horizontal range = u·t = 10 × 2 = 20 m.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_22",
   "section": "B",
   "topic": "Ohm's law",
   "type": "NVT",
   "q": "A 4 Ω and an 8 Ω resistor are connected in series with an ideal 24 V battery. Find the current in amperes.",
   "ans": 2,
   "unit": "",
   "ex": "R_eq = 12 Ω, so I = 24/12 = 2 A.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_23",
   "section": "B",
   "topic": "Newton's laws",
   "type": "NVT",
   "q": "Two blocks of masses 3 kg and 1 kg are connected by a light string over a frictionless pulley. Find the magnitude of the acceleration in m/s² (g = 10 m/s²).",
   "ans": 5,
   "unit": "",
   "ex": "a = (m₁ − m₂)g/(m₁ + m₂) = (2 × 10)/4 = 5 m/s².",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_24",
   "section": "B",
   "topic": "Photoelectric effect",
   "type": "NVT",
   "q": "Photons of energy 5 eV fall on a metal of work function 2 eV. Find the maximum kinetic energy of the emitted electrons in eV.",
   "ans": 3,
   "unit": "",
   "ex": "K_max = E − φ = 5 − 2 = 3 eV.",
   "marks": "+4/−1"
  },
  {
   "id": "jeeM1_P_25",
   "section": "B",
   "topic": "Capacitors",
   "type": "NVT",
   "q": "A parallel-plate capacitor of capacitance 2 μF is charged to 50 V. Find its charge in microcoulomb.",
   "ans": 100,
   "unit": "",
   "ex": "Q = CV = 2 μF × 50 V = 100 μC.",
   "marks": "+4/−1"
  }
 ]
};
