const CSCA_PHYSICS_MARCH_2026 = {
  id: "physics-march-2026",
  title: "CSCA Physics Exam — March 2026",
  subject: "physics",
  date: "2026-03",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Units & Measurements",
      question: "In the International System of Units (SI), the unit of force is ( ).",
      options: ["Ohm (Ω)", "Newton (N)", "Watt (W)", "Joule (J)"],
      answer: 1,
      explanation: "The SI unit of force is the Newton (N), where 1 N = 1 kg·m/s². Ohm is resistance, Watt is power, and Joule is energy."
    },
    {
      num: 2,
      topic: "Scalars & Vectors",
      question: "Among the kinematic quantities \"velocity, time, acceleration, speed,\" the number of vector quantities is ( ).",
      options: ["1", "4", "3", "2"],
      answer: 3,
      explanation: "Velocity and acceleration have both magnitude and direction (vectors). Time and speed have only magnitude (scalars). So there are 2 vector quantities."
    },
    {
      num: 3,
      topic: "Gravity & Mass",
      question: "An object has a gravity (weight) of G = 60 N. Its mass is ( ) (g = 10 m/s²).",
      options: ["60 kg", "600 kg", "6 kg", "0.6 kg"],
      answer: 2,
      explanation: "Using G = mg, we get m = G / g = 60 / 10 = 6 kg."
    },
    {
      num: 4,
      topic: "Forces",
      question: "The minimum resultant force of two forces 7 N and 8 N is ( ).",
      options: ["3 N", "15 N", "7 N", "1 N"],
      answer: 3,
      explanation: "The minimum resultant occurs when two forces act in opposite directions: F_min = |F₁ - F₂| = |8 - 7| = 1 N."
    },
    {
      num: 5,
      topic: "Kinematics",
      question: "An object starts from rest and undergoes uniformly accelerated linear motion. If its displacement during the first second is 2 m, its displacement during the second second is ( ).",
      options: ["3 m", "8 m", "6 m", "4 m"],
      answer: 2,
      explanation: "From rest with constant acceleration, x₁ = ½a(1)² = 2 m, so a = 4 m/s². Displacements in consecutive equal seconds follow the 1 : 3 : 5 ratio, so x₂ = 3 × 2 m = 6 m."
    },
    {
      num: 6,
      topic: "Free Fall",
      question: "An object falls freely from a certain height and covers half of the total distance in the first second. The additional time needed to reach the ground is ( ).",
      options: ["√2 - 1 s", "1 s", "√2 s", "1.5 s"],
      answer: 0,
      explanation: "Since h ∝ t², covering half the height takes t₁ = 1 s, so covering the full height takes total time t = √2 × 1 = √2 s. The additional time is t - t₁ = √2 - 1 s."
    },
    {
      num: 7,
      topic: "Circular Motion",
      question: "An outdoor fitness device is shown in the figure. As the wheel rotates, the linear velocities at the points A and B (where B is closer to the center than A, or vice versa—check diagram) have a relation given by ( ).",
      image: "images/mar26_q7.jpg",
      options: ["Unable to determine", "v_B < v_A", "v_B > v_A", "v_B = v_A"],
      answer: 1,
      explanation: "All points on a rigidly rotating wheel share the same angular velocity ω. Since v = ωr, the point farther from the axis has a greater linear velocity. With A on the outer rim and B closer to the center, v_B < v_A.",
      note: "Refer to the original PDF figure for the exact positions of points A and B."
    },
    {
      num: 8,
      topic: "Newton's Second Law",
      question: "A 4 kg object on a smooth horizontal surface is subject to a 20 N pulling force. Its acceleration is ( ).",
      options: ["20 m/s²", "10 m/s²", "2 m/s²", "5 m/s²"],
      answer: 3,
      explanation: "By Newton's second law, a = F / m = 20 N / 4 kg = 5 m/s²."
    },
    {
      num: 9,
      topic: "Momentum & Impulse",
      question: "A 0.4 kg object is at rest on a 30° inclined plane. The impulse of the frictional force acting on the object over 5 s is ( ) (g = 10 m/s²).",
      options: ["10√3 N·s", "20 N·s", "0", "10 N·s"],
      answer: 3,
      explanation: "Since the object is at rest, static friction balances the component of gravity along the incline: f = mg sin(30°) = 0.4 × 10 × 0.5 = 2 N. Over t = 5 s, the impulse is I = f·t = 2 × 5 = 10 N·s."
    },
    {
      num: 10,
      topic: "Magnetism",
      question: "In a uniform magnetic field, a straight wire with length 0.5 m is placed perpendicular to the direction of the magnetic field. When carrying a current of 10 A it experiences an Ampere force of 2 N. The magnitude of the magnetic flux density is ( ).",
      options: ["0.4 T", "0.3 T", "0.1 T", "0.2 T"],
      answer: 0,
      explanation: "Since the wire is perpendicular to B, F = BIL. Thus B = F / (IL) = 2 / (10 × 0.5) = 0.4 T."
    },
    {
      num: 11,
      topic: "Simple Harmonic Motion",
      question: "In the displacement-time graph of a simple harmonic vibration shown, points A and B are at the same displacement x on opposite sides of the peak. The relationship of the speeds at points A and B is ( ).",
      image: "images/mar26_q11.jpg",
      options: ["v_A = v_B", "Cannot be compared", "v_A > v_B", "v_A < v_B"],
      answer: 0,
      explanation: "Speed is the magnitude of the slope of the x–t graph. Because points A and B have the same displacement amplitude from equilibrium in SHM, their slopes have equal magnitude (opposite sign), so v_A = v_B."
    },
    {
      num: 12,
      topic: "Kinematics Graphs",
      question: "A toy car moves along a straight line from x = 0 to x = 4 m in 0–4 s, then returns to x = 0 from 4–5 s. Which of the following statements is correct?",
      image: "images/mar26_q12.jpg",
      options: [
        "Within 0–4 seconds, the speed of the toy car is 1.0 m/s",
        "Within 0–5 seconds, the speed of the toy car is 0.8 m/s",
        "Within 0–4 seconds, the displacement of the toy car's movement is 8 m",
        "Within 0–5 seconds, the average speed of the toy car is 0.8 m/s"
      ],
      answer: 0,
      explanation: "From 0 to 4 s, the displacement is Δx = 4 - 0 = 4 m, so the constant speed is v = 4 / 4 = 1.0 m/s. Over 0–5 s, total distance is 8 m (average speed = 8/5 = 1.6 m/s) and net displacement is 0."
    },
    {
      num: 13,
      topic: "Conservation of Momentum",
      question: "A 4 kg cart moving at 3 m/s collides and couples with a stationary 3 kg cart. The total momentum after collision is ( ).",
      options: ["3 kg·m/s", "12 kg·m/s", "9 kg·m/s", "21 kg·m/s"],
      answer: 1,
      explanation: "By conservation of momentum, total momentum after collision equals total momentum before collision: p = m₁v₁ + m₂v₂ = (4)(3) + (3)(0) = 12 kg·m/s.",
      note: "Original PDF had a typo repeating '3 kg·m/s' for option C; cleaned here."
    },
    {
      num: 14,
      topic: "Kinematics Graphs",
      question: "The figure shows the displacement-time graph of two moving objects A and B. During 0–30 s, both start at the origin and meet at x = 30 m at t = 30 s. The average speeds v_A and v_B satisfy ( ).",
      image: "images/mar26_q14.jpg",
      options: ["v_A = v_B", "v_A < v_B", "v_A > v_B", "Cannot be compared"],
      answer: 0,
      explanation: "Over the same time interval (0–30 s), both objects cover the same displacement (30 m) monotonically in the graph, so their average speeds are equal: v_A = v_B.",
      note: "Refer to the PDF diagram for the x–t curves of A and B."
    },
    {
      num: 15,
      topic: "Work & Energy",
      question: "From the velocity-time graph of a 5 kg block: at t = 0 s, v = 2 m/s; at t = 6 s, v = 0 m/s. Its kinetic energy change (magnitude of loss) between t = 0 and t = 6 s is ( ).",
      image: "images/mar26_q15.jpg",
      options: ["40 J", "30 J", "0 J", "10 J"],
      answer: 3,
      explanation: "Initial kinetic energy E_k0 = ½mv₀² = ½(5)(2²) = 10 J. Final kinetic energy E_k = ½(5)(0²) = 0 J. The magnitude of the change in kinetic energy is 10 J."
    },
    {
      num: 16,
      topic: "Optics",
      question: "When light enters a medium from air with angle of incidence i = 60° and angle of refraction r = 30° (n₁ = 1), the refractive index of the medium is ( ).",
      options: ["1.5", "√2", "√5", "√3"],
      answer: 3,
      explanation: "By Snell's Law: n₁ sin i = n₂ sin r → 1 · sin(60°) = n₂ · sin(30°) → (√3 / 2) = n₂ · (1/2) → n₂ = √3."
    },
    {
      num: 17,
      topic: "Kinematics Graphs",
      question: "Which of the following x–t graphs does NOT represent uniform linear motion? ( )",
      options: ["A", "B", "C", "D"],
      optionImages: [
  "images/mar26_q17_a.jpg",
  "images/mar26_q17_b.jpg", 
  "images/mar26_q17_c.jpg",
  "images/mar26_q17_d.jpg"
],
      answer: 1,
      explanation: "Uniform linear motion requires a constant non-zero velocity, which appears as a slanted straight line on an x–t graph. A horizontal line means the object is at rest (v = 0).",
      note: "Refer to the original PDF for the exact four x–t graph choices."
    },
    {
      num: 18,
      topic: "Kinematics",
      question: "A particle moving along a circular path of radius r completes one revolution and returns to the original position. Its displacement and distance traveled are, respectively, ( ).",
      options: ["0, 0", "2πr, 0", "0, 2πr", "2πr, 2πr"],
      answer: 2,
      explanation: "Returning to the starting point means net displacement is 0. The distance traveled is one full circumference, 2πr."
    },
    {
      num: 19,
      topic: "Waves",
      question: "A mechanical wave with frequency 40 Hz propagates at 280 m/s. Its wavelength is ( ).",
      options: ["7 m", "40 m", "240 m", "1/7 m"],
      answer: 0,
      explanation: "Using v = fλ, we get λ = v / f = 280 / 40 = 7 m."
    },
    {
      num: 20,
      topic: "Free Fall",
      question: "If a water droplet with zero initial velocity falls from a 5 m high eaves (neglecting air resistance), the speed when it hits the ground is ( ) (g = 10 m/s²).",
      options: ["10 m/s", "20 m/s", "5 m/s", "2 m/s"],
      answer: 0,
      explanation: "Using v² = 2gh = 2 × 10 × 5 = 100, so v = √100 = 10 m/s."
    },
    {
      num: 21,
      topic: "Equilibrium",
      question: "When an object is in equilibrium, it must be ( ).",
      options: [
        "Moving in a straight line with constant velocity",
        "At rest",
        "With zero velocity",
        "With zero resultant force from concurrent forces"
      ],
      answer: 3,
      explanation: "An object in translational equilibrium can either be at rest OR moving at constant velocity in a straight line. The universal condition is that the net (resultant) force is zero."
    },
    {
      num: 22,
      topic: "Work & Energy",
      question: "A block moves a distance x₀ horizontally to the right under a force F at angle α to the horizontal. The work done by F is ( ).",
      image: "images/mar26_q22.jpg",
      options: ["F x₀ cos α", "F x₀ / sin α", "F x₀ sin α", "F x₀ / cos α"],
      answer: 0,
      explanation: "Work done by a constant force is W = F · d · cos α = F x₀ cos α."
    },
    {
      num: 23,
      topic: "Projectile Motion",
      question: "Which diagram correctly shows the velocity (v) and acceleration (a) directions of a projectile? ( )",
      options: ["A", "B", "C", "D"],
      optionImages: [
  "images/mar26_q23_a.jpg",
  "images/mar26_q23_b.jpg",
  "images/mar26_q23_c.jpg",
  "images/mar26_q23_d.jpg"
],
      answer: 2,
      explanation: "For a projectile in free fall, velocity v is always tangent to the parabolic path, while acceleration a = g is always constant and vertically downward."
    },
    {
      num: 24,
      topic: "Hooke's Law",
      question: "A light spring, within its elastic limit, produces 8.0 N of force at a 4.0 cm extension. When compressed 1.0 cm, its force is ( ).",
      options: ["4.0 N", "2.0 N", "8.0 N", "6.0 N"],
      answer: 1,
      explanation: "By Hooke's Law (F = kx), k = 8.0 N / 4.0 cm = 2.0 N/cm. For a compression of 1.0 cm, F = 2.0 × 1.0 = 2.0 N."
    },
    {
      num: 25,
      topic: "Thermodynamics",
      question: "For a certain mass of ideal gas with its temperature kept constant and pressure reduced, its volume would ( ).",
      options: ["decrease", "remain unchanged", "increase", "all options above are possible"],
      answer: 2,
      explanation: "By Boyle's Law (PV = constant at constant T), reducing the pressure causes the volume to increase."
    },
    {
      num: 26,
      topic: "Electric Current",
      question: "A resistor of resistance R has voltage U applied across it. The graph of charge q passing through its cross-section versus time t has a slope representing ( ).",
      image: "images/mar26_q26.jpg",
      options: ["R", "U / R", "1 / R", "U"],
      answer: 1,
      explanation: "The slope of a q–t graph is Δq / Δt = I (current). By Ohm's Law, I = U / R."
    },
    {
      num: 27,
      topic: "Electromagnetic Induction",
      question: "For a single-turn coil with magnetic flux decreasing uniformly by 2 Wb each second, which description is correct? ( )",
      options: [
        "No electromotive force is induced",
        "Induced electromotive force increases by 2 V each second",
        "Induced electromotive force decreases by 2 V each second",
        "Induced electromotive force remains constant"
      ],
      answer: 3,
      explanation: "By Faraday's Law, E = N |ΔΦ/Δt| = 1 × 2 = 2 V. Since the rate of change of flux is uniform, the induced EMF remains constant at 2 V."
    },
    {
      num: 28,
      topic: "Optics",
      question: "A light ray strikes a mirror at 30° to the mirror surface (as shown in the figure). The angle of reflection is ( ).",
      image: "images/mar26_q28.jpg",
      options: ["0°", "60°", "45°", "30°"],
      answer: 1,
      explanation: "The angle of incidence is measured from the normal to the surface: i = 90° - 30° = 60°. By the law of reflection, r = i = 60°."
    },
    {
      num: 29,
      topic: "Electrostatics",
      question: "In vacuum, points A and B are at distances r and 3r from point charge Q respectively. The ratio of their electric field strengths E_A : E_B is ( ).",
      options: ["1:9", "3:1", "9:1", "1:3"],
      answer: 2,
      explanation: "Since E = kQ / r² is inversely proportional to r², E_A / E_B = (3r)² / r² = 9 / 1, or 9:1."
    },
    {
      num: 30,
      topic: "Electrostatics",
      question: "In a uniform electric field E, a thin rod ab of length L makes angle θ with the field. The potential difference between ends a and b is ( ).",
      image: "images/mar26_q30.jpg",
      options: ["EL sin θ", "0", "EL cos θ", "EL"],
      answer: 2,
      explanation: "In a uniform electric field, U = E·d, where d = L cos θ is the projection of the length along the direction of the field. Thus U = EL cos θ."
    },
    {
      num: 31,
      topic: "Optics",
      question: "A ray of light enters the surface of glass (n = √2) from air. Total internal reflection would occur when the angle of incidence i exceeds ( ).",
      image: "images/mar26_q31.jpg",
      options: ["45°", "30°", "Total internal reflection would not occur", "60°"],
      answer: 2,
      explanation: "Total internal reflection can only occur when light travels from a denser medium to a less dense medium (e.g., glass to air), NOT from air into glass."
    },
    {
      num: 32,
      topic: "Thermodynamics",
      question: "In the P–T graph of an ideal gas: first the line goes straight through the origin toward lower T and P, then it moves vertically upward at constant T. The volume of the gas is ( ).",
      options: ["A", "B", "C", "D"],
      optionImages: [
            "images/mar26_q32_a.jpg",
            "images/mar26_q32_b.jpg",
            "images/mar26_q32_c.jpg",
            "images/mar26_q32_d.jpg"],
      answer: 0,
      explanation: "A straight line through the origin on a P–T graph means P/T = constant, so volume V is constant. Then, at constant T, pressure P increases vertically, so by Boyle's Law V decreases."
    },
    {
      num: 33,
      topic: "Magnetism",
      question: "A 0.20 m straight wire carrying a 2.0 A current in a 0.50 T uniform magnetic field CANNOT experience an Ampere force of ( ).",
      options: ["0.10 N", "0 N", "0.40 N", "0.20 N"],
      answer: 2,
      explanation: "The Ampere force is F = BIL sin θ, which ranges from 0 (when θ = 0°) up to F_max = BIL = 0.50 × 2.0 × 0.20 = 0.20 N (when θ = 90°). Thus 0.40 N is impossible."
    },
    {
      num: 34,
      topic: "Electrostatics",
      question: "In the electric field line diagram shown, lines are closer together near point a and spread farther apart near point b. Which statement is correct? ( )",
      image: "images/mar26_q34.jpg",
      options: [
        "The electric field strength at point a is greater than that at point b",
        "The electric field strength at points a and b is the same",
        "This electric field is a uniform electric field",
        "The electric field strength at point b is greater than that at point a"
      ],
      answer: 0,
      explanation: "Denser electric field lines indicate a stronger electric field. Because the lines are more closely spaced near a than near b, E_a > E_b."
    },
    {
      num: 35,
      topic: "Electromagnetic Induction",
      question: "In Faraday's electromagnetic induction coil experiment, which of the following does NOT cause the pointer of the ammeter to deflect? ( )",
      image: "images/mar26_q35.jpg",
      options: [
        "When opening the switch",
        "Keeping the switch closed",
        "When closing the switch",
        "When adjusting the rheostat"
      ],
      answer: 1,
      explanation: "An induced current requires a *changing* magnetic flux. Keeping the switch closed with constant resistance produces a steady current and constant magnetic flux, so no current is induced."
    },
    {
      num: 36,
      topic: "Work & Energy",
      question: "In free fall, let E_p be gravitational potential energy and h be the distance fallen from rest (with ground as zero potential). Which graph correctly shows E_p vs. h? ( )",
      image: "images/mar26_q36.jpg",
      options: [
        "Straight line sloping downward from E_p0 to 0",
        "Curve sloping downward",
        "Straight line sloping upward from 0",
        "Horizontal line"
      ],
      answer: 0,
      explanation: "E_p = mg(H - h) = mgH - mgh. As the fallen distance h increases, E_p decreases linearly with a constant negative slope (-mg).",
      note: "Refer to the original PDF for the exact four graph options."
    },
    {
      num: 37,
      topic: "Friction",
      question: "A 10 kg object remains stationary on a rough horizontal surface under opposite horizontal forces F₁ = 18 N (right) and F₂ = 10 N (left). If μ = 0.2 and g = 10 m/s², the friction force on the object is ( ).",
      image: "images/mar26_q37.jpg",
      options: [
        "10 N, towards the right",
        "8 N, towards the left",
        "20 N, towards the left",
        "18 N, towards the left"
      ],
      answer: 1,
      explanation: "Max static friction is μmg = 0.2 × 10 × 10 = 20 N. Since the object stays stationary, static friction balances the net applied force: F₁ - F₂ = 18 - 10 = 8 N to the right, so friction is 8 N to the left."
    },
    {
      num: 38,
      topic: "Work & Energy",
      question: "An object of mass m falls from rest with constant air resistance, achieving an acceleration of (4/5)g. When falling a distance h, its mechanical energy loss is ( ).",
      options: ["(1/5)mgh", "(4/5)mgh", "0", "mgh"],
      answer: 0,
      explanation: "By Newton's second law: mg - f = ma = (4/5)mg, so air resistance f = (1/5)mg. The mechanical energy lost equals the work done against air resistance: ΔE = f·h = (1/5)mgh.",
      note: "PDF OCR distorted '4/5 g' slightly; verified from the answer choices."
    },
    {
      num: 39,
      topic: "Electrostatics",
      question: "In the electric field line diagrams (A: radial inward/outward, B: dipole between two opposite charges, C: two equal charges repelling, D: parallel evenly spaced arrows pointing right), which statement is correct? ( )",
      image: "images/mar26_q39.jpg",
      options: [
        "Diagram B shows the field of two equal but opposite point charges",
        "Diagram A shows the field of a negative point charge",
        "Diagram C shows the field of two equal negative point charges",
        "Diagram D shows the field between two plates of a charged parallel plate capacitor"
      ],
      answer: 0,
      explanation: "Field lines originate from positive charges and terminate on negative charges. Diagram B shows field lines arching continuously from one charge to the other, representing an electric dipole (two equal and opposite charges)."
    },
    {
      num: 40,
      topic: "Circular Motion",
      question: "Two objects A and B of equal mass sit at different radii on a horizontal disk rotating uniformly around a vertical axis, remaining stationary relative to the disk. Then ( ).",
      image: "images/mar26_q40.jpg",
      options: [
        "The angular velocity of A is the same as B",
        "The angular velocity of A is smaller than that of B",
        "The linear velocity of A is the same as B",
        "The angular velocity of A is greater than that of B"
      ],
      answer: 0,
      explanation: "All points rotating together on the same rigid disk complete the same angle in the same time, so they have the same angular velocity ω (while linear velocity v = ωr differs with radius)."
    },
    {
      num: 41,
      topic: "Electrostatics",
      question: "Two identical metal spheres carry -Q and +3Q respectively. At distance r, their Coulomb force is F. After touching and separating to distance r/2, their new Coulomb force is ( ).",
      options: ["12F", "(4/3)F", "(3/4)F", "(1/12)F"],
      answer: 1,
      explanation: "Initial force: F = k(Q)(3Q)/r² = 3kQ²/r². After touching, charge splits equally: (-Q + 3Q)/2 = +Q on each. At distance r/2: F' = k(Q)(Q)/(r/2)² = 4kQ²/r² = (4/3)F."
    },
    {
      num: 42,
      topic: "Electrostatics",
      question: "In the electric field of a positive point charge Q, the potential difference between A (closer) and B (farther) is U. When a positive charge q is moved from B to A, then ( ).",
      image: "images/mar26_q42.jpg",
      options: [
        "External force does work qU to overcome electric field force, and increases potential energy by qU",
        "External force does work QU to overcome electric field force, and decreases potential energy by QU",
        "External force does work qU to overcome electric field force, and increases potential energy by QU",
        "External force does work QU to overcome electric field force, and increases potential energy by qU"
      ],
      answer: 0,
      explanation: "Moving a positive charge q closer to +Q moves against the repulsive electric force, so an external agent must do positive work W = qU, increasing the system's electric potential energy by qU."
    },
    {
      num: 43,
      topic: "Circuits",
      question: "Three identical resistors are connected in series or in parallel. The minimum combined resistance among all combinations is 9 Ω. The resistance of a single resistor is ( ).",
      options: ["18 Ω", "27 Ω", "3 Ω", "9 Ω"],
      answer: 1,
      explanation: "Minimum resistance is achieved in parallel: R_eq = R / 3 = 9 Ω → R = 27 Ω.",
      note: "Original PDF OCR showed '90' instead of '9 Ω' and '92' instead of '9 Ω'; fixed here."
    },
    {
      num: 44,
      topic: "Kinematics",
      question: "A smooth wedge M with a horizontal top surface sits on a fixed incline plane. A smooth ball m rests on top of the wedge. When M is released from rest, before the ball hits the slope, the ball's trajectory is ( ).",
      image: "images/mar26_q44.jpg",
      options: [
        "Irregular curve",
        "Straight line along the slope downwards",
        "Parabola",
        "Straight line vertically downwards"
      ],
      answer: 3,
      explanation: "Because the top surface is smooth, no horizontal force acts on the ball m. With zero initial horizontal velocity, the ball only experiences vertical forces (gravity and normal force) and therefore moves in a straight line vertically downwards."
    },
    {
      num: 45,
      topic: "Lenz's Law",
      question: "When a bar magnet (N pole pointing down, S pole pointing up) passes vertically downward through a fixed coil from top to bottom, ( ).",
      image: "images/mar26_q45.jpg",
      options: [
        "The induced current has direction b → (G) → a first, then a → (G) → b",
        "The induced current has direction a → (G) → b first, then b → (G) → a",
        "When the S pole moves away from the coil at the bottom, it will be subject to a repulsive force by the coil",
        "When the N pole approaches the coil at the top, it will be subject to an attractive force by the coil"
      ],
      answer: 0,
      explanation: "By Lenz's law, when the N pole enters from above, the downward flux increases, so the coil induces an upward magnetic field (current flows b → G → a, producing a repelling N pole on top). As the S pole leaves at the bottom, the downward flux decreases, reversing the induced current to a → G → b."
    },
    {
      num: 46,
      topic: "Inclined Planes & Friction",
      question: "An object moves uniformly upward along a 30° incline pulled by a rope parallel to the plane. If μ = √3 / 3, g = 10 m/s², and max rope tension is 1500 N, the maximum mass is ( ).",
      options: ["200√3 kg", "100√3 kg", "200 kg", "150 kg"],
      answer: 3,
      explanation: "At constant velocity: T = mg sin(30°) + μmg cos(30°) = mg(0.5) + (√3/3)mg(√3/2) = 0.5mg + 0.5mg = mg. With T_max = 1500 N and g = 10 m/s², m = 1500 / 10 = 150 kg."
    },
    {
      num: 47,
      topic: "Electromagnetic Induction",
      question: "Parallel horizontal metal rails are connected to a resistor R in a vertical uniform magnetic field. A frictionless conducting rod ab moves uniformly to the right. Which statement is correct? ( )",
      image: "images/mar26_q47.jpg",
      options: [
        "The higher the speed of wire ab's movement, the smaller the required pulling force",
        "If the external force is removed after reaching a certain speed, wire ab maintains uniform motion",
        "Wire ab is not only subjected to tension force, but also to magnetic field force",
        "At constant speed, increasing resistance R increases the required pulling force"
      ],
      answer: 2,
      explanation: "Moving the rod induces a current I = BLv / R, which experiences an opposing Ampere (magnetic) force F_B = B²L²v / R. To move uniformly, the pulling force must balance this magnetic force. Increasing R reduces F_B, and removing the pull causes the rod to decelerate."
    },
    {
      num: 48,
      topic: "Electromagnetic Induction",
      question: "A high-speed train (mass m, length s) has a rectangular wireframe of width L and resistance R underneath. It enters a uniform upward magnetic field B at speed v₀ against constant mechanical resistance f. Which statement is true? ( )",
      image: "images/mar26_q48.jpg",
      options: [
        "From entering the station to stopping, the total charge passing through the circuit is q ≥ BLs / R",
        "From entering to stopping, the relation between q and BLs / R cannot be determined",
        "As side ab enters the field, the acceleration is a = (4B²L²v₀ - fR) / (mR)",
        "As side ab enters the field, the acceleration is a = (B²L²v₀ + fR) / (mR)"
      ],
      answer: 3,
      explanation: "When side ab enters the magnetic field at speed v₀, the induced EMF is E = BLv₀, current is I = BLv₀ / R, and the opposing Ampere force is F_B = BIL = B²L²v₀ / R. Together with the mechanical resistance f, Newton's second law gives the deceleration magnitude: a = (F_B + f) / m = (B²L²v₀ + fR) / (mR)."
    }
  ]
};