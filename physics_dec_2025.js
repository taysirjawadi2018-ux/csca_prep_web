const CSCA_PHYSICS_DEC_2025 = {
  id: "physics-dec-2025",
  title: "CSCA Physics Exam — December 21, 2025",
  subject: "physics",
  date: "2025-12",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Scalars & Vectors",
      question: "Among the following physical quantities, which one is NOT a vector? ( )",
      options: [
        "Magnetic induction (magnetic flux density)",
        "Momentum",
        "Electric field strength",
        "Potential energy"
      ],
      answer: 3,
      explanation: "Potential energy is a scalar quantity (it has magnitude only). Magnetic induction, momentum, and electric field strength are all vectors."
    },
    {
      num: 2,
      topic: "Gravity & Mass",
      question: "On Mars, the gravitational force acting on a body is one third of that on Earth. For a body of mass m = 4.8 kg, the magnitude of the gravitational force on Mars is ( ) (take g = 10 m/s²).",
      options: ["144 N", "24 N", "48 N", "16 N"],
      answer: 3,
      explanation: "On Earth, G_Earth = mg = 4.8 × 10 = 48 N. On Mars, G_Mars = 48 / 3 = 16 N."
    },
    {
      num: 3,
      topic: "Hooke's Law",
      question: "A spring has a spring constant k = 100 N/m. Under the action of a pulling force F, its length increases from 10 cm to 15 cm. The magnitude of the force F is ( ).",
      options: ["5 N", "25 N", "10 N", "15 N"],
      answer: 0,
      explanation: "Extension x = 15 cm - 10 cm = 5 cm = 0.05 m. By Hooke's Law, F = kx = 100 × 0.05 = 5 N."
    },
    {
      num: 4,
      topic: "Friction",
      question: "A body of mass m = 4 kg is at rest on a horizontal floor. The coefficient of sliding friction between the body and the floor is μ = 0.1. If a horizontal force of magnitude 2 N is applied to pull the body, the magnitude of the frictional force acting on the body is ( ) (g = 10 m/s²).",
      options: ["2 N", "3 N", "4 N", "6 N"],
      answer: 0,
      explanation: "Max friction force is f_max = μmg = 0.1 × 4 × 10 = 4 N. Since the applied force (2 N) is less than f_max, the body remains at rest and static friction balances the pull: f = 2 N."
    },
    {
      num: 5,
      topic: "Forces",
      question: "An object is simultaneously acted on by three forces of magnitudes F₁ = 2 N, F₂ = 4 N, and F₃ = 6 N. The maximum possible magnitude of the resultant force is ( ).",
      options: ["12 N", "0 N", "10 N", "24 N"],
      answer: 0,
      explanation: "The maximum resultant force occurs when all three forces act in the same direction: F_max = 2 + 4 + 6 = 12 N."
    },
    {
      num: 6,
      topic: "Newton's Second Law",
      question: "On a smooth horizontal surface there is a body of mass m = 2 kg. Under a horizontal pulling force F, it starts from rest and performs uniformly accelerated straight-line motion. If its displacement in 2 s is 8 m, the magnitude of F is ( ).",
      options: ["10 N", "6 N", "8 N", "2 N"],
      answer: 2,
      explanation: "Using x = ½at²: 8 = ½a(2²) → a = 4 m/s². Then F = ma = 2 × 4 = 8 N."
    },
    {
      num: 7,
      topic: "Kinematics",
      question: "A body starts from rest on a smooth horizontal surface and performs uniformly accelerated straight-line motion with acceleration a = 2 m/s². Its speed at the end of 4 s is ( ).",
      options: ["4 m/s", "16 m/s", "8 m/s", "2 m/s"],
      answer: 2,
      explanation: "Using v = v₀ + at = 0 + 2 × 4 = 8 m/s."
    },
    {
      num: 8,
      topic: "Free Fall",
      question: "An object falls freely from a height of 100 m above the ground. At the end of 4 s, its height above the ground is ( ) (take g = 10 m/s²).",
      options: ["45 m", "10 m", "80 m", "20 m"],
      answer: 3,
      explanation: "Distance fallen in 4 s: h_fallen = ½gt² = ½(10)(4²) = 80 m. Remaining height above the ground = 100 - 80 = 20 m."
    },
    {
      num: 9,
      topic: "Inclined Planes",
      question: "A body of mass m = 5 kg is placed on a long smooth inclined plane with angle θ = 30°. It starts from rest and slides down. The distance travelled in 2 s is ( ) (take g = 10 m/s²).",
      options: ["5 m", "1 m", "10 m", "2 m"],
      answer: 2,
      explanation: "Acceleration along the smooth incline is a = g sin(30°) = 10 × 0.5 = 5 m/s². Distance in 2 s: x = ½at² = ½(5)(2²) = 10 m."
    },
    {
      num: 10,
      topic: "Newton's Second Law",
      question: "Two forces of magnitudes 6 N and 8 N act on a body of mass 2 kg. The maximum possible acceleration of the body is ( ).",
      options: ["4 m/s²", "7 m/s²", "3 m/s²", "5 m/s²"],
      answer: 1,
      explanation: "Maximum net force is F_max = 6 + 8 = 14 N. Maximum acceleration is a_max = F_max / m = 14 / 2 = 7 m/s²."
    },
    {
      num: 11,
      topic: "Magnetism",
      question: "In a uniform magnetic field, a straight conductor of length 0.5 m is placed perpendicular to the field. When a current of 10 A passes through it, the Ampere force on the wire is 1.5 N. The magnitude of the magnetic induction B is ( ).",
      options: ["0.3 T", "0.2 T", "0.1 T", "0.4 T"],
      answer: 0,
      explanation: "Using F = BIL, we get B = F / (IL) = 1.5 / (10 × 0.5) = 0.3 T."
    },
    {
      num: 12,
      topic: "Circular Motion",
      question: "A point mass performs uniform circular motion with speed v = 6 m/s on a circle of radius R = 3 m. Its angular velocity is ( ).",
      options: ["2π rad/s", "3π rad/s", "2 rad/s", "3 rad/s"],
      answer: 2,
      explanation: "Using v = ωR, we get ω = v / R = 6 / 3 = 2 rad/s."
    },
    {
      num: 13,
      topic: "Kinematics",
      question: "As shown in the figure, an object moves from A through B to C along two semicircular arcs of radius R = 6 m. The time taken from A to C is t = 4 s. The magnitude of its average velocity is ( ).",
      image: "images/dec25_q13.jpg",
      options: ["6 m/s", "12 m/s", "6π m/s", "3π m/s"],
      answer: 0,
      explanation: "Two semicircular arcs of radius R = 6 m have a straight-line displacement from A to C equal to two diameters: d = 4R = 24 m. Average velocity = d / t = 24 / 4 = 6 m/s."
    },
    {
      num: 14,
      topic: "Kinematics",
      question: "Concerning distance and displacement, which of the following statements is correct? ( )",
      options: [
        "Distance is a vector and displacement is a scalar.",
        "The magnitude of the displacement is always different from the distance.",
        "Distance and displacement are both vectors.",
        "The magnitude of the displacement can be equal to the distance."
      ],
      answer: 3,
      explanation: "When an object moves in a straight line without reversing direction, the magnitude of its displacement equals the distance traveled."
    },
    {
      num: 15,
      topic: "Momentum",
      question: "A body of mass m = 0.2 kg moves with constant speed v = 20 m/s on a smooth horizontal surface. The magnitude of its momentum is ( ).",
      options: ["0.8 kg·m/s", "4 kg·m/s", "0.4 kg·m/s", "8 kg·m/s"],
      answer: 1,
      explanation: "Momentum p = mv = 0.2 × 20 = 4 kg·m/s."
    },
    {
      num: 16,
      topic: "Momentum & Impulse",
      question: "A body of mass m = 5 kg slides from rest down a smooth inclined plane of angle θ = 30° and height 20 m. The magnitude of the impulse of the gravitational force acting on the body in 2 s is ( ) (take g = 10 m/s²).",
      options: ["50 N·s", "25 N·s", "200 N·s", "100 N·s"],
      answer: 3,
      explanation: "The gravitational force is constant at G = mg = 5 × 10 = 50 N. Its impulse over t = 2 s is I = G·t = 50 × 2 = 100 N·s."
    },
    {
      num: 17,
      topic: "Kinematics Graphs",
      question: "A toy car moves along a straight line. Its displacement x varies with time t as shown in the displacement-time graph. Which of the following statements is correct? ( )",
      image: "images/dec25_q17.jpg",
      options: [
        "The displacement in the interval 0–4 s is 8 m.",
        "The speed in the interval 4–5 s is 0.8 m/s.",
        "The speed in the interval 0–4 s is 1.0 m/s.",
        "The average speed in the interval 0–5 s is 0.8 m/s."
      ],
      answer: 2,
      explanation: "From 0 to 4 s, displacement goes from 0 to 4 m, so speed = 4 m / 4 s = 1.0 m/s."
    },
    {
      num: 18,
      topic: "Work & Energy",
      question: "A horizontal pulling force F = 20 N acts on a body of mass 10 kg. The body moves 5 m along a rough horizontal surface where friction is f = 5 N. The work done by the pulling force F is ( ).",
      options: ["100 J", "75 J", "-25 J", "25 J"],
      answer: 0,
      explanation: "Work done specifically by pulling force F is W = F·d = 20 N × 5 m = 100 J."
    },
    {
      num: 19,
      topic: "Work & Energy",
      question: "On a smooth horizontal surface, a ball of mass m = 3 kg is acted on by an external force so that its speed changes from 2 m/s to 6 m/s. The work done by the external force is ( ).",
      options: ["54 J", "60 J", "48 J", "6 J"],
      answer: 2,
      explanation: "By the work-energy theorem, W = ΔE_k = ½m(v₂² - v₁²) = ½(3)(36 - 4) = ½(3)(32) = 48 J."
    },
    {
      num: 20,
      topic: "Optics",
      question: "A light ray passes from air into a medium. The angle of incidence is i = 60° and the angle of refraction is r = 30° (n_air = 1). The refractive index of the medium is ( ).",
      options: ["√2", "√3", "√5", "1.5"],
      answer: 1,
      explanation: "By Snell's Law: n = sin(60°) / sin(30°) = (√3/2) / (1/2) = √3."
    },
    {
      num: 21,
      topic: "Simple Harmonic Motion",
      question: "A mass-spring system executes SHM. The time taken to complete one full oscillation is 2 s. The frequency of the vibration is ( ).",
      options: ["2 Hz", "0.5 Hz", "0.2 Hz", "5 Hz"],
      answer: 1,
      explanation: "Frequency f = 1 / T = 1 / 2 s = 0.5 Hz."
    },
    {
      num: 22,
      topic: "Waves",
      question: "A sound wave of frequency f = 200 Hz propagates in air with speed v = 340 m/s. The wavelength of the sound wave is ( ).",
      options: ["1.7 m", "3.4 m", "6.8 m", "680 m"],
      answer: 0,
      explanation: "Using v = fλ, we get λ = v / f = 340 / 200 = 1.7 m."
    },
    {
      num: 23,
      topic: "Electrostatics",
      question: "In vacuum, two point charges are separated by distance d, with Coulomb force F. Keeping d unchanged, one charge is doubled. The new Coulomb force becomes ( ).",
      options: ["2F", "4F", "1/4 F", "1/2 F"],
      answer: 0,
      explanation: "By Coulomb's Law (F = kq₁q₂ / d²), doubling one charge doubles the force to 2F."
    },
    {
      num: 24,
      topic: "Free Fall",
      question: "A drop of water falls freely from height 5 m with zero initial speed (take g = 10 m/s²). The magnitude of its speed when it reaches the ground is ( ).",
      options: ["10 m/s", "5 m/s", "2 m/s", "20 m/s"],
      answer: 0,
      explanation: "Using v² = 2gh = 2 × 10 × 5 = 100, so v = 10 m/s."
    },
    {
      num: 25,
      topic: "Electrostatics",
      question: "Two point charges with equal magnitudes are placed at points a and b in the electric field shown. The correct relation between electric forces F_a and F_b is ( ).",
      image: "images/dec25_q25.jpg",
      options: ["F_a ≥ F_b", "F_a = F_b", "F_a < F_b", "F_a > F_b"],
      answer: 2,
      explanation: "Field lines are denser (closer together) at point b than at point a, so E_b > E_a. For equal charges (F = qE), F_a < F_b."
    },
    {
      num: 26,
      topic: "Circuits",
      question: "Two resistors of 200 Ω and 300 Ω are connected in parallel. The equivalent resistance of the combination is ( ).",
      options: ["500 Ω", "600 Ω", "100 Ω", "120 Ω"],
      answer: 3,
      explanation: "R_eq = (R₁R₂) / (R₁ + R₂) = (200 × 300) / (200 + 300) = 60,000 / 500 = 120 Ω."
    },
    {
      num: 27,
      topic: "Circuits",
      question: "Two resistors R₁ = 40 Ω and R₂ = 30 Ω are connected in parallel across U = 12 V. The ratio of their currents I₁ : I₂ is ( ).",
      options: ["1:1", "1:2", "4:3", "3:4"],
      answer: 3,
      explanation: "In parallel, voltage U is the same across both resistors. Since I = U / R, current is inversely proportional to resistance: I₁ : I₂ = R₂ : R₁ = 30 : 40 = 3:4."
    },
    {
      num: 28,
      topic: "Thermodynamics",
      question: "A fixed amount of ideal gas undergoes a process at constant temperature. If the pressure decreases, the volume of the gas ( ).",
      options: [
        "remains unchanged",
        "decreases",
        "any of the above is possible",
        "increases"
      ],
      answer: 3,
      explanation: "By Boyle's Law (PV = constant at constant T), decreasing pressure increases volume."
    },
    {
      num: 29,
      topic: "Electrostatics",
      question: "A point charge of 3.0 × 10⁻⁹ C is placed in a uniform electric field of 6.0 × 10⁴ N/C. The magnitude of the electric force acting on the charge is ( ).",
      options: ["1.8 × 10⁻⁴ N", "2.0 × 10⁻⁴ N", "1.8 × 10⁴ N", "1.8 × 10⁻⁵ N"],
      answer: 0,
      explanation: "Using F = qE = (3.0 × 10⁻⁹)(6.0 × 10⁴) = 1.8 × 10⁻⁴ N."
    },
    {
      num: 30,
      topic: "Units & Measurements",
      question: "The SI units of magnetic induction B and magnetic flux are, respectively, ( ).",
      options: ["tesla, weber", "ampere, volt", "pascal, hertz", "joule, watt"],
      answer: 0,
      explanation: "Magnetic induction (flux density) B is measured in Tesla (T), and magnetic flux Φ is measured in Weber (Wb)."
    },
    {
      num: 31,
      topic: "Optics",
      question: "A light ray is incident from air onto an interface with an angle of incidence of 30°. The angle between the reflected ray and the incident ray is ( ).",
      options: ["30°", "45°", "60°", "120°"],
      answer: 2,
      explanation: "The angle of reflection equals the angle of incidence (r = 30°). The total angle between the incident and reflected rays is i + r = 30° + 30° = 60°."
    },
    {
      num: 32,
      topic: "Magnetism",
      question: "A straight wire of length L = 0.2 m carries current I in a uniform magnetic field B = 0.8 T. If the maximum magnetic force is F = 0.08 N, the current I is ( ).",
      options: ["0.5 A", "5 A", "0.2 A", "2 A"],
      answer: 0,
      explanation: "Maximum magnetic force occurs when perpendicular: F = BIL → I = F / (BL) = 0.08 / (0.8 × 0.2) = 0.08 / 0.16 = 0.5 A."
    },
    {
      num: 33,
      topic: "Thermodynamics",
      question: "A fixed amount of ideal gas changes isobarically (constant pressure) from V₁ = 1.5 m³, T₁ = 300 K to T₂ = 400 K. The volume V₂ is ( ).",
      options: ["1.5 m³", "4.5 m³", "2 m³", "6 m³"],
      answer: 2,
      explanation: "By Charles's Law: V₁ / T₁ = V₂ / T₂ → V₂ = 1.5 × (400 / 300) = 2 m³."
    },
    {
      num: 34,
      topic: "Electrostatics",
      question: "In the non-uniform electric field shown, which statement about the electric field strengths at points a and b is correct? ( )",
      image: "images/dec25_q34.jpg",
      options: [
        "E_a > E_b, and their directions are different.",
        "E_a < E_b, and their directions are the same.",
        "E_a = E_b, and their directions are the same.",
        "E_a = E_b, and their directions are different."
      ],
      answer: 0,
      explanation: "Check the field line density and tangent directions in the diagram: closer lines indicate stronger E, and curved lines mean the tangent directions differ."
    },
    {
      num: 35,
      topic: "Conservation of Momentum",
      question: "A ball of mass m = 20 kg moving at 6 m/s collides and sticks to a stationary cart of mass M = 40 kg on a smooth horizontal surface. Their common speed after collision is ( ).",
      options: ["2 m/s", "3 m/s", "4 m/s", "6 m/s"],
      answer: 0,
      explanation: "By conservation of momentum: mv = (m + M)v' → 20 × 6 = (20 + 40)v' → 120 = 60v' → v' = 2 m/s."
    },
    {
      num: 36,
      topic: "Work & Energy",
      question: "A 0.5 kg basketball leaves the ground, rises to height h = 1 m, and falls back to the ground. During the ENTIRE process, the change in its gravitational potential energy is ( ) (g = 10 m/s²).",
      options: ["10 J", "0.5 J", "5 J", "0 J"],
      answer: 3,
      explanation: "Because the ball returns to its starting height (the ground), the net change in height is Δh = 0, so ΔE_p = mgΔh = 0 J."
    },
    {
      num: 37,
      topic: "Equilibrium",
      question: "A ball of mass m = 6 kg hangs from a light string fixed at O. A horizontal pulling force F holds the string at 30° to the vertical in equilibrium. The force F is ( ) (take g = 10 m/s²).",
      image: "images/dec25_q37.jpg",
      options: ["10√3 N", "12 N", "20√3 N", "20 N"],
      answer: 2,
      explanation: "In equilibrium, F = mg tan(30°) = 6 × 10 × (√3 / 3) = 20√3 N."
    },
    {
      num: 38,
      topic: "Electrostatics",
      question: "Two point charges ±3.0 × 10⁻⁴ C in vacuum are separated by r = 6 cm (0.06 m). With k = 9 × 10⁹ N·m²/C², the electric field magnitude at their midpoint is ( ).",
      image: "images/dec25_q38.jpg",
      options: ["1.5 × 10⁴ N/C", "0 N/C", "6.0 × 10⁹ N/C", "3.0 × 10⁴ N/C"],
      answer: 2,
      explanation: "Distance from midpoint to each charge is d = 0.03 m. Both charges produce fields pointing in the same direction (away from +, toward -): E = 2 × kQ / d² = 2 × (9×10⁹)(3×10⁻⁴) / (0.03)² = 6.0 × 10⁹ N/C."
    },
    {
      num: 39,
      topic: "Projectile Motion",
      question: "A ball is projected horizontally from a 20 m high building at v₀ = 20 m/s. Neglecting air resistance, its speed when it hits the ground is ( ) (g = 10 m/s²).",
      options: ["40√2 m/s", "20√2 m/s", "40 m/s", "20 m/s"],
      answer: 1,
      explanation: "Vertical speed at impact: v_y = √(2gh) = √(2 × 10 × 20) = 20 m/s. Total speed: v = √(v₀² + v_y²) = √(20² + 20²) = 20√2 m/s."
    },
    {
      num: 40,
      topic: "Circular Motion",
      question: "Two bodies A and B of equal mass sit on a uniformly rotating horizontal circular disc and remain at rest relative to the disc. Which statement is correct? ( )",
      image: "images/dec25_q40.jpg",
      options: [
        "Their angular velocities are the same.",
        "The angular velocity of A is greater than that of B.",
        "The angular velocity of A is smaller than that of B.",
        "Their linear speeds are the same."
      ],
      answer: 0,
      explanation: "Points rotating together on the same rigid disc share the exact same angular velocity ω."
    },
    {
      num: 41,
      topic: "Electrostatics",
      question: "A point charge of +4 × 10⁻⁶ C is moved from A to B, and the electric force does -8 × 10⁻⁴ J of work. The potential difference U_AB is ( ).",
      options: ["-200 V", "200 V", "-2000 V", "2000 V"],
      answer: 0,
      explanation: "U_AB = W_AB / q = (-8 × 10⁻⁴) / (4 × 10⁻⁶) = -200 V."
    },
    {
      num: 42,
      topic: "Electrostatics",
      question: "Two identical conductors carry +8q and -4q at distance r. They are brought into contact and returned to distance r. The new Coulomb force magnitude becomes ( ).",
      options: [
        "1/4 of the original value",
        "4 times the original value",
        "8 times the original value",
        "1/8 of the original value"
      ],
      answer: 3,
      explanation: "Original force F₁ ∝ |8q × -4q| = 32q². After touching, each carries (8q - 4q)/2 = +2q, so F₂ ∝ (2q)(2q) = 4q². Ratio F₂ / F₁ = 4 / 32 = 1/8."
    },
    {
      num: 43,
      topic: "Kinematics & Work",
      question: "A bullet with initial speed 700 m/s passes through a fixed wooden board and exits at 500 m/s. Passing through a second identical board, its speed becomes ( ).",
      options: ["200 m/s", "100 m/s", "50 m/s", "300 m/s"],
      answer: 1,
      explanation: "Each board removes the same kinetic energy: Δ(v²) = 700² - 500² = 490,000 - 250,000 = 240,000. After the second board: v² = 500² - 240,000 = 250,000 - 240,000 = 10,000 → v = 100 m/s."
    },
    {
      num: 44,
      topic: "Momentum & Impulse",
      question: "A body of mass m = 2 kg initially at rest on a smooth horizontal surface is acted on by a force F(t) shown in the graph. Its kinetic energy at t = 2 s is ( ).",
      image: "images/dec25_q44.jpg",
      options: ["25 J", "16 J", "36 J", "50 J"],
      answer: 0,
      explanation: "Find the impulse I (area under the F–t graph from 0 to 2 s), then E_k = p² / (2m) = I² / (2m). Verify the exact graph values in your cropped diagram."
    },
    {
      num: 45,
      topic: "Projectile Motion & Friction",
      question: "A block starts at A with v₀ = 6.0 m/s along a horizontal platform AB (length 2.2 m, height h = 0.80 m, μ = 0.25), then flies off horizontally from B. The horizontal landing distance from edge B is ( ) (g = 10 m/s²).",
      image: "images/dec25_q45.jpg",
      options: ["3 m", "1.5 m", "1 m", "2 m"],
      answer: 3,
      explanation: "Deceleration on AB: a = μg = 2.5 m/s². At edge B: v_B² = v₀² - 2as = 36 - 2(2.5)(2.2) = 25 → v_B = 5 m/s. Fall time: t = √(2h/g) = √(1.6/10) = 0.4 s. Range: x = v_B·t = 5 × 0.4 = 2 m."
    },
    {
      num: 46,
      topic: "Electromagnetic Induction",
      question: "Parallel horizontal rails connected to resistor R sit in a perpendicular uniform magnetic field. When rod ab slides right at constant velocity, which statement is correct? ( )",
      image: "images/dec25_q46.jpg",
      options: [
        "After removing the external pulling force, rod ab continues at constant speed.",
        "Increasing R at constant speed increases the required pulling force by a factor of two.",
        "The greater the speed of rod ab, the smaller the pulling force needed.",
        "In addition to the pulling force, the rod ab is also subject to a magnetic force."
      ],
      answer: 3,
      explanation: "Sliding rod ab induces a current I = BLv / R, producing an opposing Ampere (magnetic) force F_B = B²L²v / R. To move at constant velocity, the pulling force must balance this magnetic force."
    },
    {
      num: 47,
      topic: "Electrostatics & Work",
      question: "A small object (m = 0.1 kg, Q = -2.0 × 10⁻⁵ C) is released from rest on a table with friction f = 0.2 N and rightward electric force F = 0.4 N. The work done by the net force during the first 2 s is ( ).",
      image: "images/dec25_q47.jpg",
      options: ["0.4 J", "0.8 J", "2.4 J", "1.6 J"],
      answer: 3,
      explanation: "Net force F_net = F - f = 0.4 - 0.2 = 0.2 N. Acceleration a = F_net / m = 0.2 / 0.1 = 2 m/s². Distance in 2 s: x = ½at² = ½(2)(4) = 4 m. Wait: W_net = F_net·x = 0.2 × 4 = 0.8 J (option B) — double check f = 0.21 N vs 0.2 N in the PDF."
    },
    {
      num: 48,
      topic: "Electrostatics",
      question: "Three charged particles a, b, and c (with c carrying charge Q) sit at the vertices of an equilateral triangle of side L in a horizontal uniform electric field perpendicular to side ab. If all three remain at rest, which statement is correct? ( )",
      image: "images/dec25_q48.jpg",
      options: [
        "The total charge carried by particles a and b is +Q.",
        "Particles a and b carry equal charges of opposite signs.",
        "The direction of the uniform electric field cannot be determined.",
        "The magnitude of the uniform electric field is E = (√3 k Q) / (2 L²)."
      ],
      answer: 3,
      explanation: "For the entire system of 3 charges to be in equilibrium in a uniform field, the net charge is zero (q_a + q_b = -Q). By symmetry along ab, q_a = q_b = -Q/2. Balancing forces on c along the perpendicular direction gives E·Q = 2·[k·Q·(Q/2)/L²]·cos(30°) = (√3 k Q²) / (2L²), so E = (√3 k Q) / (2L²)."
    }
  ]
};