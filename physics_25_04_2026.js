const CSCA_PHYSICS_APRIL_2026 = {
  id: "physics-2026-04-25",
  title: "CSCA Physics Exam — April 25, 2026",
  subject: "physics",
  date: "2026-04-25",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Vectors & Scalars",
      question: "Which of the following physical quantities is a scalar?",
      options: ["Displacement", "Acceleration", "Force", "Work"],
      answer: 3,
      explanation: "Work has only magnitude (W = F·d cosθ) and no direction, making it a scalar. Displacement, acceleration, and force are all vectors because they require direction."
    },
    {
      num: 2,
      topic: "Gravity & Weight",
      question: "An object's weight on the Moon is about 1/6 of its weight on Earth. If the object has a mass m = 6 kg and g = 10 m/s², its weight on the Moon is:",
      options: ["36 N", "10 N", "60 N", "6 N"],
      answer: 1,
      explanation: "Weight on Earth: W_earth = m·g = 6 × 10 = 60 N. Weight on the Moon: W_moon = (1/6) × 60 = 10 N."
    },
    {
      num: 3,
      topic: "Hooke's Law",
      question: "A spring has a spring constant k = 50 N/m and an original length of 10 cm. If it is stretched to 14 cm, the magnitude of the pulling force is:",
      options: ["6 N", "4 N", "2 N", "8 N"],
      answer: 2,
      explanation: "Extension Δx = 14 cm − 10 cm = 4 cm = 0.04 m. By Hooke's law: F = k·Δx = 50 × 0.04 = 2 N."
    },
    {
      num: 4,
      topic: "Friction",
      question: "An object of mass m = 5 kg is placed on a horizontal surface (μ = 0.2). A horizontal force F = 8 N is used to pull it. The magnitude of the frictional force is: (Take g = 10 m/s²)",
      options: ["8 N", "4 N", "0 N", "10 N"],
      answer: 0,
      explanation: "Maximum static friction is f_max = μmg = 0.2 × 5 × 10 = 10 N. Since the applied force (8 N) is less than 10 N, the object stays at rest and static friction balances the pull: f = 8 N."
    },
    {
      num: 5,
      topic: "Resultant Force",
      question: "Three forces, with magnitudes of 3 N, 4 N, and 5 N, act on the same object. The maximum magnitude of their resultant force is:",
      options: ["6 N", "12 N", "10 N", "0 N"],
      answer: 1,
      explanation: "The maximum resultant occurs when all three forces act in the same direction: F_max = 3 + 4 + 5 = 12 N."
    },
    {
      num: 6,
      topic: "Resultant Force",
      question: "Two forces of magnitudes 15 N and 5 N act in opposite directions. The magnitude of their resultant force is:",
      options: ["15 N", "10 N", "5 N", "20 N"],
      answer: 1,
      explanation: "For forces acting in opposite directions, subtract their magnitudes: F_res = 15 − 5 = 10 N."
    },
    {
      num: 7,
      topic: "Force Fundamentals",
      question: "The three elements of a force are magnitude, direction, and:",
      options: ["Nature", "Point of application", "Object of action", "Effect"],
      answer: 1,
      explanation: "A force is completely specified by its three elements: magnitude, direction, and point of application."
    },
    {
      num: 8,
      topic: "Kinematics",
      question: "An object starts from rest and accelerates uniformly at a = 3 m/s². Its velocity at the end of 5 s is:",
      options: ["10 m/s", "5 m/s", "20 m/s", "15 m/s"],
      answer: 3,
      explanation: "Using v = v₀ + a·t with v₀ = 0: v = 0 + 3 × 5 = 15 m/s."
    },
    {
      num: 9,
      topic: "Newton's Second Law",
      question: "An object of mass 2 kg is acted upon by a 10 N pulling force on a horizontal surface (μ = 0.2). The acceleration of the object is: (Take g = 10 m/s²)",
      options: ["6 m/s²", "3 m/s²", "4 m/s²", "5 m/s²"],
      answer: 1,
      explanation: "Friction f = μmg = 0.2 × 2 × 10 = 4 N. Net force F_net = 10 − 4 = 6 N. Acceleration a = F_net / m = 6 / 2 = 3 m/s²."
    },
    {
      num: 10,
      topic: "Inclined Planes",
      question: "An object slides down from rest from the top of a smooth inclined plane (angle 30°). The displacement it travels in 2 s is: (Take g = 10 m/s²)",
      options: ["10 m", "20 m", "5 m", "15 m"],
      answer: 0,
      explanation: "Along a smooth incline, a = g sin30° = 10 × 0.5 = 5 m/s². Displacement s = ½at² = 0.5 × 5 × 2² = 10 m."
    },
    {
      num: 11,
      topic: "Newton's Second Law",
      question: "Two forces of 9 N and 12 N act on a 3 kg object. The maximum possible acceleration of the object is:",
      options: ["4 m/s²", "5 m/s²", "6 m/s²", "7 m/s²"],
      answer: 3,
      explanation: "Maximum net force is 9 + 12 = 21 N (same direction). So a_max = F_max / m = 21 / 3 = 7 m/s²."
    },
    {
      num: 12,
      topic: "Electrostatics",
      question: "During the process of two objects being charged by friction, the total amount of charge they possess:",
      options: ["Remains constant", "Increases", "Insufficient conditions to determine", "Decreases"],
      answer: 0,
      explanation: "By the law of conservation of electric charge, electrons are only transferred between the objects—total charge remains constant."
    },
    {
      num: 13,
      topic: "Circular Motion",
      question: "A particle undergoes uniform circular motion with a linear velocity of v = 4 m/s and a radius of R = 2 m. Its angular velocity is:",
      options: ["2 rad/s", "8 rad/s", "4 rad/s", "1 rad/s"],
      answer: 0,
      explanation: "Using v = ωR, we get ω = v / R = 4 / 2 = 2 rad/s."
    },
    {
      num: 14,
      topic: "Kinematics",
      question: "An object moves from point A to point C along a semicircle of radius 4 m, taking 2 s. The magnitude of its average velocity is:",
      image: "images/apr26_q14.jpg",
      options: ["4 m/s", "0 m/s", "2 m/s", "8 m/s"],
      answer: 0,
      explanation: "Average velocity = displacement / time. The displacement from A to C is the diameter: 2R = 8 m. So v_avg = 8 / 2 = 4 m/s."
    },
    {
      num: 15,
      topic: "Newton's First Law",
      question: "An object moves with uniform linear motion on a horizontal surface. If the frictional force acting on it is 10 N, the magnitude of the pulling force is:",
      options: ["0 N", "20 N", "10 N", "5 N"],
      answer: 2,
      explanation: "Uniform linear motion means acceleration is 0, so the net force is 0. Therefore the pulling force equals the friction: F = 10 N."
    },
    {
      num: 16,
      topic: "Hooke's Law",
      question: "A spring has a length of 12 cm under a 10 N pull, and 14 cm under a 20 N pull. The original length of the spring is:",
      options: ["8 cm", "11 cm", "9 cm", "10 cm"],
      answer: 3,
      explanation: "Adding 10 N stretches the spring by 14 − 12 = 2 cm. So the first 10 N also stretched it by 2 cm, giving an original length of 12 − 2 = 10 cm."
    },
    {
      num: 17,
      topic: "Force Fundamentals",
      question: "Which of the following statements about force is wrong?",
      options: [
        "Force is the reason for an object to change its motion state.",
        "Force is a vector, having both magnitude and direction.",
        "A force can have an exerting object but no receiving object.",
        "Force is the effect of an object on an object."
      ],
      answer: 2,
      explanation: "Forces always arise from an interaction between two objects. You cannot have an exerting object without a receiving object."
    },
    {
      num: 18,
      topic: "Momentum & Impulse",
      question: "An object of mass 4 kg slides down from rest from the top of an inclined plane (angle 30°). The magnitude of the impulse due to gravity in 3 s is: (Take g = 10 m/s²)",
      options: ["60 N·s", "40 N·s", "80 N·s", "120 N·s"],
      answer: 3,
      explanation: "Impulse due to gravity itself (not just the slope component) is I = m·g·t = 4 × 10 × 3 = 120 N·s."
    },
    {
      num: 19,
      topic: "Work & Energy",
      question: "A horizontal pulling force of 15 N moves an object 3 m on a rough surface. If friction is 5 N, the work done by the pulling force is:",
      options: ["45 J", "60 J", "30 J", "15 J"],
      answer: 0,
      explanation: "Work done by the pulling force depends only on that force and displacement: W = F·d = 15 × 3 = 45 J."
    },
    {
      num: 20,
      topic: "Reference Frames",
      question: "When sitting in a train moving at a constant speed, the trees outside the window appear to be moving backward. The reference frame chosen is:",
      options: ["The Sun", "The trees", "The ground", "The train"],
      answer: 3,
      explanation: "Since the observer perceives themselves as stationary and the trees as moving backward, the reference frame is the train."
    },
    {
      num: 21,
      topic: "Oscillations",
      question: "A spring-mass system takes 0.5 s to complete one full oscillation. The frequency of oscillation is:",
      options: ["0.5 Hz", "1 Hz", "4 Hz", "2 Hz"],
      answer: 3,
      explanation: "Frequency f = 1 / T = 1 / 0.5 = 2 Hz."
    },
    {
      num: 22,
      topic: "Waves",
      question: "A sound wave has a frequency of f = 400 Hz and a speed of v = 340 m/s. Its wavelength is:",
      options: ["1.7 m", "3.4 m", "0.85 m", "0.425 m"],
      answer: 2,
      explanation: "Using v = f·λ, we get λ = v / f = 340 / 400 = 0.85 m."
    },
    {
      num: 23,
      topic: "Electrostatics",
      question: "Two identical metal spheres carry charges of +4 C and −6 C. After they are brought into contact and separated, the charge on each sphere is:",
      options: ["+2 C", "−2 C", "+1 C", "−1 C"],
      answer: 3,
      note: "PDF typo fixed: '6 C' in the original PDF is missing the minus sign (−6 C).",
      explanation: "Total charge Q_total = +4 + (−6) = −2 C. Shared equally between two identical spheres: −2 / 2 = −1 C each."
    },
    {
      num: 24,
      topic: "Gravity & Weight",
      question: "An object has a mass of m = 11 kg. Its weight is: (Take g = 10 m/s²)",
      options: ["110 N", "11 N", "0.11 N", "1.1 N"],
      answer: 0,
      explanation: "Weight W = m·g = 11 × 10 = 110 N."
    },
    {
      num: 25,
      topic: "Electric Fields",
      question: "In the electric field diagram, field lines are denser at point b than at point a. Equal positive charges are placed at a and b. The relationship between F_a and F_b is:",
      image: "images/apr26_q25.jpeg",
      options: ["Cannot be determined", "F_a = F_b", "F_a < F_b", "F_a > F_b"],
      answer: 2,
      explanation: "Denser electric field lines mean a stronger field (E_b > E_a). Since F = qE and q is equal, F_a < F_b."
    },
    {
      num: 26,
      topic: "Circuits",
      question: "Resistors of 100 Ω and 200 Ω are connected in parallel. The total resistance is:",
      options: ["150 Ω", "50 Ω", "300 Ω", "66.7 Ω"],
      answer: 3,
      explanation: "1/R_total = 1/100 + 1/200 = 3/200 → R_total = 200 / 3 ≈ 66.7 Ω."
    },
    {
      num: 27,
      topic: "Circuits",
      question: "Two resistors of R₁ = 6 Ω and R₂ = 4 Ω are connected in parallel across a 12 V supply. The ratio of their currents I₁ : I₂ is:",
      options: ["4:6", "2:3", "3:2", "1:1"],
      answer: 1,
      note: "Note: 4:6 is mathematically equivalent to 2:3, but 2:3 is the simplified standard answer.",
      explanation: "In parallel, voltage is the same, so I ∝ 1/R. Thus I₁ : I₂ = R₂ : R₁ = 4 : 6 = 2 : 3."
    },
    {
      num: 28,
      topic: "Electric Fields",
      question: "A point charge Q produces electric field strength E at point A. If the distance from Q to A doubles, the field strength becomes:",
      options: ["E/2", "2E", "E/4", "4E"],
      answer: 2,
      explanation: "E = kQ / r². Doubling r multiplies the denominator by 2² = 4, so E becomes E/4."
    },
    {
      num: 29,
      topic: "Magnetism",
      question: "The SI units of magnetic flux density and magnetic flux are respectively:",
      options: ["Ampere, Coulomb", "Tesla, Weber", "Newton, Joule", "Volt, Ohm"],
      answer: 1,
      explanation: "Magnetic flux density (B) is measured in Tesla (T), and magnetic flux (Φ) is measured in Weber (Wb)."
    },
    {
      num: 30,
      topic: "Optics",
      question: "Light travels from air into glass. If the angle of incidence is 45°, the angle of reflection is:",
      options: ["90°", "60°", "45°", "30°"],
      answer: 2,
      explanation: "By the law of reflection, the angle of reflection always equals the angle of incidence: 45°."
    },
    {
      num: 31,
      topic: "Circular Motion",
      question: "A (inner) and B (outer) are two points on a rotating ceiling fan. At constant speed, the relationship between linear velocity v and angular velocity ω is:",
      image: "images/apr26_q31.jpeg",
      options: ["v_A < v_B, ω_A < ω_B", "v_A = v_B, ω_A = ω_B", "v_A < v_B, ω_A = ω_B", "v_A > v_B, ω_A > ω_B"],
      answer: 2,
      explanation: "Points on the same rigid rotating body share the same angular velocity (ω_A = ω_B). Since v = ωr and r_A < r_B, v_A < v_B."
    },
    {
      num: 32,
      topic: "Magnetic Force",
      question: "A wire of length 0.5 m in a magnetic field B = 0.4 T experiences a maximum magnetic force of 0.2 N. The current in the wire is:",
      options: ["2 A", "0.5 A", "1 A", "4 A"],
      answer: 2,
      explanation: "Maximum force is F = BIL, so I = F / (B·L) = 0.2 / (0.4 × 0.5) = 0.2 / 0.2 = 1 A."
    },
    {
      num: 33,
      topic: "Thermodynamics",
      question: "A fixed amount of gas is kept at constant volume. Its temperature increases from 27°C to 54°C. The pressure becomes how many times its original value?",
      options: ["1.09", "1", "2", "1.5"],
      answer: 0,
      explanation: "Always convert to Kelvin: T₁ = 27 + 273 = 300 K, T₂ = 54 + 273 = 327 K. At constant volume, P₂/P₁ = T₂/T₁ = 327 / 300 = 1.09."
    },
    {
      num: 34,
      topic: "Electromagnetic Induction",
      question: "A coil has 50 turns. The magnetic flux increases uniformly from 0.2 Wb to 0.6 Wb in 0.1 s. The induced EMF is:",
      options: ["200 V", "20 V", "100 V", "50 V"],
      answer: 0,
      explanation: "By Faraday's law: ε = N·(ΔΦ / Δt) = 50 × (0.6 − 0.2) / 0.1 = 50 × 4 = 200 V."
    },
    {
      num: 35,
      topic: "Work & Energy",
      question: "A small ball of mass 0.2 kg falls freely from a height of 2 m to the ground. The change in its gravitational potential energy is: (Take g = 10 m/s²)",
      options: ["0 J", "−4 J", "4 J", "2 J"],
      answer: 1,
      explanation: "Change in GPE = Final − Initial = 0 − mgh = −(0.2 × 10 × 2) = −4 J."
    },
    {
      num: 36,
      topic: "Circuits & Power",
      question: "An electric motor has resistance 2 Ω and rated voltage 100 V. Under normal operation, the current is 3 A. The power loss due to heating is:",
      options: ["300 W", "18 W", "200 W", "900 W"],
      answer: 1,
      explanation: "An electric motor is not a purely resistive circuit, so heat power loss must be found using P_heat = I²R = 3² × 2 = 18 W."
    },
    {
      num: 37,
      topic: "Optics",
      question: "When light travels from an optically denser medium to a rarer medium and the angle of incidence exceeds the critical angle, what occurs?",
      options: ["Total internal reflection", "Refraction", "Reflection", "Scattering"],
      answer: 0,
      explanation: "When light moves from denser to rarer medium at an angle greater than the critical angle, total internal reflection occurs."
    },
    {
      num: 38,
      topic: "Electric Fields",
      question: "Two point charges Q_A = +2×10⁻⁹ C and Q_B = −2×10⁻⁹ C in vacuum are 4 cm apart. The electric field magnitude at the midpoint is: (k = 9.0×10⁹ N·m²/C²)",
      options: ["4.5×10⁴ N/C", "1.8×10⁵ N/C", "0 N/C", "9×10⁴ N/C"],
      answer: 3,
      explanation: "Distance to midpoint r = 2 cm = 0.02 m. E_A = k|Q|/r² = (9×10⁹ × 2×10⁻⁹) / 0.02² = 4.5×10⁴ N/C. Both fields point toward Q_B (same direction), so E_net = 2 × 4.5×10⁴ = 9×10⁴ N/C."
    },
    {
      num: 39,
      topic: "Simple Harmonic Motion",
      question: "For a particle undergoing simple harmonic motion, which quantity has its maximum value at the equilibrium position?",
      options: ["Acceleration", "Restoring force", "Velocity", "Displacement"],
      answer: 2,
      explanation: "At equilibrium, displacement, restoring force, and acceleration are all zero, while velocity (and kinetic energy) reaches its maximum."
    },
    {
      num: 40,
      topic: "Work-Energy Theorem",
      question: "A 5 kg object starts from rest and slides 2 m down a 30° slope against a 5 N friction force. Its velocity at the bottom is: (g = 10 m/s²)",
      image: "images/apr26_q40.jpeg",
      options: ["4 m/s", "2√5 m/s", "8 m/s", "5 m/s"],
      answer: 0,
      explanation: "Gravity component along slope = mg sin30° = 25 N. Net force = 25 − 5 = 20 N. Work = 20 × 2 = 40 J = ½mv² = 2.5v² → v² = 16 → v = 4 m/s."
    },
    {
      num: 41,
      topic: "Electric Potential",
      question: "A charge of +5×10⁻⁶ C is moved from point A to B, and the electric force does 1×10⁻³ J of positive work. The potential difference U_AB is:",
      options: ["−200 V", "200 V", "−0.2 V", "0.2 V"],
      answer: 1,
      explanation: "Using U_AB = W_AB / q = (1×10⁻³) / (5×10⁻⁶) = 200 V."
    },
    {
      num: 42,
      topic: "Work-Energy Theorem",
      question: "An object is moved 10 m by a horizontal force of 20 N against a 5 N friction force. The increase in its kinetic energy is:",
      options: ["50 J", "200 J", "100 J", "150 J"],
      answer: 3,
      explanation: "By the work-energy theorem, ΔKE = W_net = (F − f)·d = (20 − 5) × 10 = 150 J."
    },
    {
      num: 43,
      topic: "Kinematics",
      question: "A bullet enters a wooden plank at 600 m/s and exits at 400 m/s. Entering a second identical plank, its final speed will be:",
      options: ["0", "100 m/s", "50 m/s", "200 m/s"],
      answer: 0,
      explanation: "In the first plank, Δ(v²) = 400² − 600² = −200,000. Since 400² = 160,000 < 200,000, the bullet runs out of energy and stops inside the second plank (v = 0)."
    },
    {
      num: 44,
      topic: "Forces & Springs",
      question: "A small ball falls freely onto an upright lightweight spring until its velocity reaches zero. Which statement is correct?",
      image: "images/apr26_q44.jpeg",
      options: [
        "After contact, the ball decelerates continuously with increasing acceleration until v = 0.",
        "Zero velocity and zero acceleration occur at maximum compression.",
        "After contact, the ball first accelerates and then decelerates; velocity increases first, then decreases to zero.",
        "Maximum velocity occurs at maximum compression."
      ],
      answer: 2,
      explanation: "Initially mg > kx, so the ball continues accelerating downward until mg = kx (maximum speed). After that, kx > mg and it decelerates until v = 0 at maximum compression."
    },
    {
      num: 45,
      topic: "Work & Energy",
      question: "A tower crane lifts a material of mass m vertically upward by a height h (with constant upward acceleration a). Which statement is correct?",
      image: "images/apr26_q45.jpeg",
      options: [
        "The work done by the tension in the steel cable is m(a+g)h.",
        "The work done by gravity on the material is −mah.",
        "The work done by the net force is mgh.",
        "The gravitational potential energy decreases by mgh."
      ],
      answer: 0,
      note: "PDF omission fixed: original PDF did not explicitly state 'acceleration a' in the prompt.",
      explanation: "By Newton's 2nd law, T − mg = ma → T = m(a + g). Thus work done by tension is W_T = T·h = m(a + g)h."
    },
    {
      num: 46,
      topic: "Circular Motion",
      question: "A bicycle has a front chainwheel (A), rear sprocket (B), and rear wheel (C) of different radii. Which statement about points A, B, and C on their edges is correct?",
      image: "images/apr26_q46.jpeg",
      options: [
        "Points B and C have the same linear speed.",
        "Points A and B have the same linear speed.",
        "Points A and C have the same linear speed.",
        "Points A and B have the same angular velocity."
      ],
      answer: 1,
      explanation: "A and B are linked by the same chain, so they have the same linear speed (v_A = v_B). B and C share the same axle, so they have the same angular velocity (ω_B = ω_C)."
    },
    {
      num: 47,
      topic: "Power & Work",
      question: "A car accelerates from v₀ to max speed v_m in time t over displacement s, with constant engine power and constant resistance f. The work done by the engine is:",
      options: ["f·v_m·t", "½f·t(v₀ + v_m)", "f·s", "½mv_m² − ½mv₀²"],
      answer: 0,
      explanation: "At maximum speed v_m, driving force equals resistance (F = f), so constant power is P = f·v_m. Work done in time t is W = P·t = f·v_m·t."
    },
    {
      num: 48,
      topic: "Curvilinear Motion",
      question: "A smoke particle follows a curved path (Q at a peak curving downward, P at a trough curving upward). Which statement is correct?",
      image: "images/apr26_q48.jpeg",
      options: [
        "The velocity of the smoke particle is constant.",
        "The particle must be undergoing uniformly accelerated curvilinear motion.",
        "The direction of acceleration at point P may be horizontal to the left.",
        "The direction of the net force at point Q may be vertically downward."
      ],
      answer: 3,
      explanation: "In curvilinear motion, net force and acceleration always point toward the concave (inside) side of the curve. At peak Q, the concave side is downward, so net force can point vertically downward."
    }
  ]
};