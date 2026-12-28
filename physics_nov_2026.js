const CSCA_PHYSICS_NOV_2026 = {
  id: "physics-nov-2026",
  title: "CSCA Physics Exam — November 2026",
  subject: "physics",
  date: "2026-11",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Scalars & Vectors",
      question: "In which option are all three quantities vectors? ( )",
      options: [
        "gravitational force, impulse, magnetic flux density",
        "displacement, distance, potential energy",
        "velocity, temperature, electric field strength",
        "mass, momentum, magnetic flux"
      ],
      answer: 0,
      explanation: "Gravitational force, impulse, and magnetic flux density all have both magnitude and direction. Distance, potential energy, temperature, mass, and magnetic flux are scalars."
    },
    {
      num: 2,
      topic: "Units & Measurements",
      question: "The SI units of mass, energy and magnetic flux density are, in order: ( )",
      options: [
        "newton, watt, volt",
        "kilogram, joule, weber",
        "kilogram, joule, tesla",
        "newton, watt, hertz"
      ],
      answer: 2,
      explanation: "Mass is measured in kilograms (kg), energy in joules (J), and magnetic flux density in tesla (T)."
    },
    {
      num: 3,
      topic: "Forces",
      question: "The three elements of a force are its magnitude, its direction and its: ( )",
      options: ["nature", "point of application", "effect", "object it acts on"],
      answer: 1,
      explanation: "A force is completely described by its magnitude, direction, and point of application."
    },
    {
      num: 4,
      topic: "Gravity & Mass",
      question: "The weight of an apple is closest to: ( )",
      options: ["30 N", "0.3 N", "3 N", "any of the above"],
      answer: 2,
      explanation: "A typical apple has a mass of about 0.2–0.3 kg, so its weight W = mg is closest to 3 N (for g = 10 m/s²)."
    },
    {
      num: 5,
      topic: "Forces",
      question: "A spring scale lies horizontally. Two horizontal forces of 5 N each pull its two ends in opposite directions. The scale reads: ( )",
      options: ["0 N", "2.5 N", "5 N", "10 N"],
      answer: 2,
      explanation: "A spring scale measures the tension inside it. Pulling both ends with 5 N creates a tension of 5 N, so the scale reads 5 N."
    },
    {
      num: 6,
      topic: "Forces",
      question: "Two forces F₁ = 6 N and F₂ = 8 N act at right angles to each other. Their resultant has magnitude: ( )",
      options: ["14 N", "10 N", "8 N", "6 N"],
      answer: 1,
      explanation: "By the Pythagorean theorem: F = √(6² + 8²) = √(36 + 64) = 10 N."
    },
    {
      num: 7,
      topic: "Friction",
      question: "A 5.0 kg block rests on a rough horizontal floor. The coefficient of friction is μ = 0.1. The maximum static friction on the block is: ( )",
      options: ["0.5 N", "5 N", "50 N", "10 N"],
      answer: 1,
      explanation: "f_max = μmg = 0.1 × 5.0 × 10 = 5 N."
    },
    {
      num: 8,
      topic: "Forces",
      question: "A force F directed at an angle θ above the horizontal pulls a block across a rough horizontal floor, and the block speeds up. How many forces act on the block? ( )",
      options: ["1", "2", "3", "4"],
      answer: 3,
      explanation: "Four forces act on the block: gravity (weight), the normal force from the floor, the pulling force F, and kinetic friction."
    },
    {
      num: 9,
      topic: "Kinematics",
      question: "A small ball slides from the top to the bottom of a fixed quarter-circle track of radius R = 2 m (see figure). The magnitude of its displacement is: ( )",
      image: "images/nov26_q9.jpg",
      options: ["3.14 m", "4 m", "2√2 m", "2 m"],
      answer: 2,
      explanation: "The straight-line displacement connects the two ends of the quarter-circle of radius R = 2 m: d = √(R² + R²) = R√2 = 2√2 m."
    },
    {
      num: 10,
      topic: "Kinematics",
      question: "For a body in uniform straight-line motion, which statement describes its velocity most completely? ( )",
      options: [
        "Neither its magnitude nor its direction changes.",
        "Both its magnitude and direction change.",
        "Its direction does not change.",
        "Its magnitude does not change."
      ],
      answer: 0,
      explanation: "Uniform straight-line motion means constant velocity—both speed (magnitude) and direction stay unchanged."
    },
    {
      num: 11,
      topic: "Kinematics",
      question: "A car moves uniformly along a straight highway at 80 km/h. How long does it take to cover 40 km? ( )",
      options: ["2 h", "0.5 h", "0.2 h", "5 h"],
      answer: 1,
      explanation: "Time t = distance / speed = 40 / 80 = 0.5 h."
    },
    {
      num: 12,
      topic: "Kinematics",
      question: "A body moves with uniform acceleration in a straight line. In two successive equal time intervals its average velocities are v₁ = 40 m/s and v₂ = 60 m/s. Its average velocity over both intervals is: ( )",
      options: ["50 m/s", "60 m/s", "48 m/s", "40 m/s"],
      answer: 0,
      explanation: "Because the two time intervals are equal, the overall average velocity is simply (v₁ + v₂) / 2 = (40 + 60) / 2 = 50 m/s."
    },
    {
      num: 13,
      topic: "Kinematics",
      question: "Starting from rest, a body accelerates uniformly at 4 m/s². Its displacement after 2 s is: ( )",
      options: ["16 m", "4 m", "2 m", "8 m"],
      answer: 3,
      explanation: "x = ½at² = ½ × 4 × 2² = 8 m."
    },
    {
      num: 14,
      topic: "Free Fall",
      question: "A body falls freely from a height of 120 m. How high above the ground is it 4 s later? ( )",
      options: ["10 m", "40 m", "80 m", "20 m"],
      answer: 1,
      explanation: "Distance fallen: h_fallen = ½gt² = ½(10)(4²) = 80 m. Height above ground: 120 - 80 = 40 m."
    },
    {
      num: 15,
      topic: "Circular Motion",
      question: "A body moves uniformly on a circle of radius R with period T. Its linear speed and angular speed are, respectively: ( )",
      options: [
        "πR/T, 2π/T",
        "2π/T, 2πR/T",
        "πR/T, π/T",
        "2πR/T, 2π/T"
      ],
      answer: 3,
      explanation: "One full circle has circumference 2πR and angle 2π in time T, so v = 2πR/T and ω = 2π/T."
    },
    {
      num: 16,
      topic: "Newton's Second Law",
      question: "Two horizontal forces of 12 N and 8 N act at the same time on a 2 kg body. The smallest possible acceleration of the body is: ( )",
      options: ["2 m/s²", "6 m/s²", "4 m/s²", "10 m/s²"],
      answer: 0,
      explanation: "Minimum net force occurs when they oppose: F_min = 12 - 8 = 4 N. So a_min = F_min / m = 4 / 2 = 2 m/s²."
    },
    {
      num: 17,
      topic: "Circular Motion",
      question: "A particle moves uniformly on a circle of radius R = 2 m with linear speed v = 6 m/s. Its angular speed is: ( )",
      options: ["3.14 rad/s", "2 rad/s", "3 rad/s", "6 rad/s"],
      answer: 2,
      explanation: "ω = v / R = 6 / 2 = 3 rad/s."
    },
    {
      num: 18,
      topic: "Work & Energy",
      question: "A horizontal force of 100 N pulls a 5 kg body 3 m along a rough horizontal surface. The work done by this force is: ( )",
      options: ["15 J", "20 J", "500 J", "300 J"],
      answer: 3,
      explanation: "W = F·d = 100 × 3 = 300 J."
    },
    {
      num: 19,
      topic: "Newton's Second Law",
      question: "A 4 kg body lies on a horizontal surface; the coefficient of kinetic friction is μ = 0.2. A horizontal force F = 12 N pulls it to the right. Its acceleration is: ( )",
      options: ["3 m/s²", "2 m/s²", "1 m/s²", "5 m/s²"],
      answer: 2,
      explanation: "Friction f = μmg = 0.2 × 4 × 10 = 8 N. Net force = 12 - 8 = 4 N, so a = 4 / 4 = 1 m/s²."
    },
    {
      num: 20,
      topic: "Circular Motion",
      question: "A particle moves uniformly on a circle of radius R = 3 m with period T = 6 s. The distance it travels in t = 3 s is: ( )",
      options: ["3 m", "6π m", "3π m", "2π m"],
      answer: 2,
      explanation: "In t = 3 s (half a period T = 6 s), it travels half the circumference: s = ½(2πR) = πR = 3π m."
    },
    {
      num: 21,
      topic: "Momentum",
      question: "A 4 kg body slides uniformly on a smooth horizontal surface at v = 2 m/s. Its momentum is: ( )",
      options: ["4 kg·m/s", "8 kg·m/s", "0.5 kg·m/s", "2 kg·m/s"],
      answer: 1,
      explanation: "Momentum p = mv = 4 × 2 = 8 kg·m/s."
    },
    {
      num: 22,
      topic: "Work & Energy",
      question: "A horizontal force F = 20 N pulls a 5 kg body 10 m along a rough horizontal surface (μ = 0.1). The work done by the net force is: ( )",
      options: ["150 J", "50 J", "-50 J", "200 J"],
      answer: 0,
      explanation: "Friction f = μmg = 0.1 × 5 × 10 = 5 N. Net force = 20 - 5 = 15 N. Work done by net force: W_net = 15 × 10 = 150 J."
    },
    {
      num: 23,
      topic: "Work & Energy",
      question: "A 0.2 kg ball bounces up from the ground to a height h = 2 m and falls back to the ground. The total change in its gravitational potential energy over the whole process is: ( )",
      options: ["4 J", "8 J", "0 J", "2 J"],
      answer: 2,
      explanation: "Since the ball starts and ends at the ground (Δh = 0), the total change in gravitational potential energy is 0 J."
    },
    {
      num: 24,
      topic: "Simple Harmonic Motion",
      question: "A spring oscillator performs simple harmonic motion. When it passes the same point twice in a row, which quantity is different? ( )",
      options: ["displacement", "velocity", "kinetic energy", "acceleration"],
      answer: 1,
      explanation: "At the same point, displacement, acceleration, and kinetic energy (speed) are identical, but the oscillator is moving in the opposite direction—so its velocity is different."
    },
    {
      num: 25,
      topic: "Waves",
      question: "A mechanical wave travels in air with wavelength λ = 1.7 m and frequency f = 200 Hz. Its speed is: ( )",
      options: ["100 m/s", "20 m/s", "340 m/s", "170 m/s"],
      answer: 2,
      explanation: "v = λf = 1.7 × 200 = 340 m/s."
    },
    {
      num: 26,
      topic: "Gravity & Mass",
      question: "A body has mass m = 11 kg. Its weight is: ( )",
      options: ["11 N", "110 N", "1.1 N", "0.11 N"],
      answer: 1,
      explanation: "W = mg = 11 × 10 = 110 N."
    },
    {
      num: 27,
      topic: "Electrostatics",
      question: "When two bodies are charged by rubbing them together, their total charge: ( )",
      options: [
        "cannot be determined from the given information",
        "increases",
        "stays the same",
        "decreases"
      ],
      answer: 2,
      explanation: "By conservation of electric charge, rubbing simply transfers electrons from one body to the other, so the total charge stays the same."
    },
    {
      num: 28,
      topic: "Electrostatics",
      question: "Two point charges in vacuum a distance r apart attract each other with force F. If the charges stay the same and the distance becomes r/3, the force becomes: ( )",
      options: ["9F", "3F", "F/9", "F/3"],
      answer: 0,
      explanation: "Coulomb's force is inversely proportional to r². Reducing r by a factor of 3 increases the force by 3² = 9 times, to 9F."
    },
    {
      num: 29,
      topic: "Electrostatics",
      question: "Conductor A carries charge +4q. An identical neutral conductor B touches A and is then separated from it. The charge on B is: ( )",
      options: ["2q", "4q", "0", "-2q"],
      answer: 0,
      explanation: "Identical conductors share total charge equally: (4q + 0) / 2 = 2q on each."
    },
    {
      num: 30,
      topic: "Electrostatics",
      question: "A point charge Q = 1.8 × 10⁻⁶ C is in vacuum. The electric field strength at a point P 9 cm from it is (k = 9.0 × 10⁹ N·m²/C²): ( )",
      options: ["1.8 × 10⁶ N/C", "1.8 × 10⁷ N/C", "2 × 10⁷ N/C", "2 × 10⁶ N/C"],
      answer: 3,
      explanation: "r = 0.09 m. E = kQ / r² = (9 × 10⁹ × 1.8 × 10⁻⁶) / (0.09)² = 1.62 × 10⁴ / 8.1 × 10⁻³ = 2 × 10⁶ N/C."
    },
    {
      num: 31,
      topic: "Electrostatics",
      question: "A positive point charge of 4.0 × 10⁻⁸ C sits at point P, where the electric potential is 2.0 × 10⁴ V. Its electric potential energy at P is: ( )",
      options: ["8.0 × 10⁻³ J", "2.0 × 10⁻⁴ J", "8.0 × 10⁻⁴ J", "4.0 × 10⁻⁴ J"],
      answer: 2,
      explanation: "E_p = qV = (4.0 × 10⁻⁸)(2.0 × 10⁴) = 8.0 × 10⁻⁴ J."
    },
    {
      num: 32,
      topic: "Circuits",
      question: "A bulb with resistance 6 Ω is connected to a 12 V supply. The power of the bulb is: ( )",
      options: ["36 W", "24 W", "2 W", "144 W"],
      answer: 1,
      explanation: "P = U² / R = 12² / 6 = 144 / 6 = 24 W."
    },
    {
      num: 33,
      topic: "Circuits",
      question: "Resistors R₁ = 8 Ω and R₂ = 12 Ω are connected in parallel to a voltage U = 24 V. The ratio of the currents I₁ : I₂ is: ( )",
      options: ["3:2", "2:3", "1:1", "1:2"],
      answer: 0,
      explanation: "In parallel, voltage is the same, so I₁ : I₂ = R₂ : R₁ = 12 : 8 = 3:2."
    },
    {
      num: 34,
      topic: "Magnetism",
      question: "A straight wire of length L carrying current I is perpendicular to the field lines of a uniform magnetic field. The Ampère force on it is F. The magnetic flux density is: ( )",
      options: ["F / (IL)", "IF / L", "FL / I", "IL / F"],
      answer: 0,
      explanation: "From F = BIL, magnetic flux density is B = F / (IL)."
    },
    {
      num: 35,
      topic: "Magnetism",
      question: "A coil of area 0.1 m² is placed with its plane perpendicular to a uniform magnetic field of 0.02 T. The magnetic flux through the coil is: ( )",
      options: ["0.02 Wb", "0.2 Wb", "0.002 Wb", "2 Wb"],
      answer: 2,
      explanation: "Φ = B·S = 0.02 × 0.1 = 0.002 Wb."
    },
    {
      num: 36,
      topic: "Circuits",
      question: "An electric motor has a winding resistance of 2 Ω and a rated voltage of 100 V. In normal operation the current is 3 A. The power lost as heat is: ( )",
      options: ["900 W", "300 W", "200 W", "18 W"],
      answer: 3,
      explanation: "Heat power loss is P_heat = I²R = 3² × 2 = 18 W."
    },
    {
      num: 37,
      topic: "Thermodynamics",
      question: "The volume of a fixed amount of ideal gas becomes 1/2 of its original value and its absolute temperature becomes 1/3 of its original value. Its pressure changes from P₀ to P. Then: ( )",
      options: ["P₀ = (1/3)P", "P₀ = (1/2)P", "P₀ = (2/3)P", "P₀ = (3/2)P"],
      answer: 3,
      explanation: "From P₀V₀/T₀ = PV/T: P₀ = P · (V/V₀) · (T₀/T) = P · (1/2) · 3 = (3/2)P."
    },
    {
      num: 38,
      topic: "Optics",
      question: "A light ray passes from air into a medium. The angle between the incident ray and the reflected ray is 120°, and the angle of refraction is 45°. The refractive index of the medium is: ( )",
      options: ["√(2/3)", "√2", "√(3/2)", "√3"],
      answer: 2,
      explanation: "Angle of incidence i = 120° / 2 = 60°. By Snell's Law: n = sin(60°) / sin(45°) = (√3/2) / (√2/2) = √(3/2)."
    },
    {
      num: 39,
      topic: "Friction",
      question: "A horizontal force F = 500 N presses a 2 kg block against a rough vertical wall (μ = 0.1), and the block stays at rest. The friction force on the block is: ( )",
      image: "images/nov26_q39.jpg",
      options: ["30 N", "50 N", "20 N", "500 N"],
      answer: 2,
      explanation: "Since the block is at rest, vertical static friction balances its weight: f = mg = 2 × 10 = 20 N (less than max friction μF = 50 N)."
    },
    {
      num: 40,
      topic: "Conservation of Momentum",
      question: "A 0.2 kg ball moving at 8 m/s hits an identical ball at rest, and the two balls move on together. The kinetic energy lost in the collision is: ( )",
      options: ["6.4 J", "9.6 J", "1.6 J", "3.2 J"],
      answer: 3,
      explanation: "By momentum conservation: 0.2(8) = 0.4v' → v' = 4 m/s. Initial KE = ½(0.2)(8²) = 6.4 J. Final KE = ½(0.4)(4²) = 3.2 J. Loss = 6.4 - 3.2 = 3.2 J."
    },
    {
      num: 41,
      topic: "Electrostatics",
      question: "A point charge A of charge Q is in vacuum. A small test charge q (q ≪ Q) placed at point P, a distance r from A, experiences a force F from A. The field strength at P is: ( )",
      options: ["F / Q", "kq / r²", "F / q", "0"],
      answer: 2,
      explanation: "By definition, electric field strength is force per unit test charge: E = F / q."
    },
    {
      num: 42,
      topic: "Electrostatics",
      question: "In vacuum, a point charge q = -3 × 10⁻⁶ C is moved from point A to point B in an electric field, and the field does 6 × 10⁻⁴ J of positive work. The potential difference U_AB is: ( )",
      options: ["-50 V", "-200 V", "200 V", "50 V"],
      answer: 1,
      explanation: "U_AB = W_AB / q = (6 × 10⁻⁴) / (-3 × 10⁻⁶) = -200 V."
    },
    {
      num: 43,
      topic: "Electrostatics",
      question: "Two identical small metal balls in vacuum are a distance r apart. Ball A carries +8q and ball B carries -2q. They are touched together and then placed r/2 apart. The new Coulomb force is how many times the original one? ( )",
      options: ["16/9", "9/4", "4/9", "9/16"],
      answer: 1,
      explanation: "Original force F₁ ∝ |8q × -2q| / r² = 16q² / r². After touching, each has (+8q - 2q)/2 = +3q. At r/2: F₂ ∝ (3q)² / (r/2)² = 36q² / r². Ratio F₂ / F₁ = 36 / 16 = 9/4."
    },
    {
      num: 44,
      topic: "Electrostatics & Projectile Motion",
      question: "In a uniform electric field pointing horizontally to the right, an oil drop of mass m and charge +q leaves point A vertically upward with speed v. At its highest point B its speed is again v. The horizontal displacement from A to B is: ( )",
      image: "images/nov26_q44.jpg",
      options: ["v² / (2g)", "2v² / g", "v² / g", "v² / (4g)"],
      answer: 0,
      explanation: "Time to reach highest point: t = v / g. Since its horizontal speed at B is v, its average horizontal speed is v / 2. Horizontal displacement: x = (v/2) · t = v² / (2g)."
    },
    {
      num: 45,
      topic: "Electrostatics & Equilibrium",
      question: "A small ball A of mass 0.3 g and charge q = +1.7 × 10⁻⁷ C hangs on a thread in a horizontal uniform electric field. In equilibrium the thread makes 30° with the vertical (take √3 = 1.7). The field strength is: ( )",
      image: "images/nov26_q45.jpg",
      options: ["1.0 × 10⁵ N/C", "1.0 × 10⁴ N/C", "3.0 × 10⁵ N/C", "3.0 × 10⁴ N/C"],
      answer: 1,
      explanation: "qE = mg tan(30°) = (0.3 × 10⁻³)(10)(1 / 1.7) = 3 × 10⁻³ / 1.7. So E = (3 × 10⁻³) / (1.7 × 1.7 × 10⁻⁷) ≈ 1.0 × 10⁴ N/C."
    },
    {
      num: 46,
      topic: "Work & Energy",
      question: "A small body of mass m is thrown straight up with speed v₀. A constant air resistance f acts on it both going up and coming down. Its speed when it returns to the launch point is: ( )",
      options: [
        "2v₀ √((mg - f)/(mg + f))",
        "v₀ √((mg - f)/(mg + f))",
        "(v₀/2) √((mg - f)/(mg + f))",
        "v₀ √((mg - 2f)/(mg + 2f))"
      ],
      answer: 1,
      explanation: "Going up: ½mv₀² = (mg + f)h. Coming down: ½mv² = (mg - f)h. Dividing the two gives v²/v₀² = (mg - f)/(mg + f), so v = v₀ √((mg - f)/(mg + f))."
    },
    {
      num: 47,
      topic: "Electrostatics & Kinematics",
      question: "Two positively charged particles are released from rest on a smooth insulating horizontal surface. At any later moment, how are the ratio of their accelerations and the ratio of their speeds related? ( )",
      options: [
        "The ratio of accelerations changes with time",
        "a₁ / a₂ = v₁ / v₂",
        "The ratio of speeds gradually increases",
        "a₁ / a₂ > v₁ / v₂"
      ],
      answer: 1,
      explanation: "By Newton's Third Law they always experience equal and opposite forces F, so a₁/a₂ = m₂/m₁ is constant. By momentum conservation m₁v₁ = m₂v₂, so v₁/v₂ = m₂/m₁ = a₁/a₂."
    },
    {
      num: 48,
      topic: "Electrostatics & Equilibrium",
      question: "Metal ball B (charge Q₂) hangs from O on an insulating thread. Metal ball A (like charge Q₁) sits on an insulating stand. In equilibrium, A and B are at the same height, distance r apart, and the thread makes angle θ with the vertical. The tension in the thread is: ( )",
      image: "images/nov26_q48.jpg",
      options: [
        "kQ₁Q₂ / (r² sin θ)",
        "4kQ₁Q₂ sin θ / r²",
        "kQ₁Q₂ sin θ / r²",
        "4kQ₁Q₂ / (r² sin θ)"
      ],
      answer: 0,
      explanation: "Balancing horizontal forces on B: T sin θ = F_Coulomb = kQ₁Q₂ / r², so T = kQ₁Q₂ / (r² sin θ)."
    }
  ]
};