const CSCA_PHYSICS_MARCH_2026 = {
  id: "physics-march-2026",
  title: "CSCA Physics Exam — March 2026",
  titleZh: "CSCA 物理真题 — 2026年3月",
  subject: "physics",
  date: "2026-03",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Units & Measurements",
      topicZh: "单位与测量",
      question: "In the International System of Units (SI), the unit of force is ( ).",
      questionZh: "在国际单位制（SI）中，力的单位是（ ）。",
      options: ["Ohm (Ω)", "Newton (N)", "Watt (W)", "Joule (J)"],
      optionsZh: ["欧姆 (Ω)", "牛顿 (N)", "瓦特 (W)", "焦耳 (J)"],
      answer: 1,
      explanation: "The SI unit of force is the Newton (N), where 1 N = 1 kg·m/s². Ohm is resistance, Watt is power, and Joule is energy.",
      explanationZh: "力的国际单位制单位是牛顿（N），1 N = 1 kg·m/s²。欧姆是电阻单位，瓦特是功率单位，焦耳是能量单位。"
    },
    {
      num: 2,
      topic: "Scalars & Vectors",
      topicZh: "标量与矢量",
      question: "Among the kinematic quantities \"velocity, time, acceleration, speed,\" the number of vector quantities is ( ).",
      questionZh: "在运动学物理量“速度、时间、加速度、速率”中，矢量的个数是（ ）。",
      options: ["1", "4", "3", "2"],
      optionsZh: ["1", "4", "3", "2"],
      answer: 3,
      explanation: "Velocity and acceleration have both magnitude and direction (vectors). Time and speed have only magnitude (scalars). So there are 2 vector quantities.",
      explanationZh: "速度和加速度既有大小又有方向，是矢量；时间和速率只有大小没有方向，是标量。所以共有 2 个矢量。"
    },
    {
      num: 3,
      topic: "Gravity & Mass",
      topicZh: "重力与质量",
      question: "An object has a gravity (weight) of G = 60 N. Its mass is ( ) (g = 10 m/s²).",
      questionZh: "一物体受到的重力 G = 60 N，则其质量为（ ）（取 g = 10 m/s²）。",
      options: ["60 kg", "600 kg", "6 kg", "0.6 kg"],
      optionsZh: ["60 kg", "600 kg", "6 kg", "0.6 kg"],
      answer: 2,
      explanation: "Using G = mg, we get m = G / g = 60 / 10 = 6 kg.",
      explanationZh: "由 G = mg 得 m = G / g = 60 / 10 = 6 kg。"
    },
    {
      num: 4,
      topic: "Forces",
      topicZh: "力的合成",
      question: "The minimum resultant force of two forces 7 N and 8 N is ( ).",
      questionZh: "大小分别为 7 N 和 8 N 的两个力的合力最小值为（ ）。",
      options: ["3 N", "15 N", "7 N", "1 N"],
      optionsZh: ["3 N", "15 N", "7 N", "1 N"],
      answer: 3,
      explanation: "The minimum resultant occurs when two forces act in opposite directions: F_min = |F₁ - F₂| = |8 - 7| = 1 N.",
      explanationZh: "当两个力方向相反时合力最小：F_min = |F₁ - F₂| = |8 - 7| = 1 N。"
    },
    {
      num: 5,
      topic: "Kinematics",
      topicZh: "运动学",
      question: "An object starts from rest and undergoes uniformly accelerated linear motion. If its displacement during the first second is 2 m, its displacement during the second second is ( ).",
      questionZh: "一物体由静止开始做匀加速直线运动，若第 1 秒内的位移为 2 m，则第 2 秒内的位移为（ ）。",
      options: ["3 m", "8 m", "6 m", "4 m"],
      optionsZh: ["3 m", "8 m", "6 m", "4 m"],
      answer: 2,
      explanation: "From rest with constant acceleration, x₁ = ½a(1)² = 2 m, so a = 4 m/s². Displacements in consecutive equal seconds follow the 1 : 3 : 5 ratio, so x₂ = 3 × 2 m = 6 m.",
      explanationZh: "初速度为零的匀加速直线运动在连续相等时间内的位移之比为 1 : 3 : 5，所以第 2 秒内位移 x₂ = 3 × 2 m = 6 m。"
    },
    {
      num: 6,
      topic: "Free Fall",
      topicZh: "自由落体",
      question: "An object falls freely from a certain height and covers half of the total distance in the first second. The additional time needed to reach the ground is ( ).",
      questionZh: "一物体从某高度自由下落，在第 1 秒内下落了总高度的一半，则它落到地面还需要的时间为（ ）。",
      options: ["√2 - 1 s", "1 s", "√2 s", "1.5 s"],
      optionsZh: ["√2 - 1 s", "1 s", "√2 s", "1.5 s"],
      answer: 0,
      explanation: "Since h ∝ t², covering half the height takes t₁ = 1 s, so covering the full height takes total time t = √2 × 1 = √2 s. The additional time is t - t₁ = √2 - 1 s.",
      explanationZh: "由 h ∝ t² 可知，下落一半高度用时 1 s，则下落总高度用时为 √2 s，还需要的时间为 √2 - 1 s。"
    },
    {
      num: 7,
      topic: "Circular Motion",
      topicZh: "圆周运动",
      question: "An outdoor fitness device is shown in the figure. As the wheel rotates, the linear velocities at the points A and B (where B is closer to the center than A, or vice versa—check diagram) have a relation given by ( ).",
      questionZh: "如图所示为一种户外健身器材。当轮子转动时，A、B 两点（B 点比 A 点更靠近圆心，请结合图示核对）的线速度关系为（ ）。",
      image: "images/mar26_q7.jpg",
      options: ["Unable to determine", "v_B < v_A", "v_B > v_A", "v_B = v_A"],
      optionsZh: ["无法确定", "v_B < v_A", "v_B > v_A", "v_B = v_A"],
      answer: 1,
      explanation: "All points on a rigidly rotating wheel share the same angular velocity ω. Since v = ωr, the point farther from the axis has a greater linear velocity. With A on the outer rim and B closer to the center, v_B < v_A.",
      explanationZh: "同轴转动的轮子上各点角速度 ω 相同，由 v = ωr 可知离转轴越远线速度越大，因此 v_B < v_A。",
      note: "Refer to the original PDF figure for the exact positions of points A and B."
    },
    {
      num: 8,
      topic: "Newton's Second Law",
      topicZh: "牛顿第二定律",
      question: "A 4 kg object on a smooth horizontal surface is subject to a 20 N pulling force. Its acceleration is ( ).",
      questionZh: "光滑水平面上质量为 4 kg 的物体受到 20 N 的拉力作用，其加速度大小为（ ）。",
      options: ["20 m/s²", "10 m/s²", "2 m/s²", "5 m/s²"],
      optionsZh: ["20 m/s²", "10 m/s²", "2 m/s²", "5 m/s²"],
      answer: 3,
      explanation: "By Newton's second law, a = F / m = 20 N / 4 kg = 5 m/s².",
      explanationZh: "由牛顿第二定律 a = F / m = 20 / 4 = 5 m/s²。"
    },
    {
      num: 9,
      topic: "Momentum & Impulse",
      topicZh: "动量与冲量",
      question: "A 0.4 kg object is at rest on a 30° inclined plane. The impulse of the frictional force acting on the object over 5 s is ( ) (g = 10 m/s²).",
      questionZh: "质量为 0.4 kg 的物体静止在倾角为 30° 的斜面上，在 5 s 内摩擦力对该物体的冲量大小为（ ）（取 g = 10 m/s²）。",
      options: ["10√3 N·s", "20 N·s", "0", "10 N·s"],
      optionsZh: ["10√3 N·s", "20 N·s", "0", "10 N·s"],
      answer: 3,
      explanation: "Since the object is at rest, static friction balances the component of gravity along the incline: f = mg sin(30°) = 0.4 × 10 × 0.5 = 2 N. Over t = 5 s, the impulse is I = f·t = 2 × 5 = 10 N·s.",
      explanationZh: "物体静止，静摩擦力平衡重力沿斜面向下的分力：f = mg sin(30°) = 2 N。5 s 内冲量 I = f·t = 2 × 5 = 10 N·s。"
    },
    {
      num: 10,
      topic: "Magnetism",
      topicZh: "磁场与安培力",
      question: "In a uniform magnetic field, a straight wire with length 0.5 m is placed perpendicular to the direction of the magnetic field. When carrying a current of 10 A it experiences an Ampere force of 2 N. The magnitude of the magnetic flux density is ( ).",
      questionZh: "在匀强磁场中，长为 0.5 m 的直导线垂直磁场放置。通以 10 A 电流时受到 2 N 的安培力，则磁感应强度大小为（ ）。",
      options: ["0.4 T", "0.3 T", "0.1 T", "0.2 T"],
      optionsZh: ["0.4 T", "0.3 T", "0.1 T", "0.2 T"],
      answer: 0,
      explanation: "Since the wire is perpendicular to B, F = BIL. Thus B = F / (IL) = 2 / (10 × 0.5) = 0.4 T.",
      explanationZh: "由 F = BIL 得 B = F / (IL) = 2 / (10 × 0.5) = 0.4 T。"
    },
    {
      num: 11,
      topic: "Simple Harmonic Motion",
      topicZh: "简谐运动",
      question: "In the displacement-time graph of a simple harmonic vibration shown, points A and B are at the same displacement x on opposite sides of the peak. The relationship of the speeds at points A and B is ( ).",
      questionZh: "如图所示为某简谐运动的位移-时间图像，A、B 两点位于波峰两侧且位移 x 相同，则 A、B 两点速度大小的关系为（ ）。",
      image: "images/mar26_q11.jpg",
      options: ["v_A = v_B", "Cannot be compared", "v_A > v_B", "v_A < v_B"],
      optionsZh: ["v_A = v_B", "无法比较", "v_A > v_B", "v_A < v_B"],
      answer: 0,
      explanation: "Speed is the magnitude of the slope of the x–t graph. Because points A and B have the same displacement amplitude from equilibrium in SHM, their slopes have equal magnitude (opposite sign), so v_A = v_B.",
      explanationZh: "x–t 图像切线斜率的绝对值表示速率。A、B 两点关于波峰对称，斜率大小相等（方向相反），所以 v_A = v_B。"
    },
    {
      num: 12,
      topic: "Kinematics Graphs",
      topicZh: "运动学图像",
      question: "A toy car moves along a straight line from x = 0 to x = 4 m in 0–4 s, then returns to x = 0 from 4–5 s. Which of the following statements is correct?",
      questionZh: "一玩具车在 0–4 s 内从 x = 0 沿直线运动到 x = 4 m，4–5 s 内返回 x = 0。下列说法正确的是（ ）。",
      image: "images/mar26_q12.jpg",
      options: [
        "Within 0–4 seconds, the speed of the toy car is 1.0 m/s",
        "Within 0–5 seconds, the speed of the toy car is 0.8 m/s",
        "Within 0–4 seconds, the displacement of the toy car's movement is 8 m",
        "Within 0–5 seconds, the average speed of the toy car is 0.8 m/s"
      ],
      optionsZh: [
        "0–4 s 内，玩具车的速度为 1.0 m/s",
        "0–5 s 内，玩具车的速度为 0.8 m/s",
        "0–4 s 内，玩具车的位移为 8 m",
        "0–5 s 内，玩具车的平均速率为 0.8 m/s"
      ],
      answer: 0,
      explanation: "From 0 to 4 s, the displacement is Δx = 4 - 0 = 4 m, so the constant speed is v = 4 / 4 = 1.0 m/s. Over 0–5 s, total distance is 8 m (average speed = 8/5 = 1.6 m/s) and net displacement is 0.",
      explanationZh: "0–4 s 内位移为 4 m，速度为 4 / 4 = 1.0 m/s；0–5 s 内总路程为 8 m（平均速率为 1.6 m/s），合位移为 0。"
    },
    {
      num: 13,
      topic: "Conservation of Momentum",
      topicZh: "动量守恒",
      question: "A 4 kg cart moving at 3 m/s collides and couples with a stationary 3 kg cart. The total momentum after collision is ( ).",
      questionZh: "质量为 4 kg、速度为 3 m/s 的小车与静止的 3 kg 小车碰撞并粘在一起，碰后总动量大小为（ ）。",
      options: ["3 kg·m/s", "12 kg·m/s", "9 kg·m/s", "21 kg·m/s"],
      optionsZh: ["3 kg·m/s", "12 kg·m/s", "9 kg·m/s", "21 kg·m/s"],
      answer: 1,
      explanation: "By conservation of momentum, total momentum after collision equals total momentum before collision: p = m₁v₁ + m₂v₂ = (4)(3) + (3)(0) = 12 kg·m/s.",
      explanationZh: "由动量守恒定律，碰后总动量等于碰前总动量：p = 4×3 + 3×0 = 12 kg·m/s。",
      note: "Original PDF had a typo repeating '3 kg·m/s' for option C; cleaned here."
    },
    {
      num: 14,
      topic: "Kinematics Graphs",
      topicZh: "运动学图像",
      question: "The figure shows the displacement-time graph of two moving objects A and B. During 0–30 s, both start at the origin and meet at x = 30 m at t = 30 s. The average speeds v_A and v_B satisfy ( ).",
      questionZh: "如图所示为 A、B 两物体的位移-时间图像。在 0–30 s 内，两者都从原点出发并在 t = 30 s 时在 x = 30 m 处相遇，则它们的平均速度 v_A 与 v_B 满足（ ）。",
      image: "images/mar26_q14.jpg",
      options: ["v_A = v_B", "v_A < v_B", "v_A > v_B", "Cannot be compared"],
      optionsZh: ["v_A = v_B", "v_A < v_B", "v_A > v_B", "无法比较"],
      answer: 0,
      explanation: "Over the same time interval (0–30 s), both objects cover the same displacement (30 m) monotonically in the graph, so their average speeds are equal: v_A = v_B.",
      explanationZh: "在相同时间 0–30 s 内，两物体的位移均为 30 m，因此平均速度相等：v_A = v_B。",
      note: "Refer to the PDF diagram for the x–t curves of A and B."
    },
    {
      num: 15,
      topic: "Work & Energy",
      topicZh: "动能",
      question: "From the velocity-time graph of a 5 kg block: at t = 0 s, v = 2 m/s; at t = 6 s, v = 0 m/s. Its kinetic energy change (magnitude of loss) between t = 0 and t = 6 s is ( ).",
      questionZh: "由质量为 5 kg 的滑块的 v–t 图像可知：t = 0 时 v = 2 m/s，t = 6 s 时 v = 0 m/s。在 0–6 s 内其动能变化量（减少量）的大小为（ ）。",
      image: "images/mar26_q15.jpg",
      options: ["40 J", "30 J", "0 J", "10 J"],
      optionsZh: ["40 J", "30 J", "0 J", "10 J"],
      answer: 3,
      explanation: "Initial kinetic energy E_k0 = ½mv₀² = ½(5)(2²) = 10 J. Final kinetic energy E_k = ½(5)(0²) = 0 J. The magnitude of the change in kinetic energy is 10 J.",
      explanationZh: "初动能 E_k0 = ½(5)(2²) = 10 J，末动能 E_k = 0 J，动能变化量的大小为 10 J。"
    },
    {
      num: 16,
      topic: "Optics",
      topicZh: "光学",
      question: "When light enters a medium from air with angle of incidence i = 60° and angle of refraction r = 30° (n₁ = 1), the refractive index of the medium is ( ).",
      questionZh: "光从空气射入某种介质，入射角 i = 60°，折射角 r = 30°（n₁ = 1），则该介质的折射率为（ ）。",
      options: ["1.5", "√2", "√5", "√3"],
      optionsZh: ["1.5", "√2", "√5", "√3"],
      answer: 3,
      explanation: "By Snell's Law: n₁ sin i = n₂ sin r → 1 · sin(60°) = n₂ · sin(30°) → (√3 / 2) = n₂ · (1/2) → n₂ = √3.",
      explanationZh: "由折射定律 n₁ sin i = n₂ sin r，得 n₂ = sin(60°) / sin(30°) = √3。"
    },
    {
      num: 17,
      topic: "Kinematics Graphs",
      topicZh: "运动学图像",
      question: "Which of the following x–t graphs does NOT represent uniform linear motion? ( )",
      questionZh: "下列 x–t 图像中，不表示匀速直线运动的是（ ）。",
      options: ["A", "B", "C", "D"],
      optionsZh: ["A", "B", "C", "D"],
      optionImages: [
        "images/mar26_q17_a.jpg",
        "images/mar26_q17_b.jpg",
        "images/mar26_q17_c.jpg",
        "images/mar26_q17_d.jpg"
      ],
      answer: 1,
      explanation: "Uniform linear motion requires a constant non-zero velocity, which appears as a slanted straight line on an x–t graph. A horizontal line means the object is at rest (v = 0).",
      explanationZh: "匀速直线运动在 x–t 图像中表现为倾斜的直线，水平直线表示物体静止（v = 0）。",
      note: "Refer to the original PDF for the exact four x–t graph choices."
    },
    {
      num: 18,
      topic: "Kinematics",
      topicZh: "位移与路程",
      question: "A particle moving along a circular path of radius r completes one revolution and returns to the original position. Its displacement and distance traveled are, respectively, ( ).",
      questionZh: "一质点沿半径为 r 的圆周运动一周后回到原位置，其位移大小和路程分别为（ ）。",
      options: ["0, 0", "2πr, 0", "0, 2πr", "2πr, 2πr"],
      optionsZh: ["0, 0", "2πr, 0", "0, 2πr", "2πr, 2πr"],
      answer: 2,
      explanation: "Returning to the starting point means net displacement is 0. The distance traveled is one full circumference, 2πr.",
      explanationZh: "回到起点则合位移为 0，路程为一个圆周长 2πr。"
    },
    {
      num: 19,
      topic: "Waves",
      topicZh: "机械波",
      question: "A mechanical wave with frequency 40 Hz propagates at 280 m/s. Its wavelength is ( ).",
      questionZh: "频率为 40 Hz 的机械波以 280 m/s 的速度传播，其波长为（ ）。",
      options: ["7 m", "40 m", "240 m", "1/7 m"],
      optionsZh: ["7 m", "40 m", "240 m", "1/7 m"],
      answer: 0,
      explanation: "Using v = fλ, we get λ = v / f = 280 / 40 = 7 m.",
      explanationZh: "由 v = fλ 得 λ = v / f = 280 / 40 = 7 m。"
    },
    {
      num: 20,
      topic: "Free Fall",
      topicZh: "自由落体",
      question: "If a water droplet with zero initial velocity falls from a 5 m high eaves (neglecting air resistance), the speed when it hits the ground is ( ) (g = 10 m/s²).",
      questionZh: "一滴水从 5 m 高的屋檐由静止自由下落（不计空气阻力），落地时的速度大小为（ ）（取 g = 10 m/s²）。",
      options: ["10 m/s", "20 m/s", "5 m/s", "2 m/s"],
      optionsZh: ["10 m/s", "20 m/s", "5 m/s", "2 m/s"],
      answer: 0,
      explanation: "Using v² = 2gh = 2 × 10 × 5 = 100, so v = √100 = 10 m/s.",
      explanationZh: "由 v² = 2gh = 2 × 10 × 5 = 100，得 v = 10 m/s。"
    },
    {
      num: 21,
      topic: "Equilibrium",
      topicZh: "共点力平衡",
      question: "When an object is in equilibrium, it must be ( ).",
      questionZh: "当物体处于平衡状态时，它一定（ ）。",
      options: [
        "Moving in a straight line with constant velocity",
        "At rest",
        "With zero velocity",
        "With zero resultant force from concurrent forces"
      ],
      optionsZh: [
        "做匀速直线运动",
        "处于静止状态",
        "速度为零",
        "所受共点力的合力为零"
      ],
      answer: 3,
      explanation: "An object in translational equilibrium can either be at rest OR moving at constant velocity in a straight line. The universal condition is that the net (resultant) force is zero.",
      explanationZh: "平衡状态包括静止和匀速直线运动，其共同条件是物体所受合外力为零。"
    },
    {
      num: 22,
      topic: "Work & Energy",
      topicZh: "功的计算",
      question: "A block moves a distance x₀ horizontally to the right under a force F at angle α to the horizontal. The work done by F is ( ).",
      questionZh: "滑块在与水平方向成 α 角的力 F 作用下水平向右移动距离 x₀，力 F 做的功为（ ）。",
      image: "images/mar26_q22.jpg",
      options: ["F x₀ cos α", "F x₀ / sin α", "F x₀ sin α", "F x₀ / cos α"],
      optionsZh: ["F x₀ cos α", "F x₀ / sin α", "F x₀ sin α", "F x₀ / cos α"],
      answer: 0,
      explanation: "Work done by a constant force is W = F · d · cos α = F x₀ cos α.",
      explanationZh: "恒力做功公式为 W = F · d · cos α = F x₀ cos α。"
    },
    {
      num: 23,
      topic: "Projectile Motion",
      topicZh: "抛体运动",
      question: "Which diagram correctly shows the velocity (v) and acceleration (a) directions of a projectile? ( )",
      questionZh: "下列各图中，正确表示抛体运动速度 (v) 和加速度 (a) 方向的是（ ）。",
      options: ["A", "B", "C", "D"],
      optionsZh: ["A", "B", "C", "D"],
      optionImages: [
        "images/mar26_q23_a.jpg",
        "images/mar26_q23_b.jpg",
        "images/mar26_q23_c.jpg",
        "images/mar26_q23_d.jpg"
      ],
      answer: 2,
      explanation: "For a projectile in free fall, velocity v is always tangent to the parabolic path, while acceleration a = g is always constant and vertically downward.",
      explanationZh: "抛体运动中速度 v 始终沿轨迹切线方向，加速度 a = g 始终竖直向下。"
    },
    {
      num: 24,
      topic: "Hooke's Law",
      topicZh: "胡克定律",
      question: "A light spring, within its elastic limit, produces 8.0 N of force at a 4.0 cm extension. When compressed 1.0 cm, its force is ( ).",
      questionZh: "一轻质弹簧在弹性限度内伸长 4.0 cm 时弹力为 8.0 N。当它被压缩 1.0 cm 时，弹力大小为（ ）。",
      options: ["4.0 N", "2.0 N", "8.0 N", "6.0 N"],
      optionsZh: ["4.0 N", "2.0 N", "8.0 N", "6.0 N"],
      answer: 1,
      explanation: "By Hooke's Law (F = kx), k = 8.0 N / 4.0 cm = 2.0 N/cm. For a compression of 1.0 cm, F = 2.0 × 1.0 = 2.0 N.",
      explanationZh: "由胡克定律 F = kx 得 k = 8.0 / 4.0 = 2.0 N/cm。压缩 1.0 cm 时 F = 2.0 × 1.0 = 2.0 N。"
    },
    {
      num: 25,
      topic: "Thermodynamics",
      topicZh: "玻意耳定律",
      question: "For a certain mass of ideal gas with its temperature kept constant and pressure reduced, its volume would ( ).",
      questionZh: "一定质量的理想气体在温度不变的条件下，若压强减小，其体积会（ ）。",
      options: ["decrease", "remain unchanged", "increase", "all options above are possible"],
      optionsZh: ["减小", "保持不变", "增大", "以上选项都有可能"],
      answer: 2,
      explanation: "By Boyle's Law (PV = constant at constant T), reducing the pressure causes the volume to increase.",
      explanationZh: "由玻意耳定律（等温下 PV = 恒量）可知，压强减小时体积增大。"
    },
    {
      num: 26,
      topic: "Electric Current",
      topicZh: "电流与欧姆定律",
      question: "A resistor of resistance R has voltage U applied across it. The graph of charge q passing through its cross-section versus time t has a slope representing ( ).",
      questionZh: "阻值为 R 的电阻两端加电压 U，通过其横截面的电荷量 q 随时间 t 变化的图像斜率表示（ ）。",
      image: "images/mar26_q26.jpg",
      options: ["R", "U / R", "1 / R", "U"],
      optionsZh: ["R", "U / R", "1 / R", "U"],
      answer: 1,
      explanation: "The slope of a q–t graph is Δq / Δt = I (current). By Ohm's Law, I = U / R.",
      explanationZh: "q–t 图像的斜率表示电流 I = Δq / Δt，由欧姆定律得 I = U / R。"
    },
    {
      num: 27,
      topic: "Electromagnetic Induction",
      topicZh: "法拉第电磁感应定律",
      question: "For a single-turn coil with magnetic flux decreasing uniformly by 2 Wb each second, which description is correct? ( )",
      questionZh: "一个单匝线圈的磁通量每秒均匀减少 2 Wb，下列说法正确的是（ ）。",
      options: [
        "No electromotive force is induced",
        "Induced electromotive force increases by 2 V each second",
        "Induced electromotive force decreases by 2 V each second",
        "Induced electromotive force remains constant"
      ],
      optionsZh: [
        "没有产生感应电动势",
        "感应电动势每秒增加 2 V",
        "感应电动势每秒减少 2 V",
        "感应电动势保持恒定"
      ],
      answer: 3,
      explanation: "By Faraday's Law, E = N |ΔΦ/Δt| = 1 × 2 = 2 V. Since the rate of change of flux is uniform, the induced EMF remains constant at 2 V.",
      explanationZh: "由法拉第电磁感应定律 E = N|ΔΦ/Δt| = 1 × 2 = 2 V。因磁通量均匀变化，感应电动势恒定不变。"
    },
    {
      num: 28,
      topic: "Optics",
      topicZh: "光的反射",
      question: "A light ray strikes a mirror at 30° to the mirror surface (as shown in the figure). The angle of reflection is ( ).",
      questionZh: "如图所示，一束光以与镜面成 30° 角射向平面镜，则反射角为（ ）。",
      image: "images/mar26_q28.jpg",
      options: ["0°", "60°", "45°", "30°"],
      optionsZh: ["0°", "60°", "45°", "30°"],
      answer: 1,
      explanation: "The angle of incidence is measured from the normal to the surface: i = 90° - 30° = 60°. By the law of reflection, r = i = 60°.",
      explanationZh: "入射角是入射光线与法线的夹角：i = 90° - 30° = 60°。由反射定律得反射角 r = i = 60°。"
    },
    {
      num: 29,
      topic: "Electrostatics",
      topicZh: "点电荷电场",
      question: "In vacuum, points A and B are at distances r and 3r from point charge Q respectively. The ratio of their electric field strengths E_A : E_B is ( ).",
      questionZh: "真空中 A、B 两点到点电荷 Q 的距离分别为 r 和 3r，则两点的电场强度大小之比 E_A : E_B 为（ ）。",
      options: ["1:9", "3:1", "9:1", "1:3"],
      optionsZh: ["1:9", "3:1", "9:1", "1:3"],
      answer: 2,
      explanation: "Since E = kQ / r² is inversely proportional to r², E_A / E_B = (3r)² / r² = 9 / 1, or 9:1.",
      explanationZh: "由 E = kQ / r² 可知场强与距离平方成反比，所以 E_A : E_B = (3r)² : r² = 9 : 1。"
    },
    {
      num: 30,
      topic: "Electrostatics",
      topicZh: "匀强电场电势差",
      question: "In a uniform electric field E, a thin rod ab of length L makes angle θ with the field. The potential difference between ends a and b is ( ).",
      questionZh: "在匀强电场 E 中，长为 L 的细杆 ab 与电场方向成 θ 角，则 a、b 两端之间的电势差大小为（ ）。",
      image: "images/mar26_q30.jpg",
      options: ["EL sin θ", "0", "EL cos θ", "EL"],
      optionsZh: ["EL sin θ", "0", "EL cos θ", "EL"],
      answer: 2,
      explanation: "In a uniform electric field, U = E·d, where d = L cos θ is the projection of the length along the direction of the field. Thus U = EL cos θ.",
      explanationZh: "沿电场方向的距离 d = L cos θ，因此电势差 U = E·d = EL cos θ。"
    },
    {
      num: 31,
      topic: "Optics",
      topicZh: "全反射",
      question: "A ray of light enters the surface of glass (n = √2) from air. Total internal reflection would occur when the angle of incidence i exceeds ( ).",
      questionZh: "一束光从空气射入玻璃（n = √2），当入射角 i 超过多少时会发生全反射？（ ）",
      image: "images/mar26_q31.jpg",
      options: ["45°", "30°", "Total internal reflection would not occur", "60°"],
      optionsZh: ["45°", "30°", "不会发生全反射", "60°"],
      answer: 2,
      explanation: "Total internal reflection can only occur when light travels from a denser medium to a less dense medium (e.g., glass to air), NOT from air into glass.",
      explanationZh: "全反射只能发生在光从光密介质射向光疏介质时，光从空气射入玻璃不会发生全反射。"
    },
    {
      num: 32,
      topic: "Thermodynamics",
      topicZh: "气体状态图像",
      question: "In the P–T graph of an ideal gas: first the line goes straight through the origin toward lower T and P, then it moves vertically upward at constant T. The volume of the gas is ( ).",
      questionZh: "一定质量的理想气体在 P–T 图像中：先沿过原点的直线向 T、P 减小的方向变化，再在温度不变下竖直向上变化。其体积变化对应哪幅图？（ ）",
      options: ["A", "B", "C", "D"],
      optionsZh: ["A", "B", "C", "D"],
      optionImages: [
        "images/mar26_q32_a.jpg",
        "images/mar26_q32_b.jpg",
        "images/mar26_q32_c.jpg",
        "images/mar26_q32_d.jpg"
      ],
      answer: 0,
      explanation: "A straight line through the origin on a P–T graph means P/T = constant, so volume V is constant. Then, at constant T, pressure P increases vertically, so by Boyle's Law V decreases.",
      explanationZh: "P–T 图像中过原点的直线表示等容变化（V 不变）；随后温度不变、压强增大，由玻意耳定律可知体积 V 减小。"
    },
    {
      num: 33,
      topic: "Magnetism",
      topicZh: "安培力",
      question: "A 0.20 m straight wire carrying a 2.0 A current in a 0.50 T uniform magnetic field CANNOT experience an Ampere force of ( ).",
      questionZh: "长为 0.20 m、通有 2.0 A 电流的直导线置于 0.50 T 的匀强磁场中，它受到的安培力大小不可能是（ ）。",
      options: ["0.10 N", "0 N", "0.40 N", "0.20 N"],
      optionsZh: ["0.10 N", "0 N", "0.40 N", "0.20 N"],
      answer: 2,
      explanation: "The Ampere force is F = BIL sin θ, which ranges from 0 (when θ = 0°) up to F_max = BIL = 0.50 × 2.0 × 0.20 = 0.20 N (when θ = 90°). Thus 0.40 N is impossible.",
      explanationZh: "安培力范围为 0 ≤ F ≤ BIL = 0.50 × 2.0 × 0.20 = 0.20 N，因此不可能是 0.40 N。"
    },
    {
      num: 34,
      topic: "Electrostatics",
      topicZh: "电场线",
      question: "In the electric field line diagram shown, lines are closer together near point a and spread farther apart near point b. Which statement is correct? ( )",
      questionZh: "在如图所示的电场线图中，a 点附近电场线较密，b 点附近较疏，下列说法正确的是（ ）。",
      image: "images/mar26_q34.jpg",
      options: [
        "The electric field strength at point a is greater than that at point b",
        "The electric field strength at points a and b is the same",
        "This electric field is a uniform electric field",
        "The electric field strength at point b is greater than that at point a"
      ],
      optionsZh: [
        "a 点的电场强度大于 b 点",
        "a、b 两点的电场强度相同",
        "该电场是匀强电场",
        "b 点的电场强度大于 a 点"
      ],
      answer: 0,
      explanation: "Denser electric field lines indicate a stronger electric field. Because the lines are more closely spaced near a than near b, E_a > E_b.",
      explanationZh: "电场线越密集，场强越大，因此 E_a > E_b。"
    },
    {
      num: 35,
      topic: "Electromagnetic Induction",
      topicZh: "电磁感应现象",
      question: "In Faraday's electromagnetic induction coil experiment, which of the following does NOT cause the pointer of the ammeter to deflect? ( )",
      questionZh: "在法拉第电磁感应线圈实验中，下列哪项操作不会使电流表指针发生偏转？（ ）",
      image: "images/mar26_q35.jpg",
      options: [
        "When opening the switch",
        "Keeping the switch closed",
        "When closing the switch",
        "When adjusting the rheostat"
      ],
      optionsZh: [
        "断开开关瞬间",
        "保持开关闭合",
        "闭合开关瞬间",
        "调节滑动变阻器时"
      ],
      answer: 1,
      explanation: "An induced current requires a *changing* magnetic flux. Keeping the switch closed with constant resistance produces a steady current and constant magnetic flux, so no current is induced.",
      explanationZh: "产生感应电流的条件是磁通量发生变化。保持开关闭合且电阻不变时磁通量恒定，不会产生感应电流。"
    },
    {
      num: 36,
      topic: "Work & Energy",
      topicZh: "重力势能图像",
      question: "In free fall, let E_p be gravitational potential energy and h be the distance fallen from rest (with ground as zero potential). Which graph correctly shows E_p vs. h? ( )",
      questionZh: "自由落体运动中，以地面为零势能面，E_p 为重力势能，h 为从静止下落的距离。下列哪幅图正确表示 E_p 随 h 的变化关系？（ ）",
      image: "images/mar26_q36.jpg",
      options: [
        "Straight line sloping downward from E_p0 to 0",
        "Curve sloping downward",
        "Straight line sloping upward from 0",
        "Horizontal line"
      ],
      optionsZh: [
        "从 E_p0 向下倾斜到 0 的直线",
        "向下弯曲的曲线",
        "从 0 向上倾斜的直线",
        "水平直线"
      ],
      answer: 0,
      explanation: "E_p = mg(H - h) = mgH - mgh. As the fallen distance h increases, E_p decreases linearly with a constant negative slope (-mg).",
      explanationZh: "由 E_p = mgH - mgh 可知，E_p 随下落距离 h 线性减小，图像是一条斜率为 -mg 的向下倾斜直线。",
      note: "Refer to the original PDF for the exact four graph options."
    },
    {
      num: 37,
      topic: "Friction",
      topicZh: "静摩擦力",
      question: "A 10 kg object remains stationary on a rough horizontal surface under opposite horizontal forces F₁ = 18 N (right) and F₂ = 10 N (left). If μ = 0.2 and g = 10 m/s², the friction force on the object is ( ).",
      questionZh: "质量为 10 kg 的物体在粗糙水平面上受向右的 F₁ = 18 N 和向左的 F₂ = 10 N 作用保持静止。已知 μ = 0.2，g = 10 m/s²，则物体受到的摩擦力为（ ）。",
      image: "images/mar26_q37.jpg",
      options: [
        "10 N, towards the right",
        "8 N, towards the left",
        "20 N, towards the left",
        "18 N, towards the left"
      ],
      optionsZh: [
        "10 N，向右",
        "8 N，向左",
        "20 N，向左",
        "18 N，向左"
      ],
      answer: 1,
      explanation: "Max static friction is μmg = 0.2 × 10 × 10 = 20 N. Since the object stays stationary, static friction balances the net applied force: F₁ - F₂ = 18 - 10 = 8 N to the right, so friction is 8 N to the left.",
      explanationZh: "最大静摩擦力 μmg = 20 N。因物体静止，静摩擦力与两拉力的合力平衡：18 - 10 = 8 N（向右），故摩擦力为 8 N，方向向左。"
    },
    {
      num: 38,
      topic: "Work & Energy",
      topicZh: "机械能损失",
      question: "An object of mass m falls from rest with constant air resistance, achieving an acceleration of (4/5)g. When falling a distance h, its mechanical energy loss is ( ).",
      questionZh: "质量为 m 的物体从静止下落，受到恒定空气阻力作用，加速度为 (4/5)g。下落高度 h 过程中，其机械能损失为（ ）。",
      options: ["(1/5)mgh", "(4/5)mgh", "0", "mgh"],
      optionsZh: ["(1/5)mgh", "(4/5)mgh", "0", "mgh"],
      answer: 0,
      explanation: "By Newton's second law: mg - f = ma = (4/5)mg, so air resistance f = (1/5)mg. The mechanical energy lost equals the work done against air resistance: ΔE = f·h = (1/5)mgh.",
      explanationZh: "由 mg - f = (4/5)mg 得阻力 f = (1/5)mg，机械能损失等于克服阻力做的功：ΔE = f·h = (1/5)mgh。",
      note: "PDF OCR distorted '4/5 g' slightly; verified from the answer choices."
    },
    {
      num: 39,
      topic: "Electrostatics",
      topicZh: "电场线分布",
      question: "In the electric field line diagrams (A: radial inward/outward, B: dipole between two opposite charges, C: two equal charges repelling, D: parallel evenly spaced arrows pointing right), which statement is correct? ( )",
      questionZh: "关于各电场线示意图（A：径向分布，B：等量异种电荷间，C：等量同种电荷间，D：向右的平行等距直线），下列说法正确的是（ ）。",
      image: "images/mar26_q39.jpg",
      options: [
        "Diagram B shows the field of two equal but opposite point charges",
        "Diagram A shows the field of a negative point charge",
        "Diagram C shows the field of two equal negative point charges",
        "Diagram D shows the field between two plates of a charged parallel plate capacitor"
      ],
      optionsZh: [
        "图 B 表示两个等量异种点电荷的电场",
        "图 A 表示负点电荷的电场",
        "图 C 表示两个等量负点电荷的电场",
        "图 D 表示带电平行板电容器两板间的电场"
      ],
      answer: 0,
      explanation: "Field lines originate from positive charges and terminate on negative charges. Diagram B shows field lines arching continuously from one charge to the other, representing an electric dipole (two equal and opposite charges).",
      explanationZh: "电场线从正电荷出发终止于负电荷，图 B 表示两个等量异种点电荷形成的电场。"
    },
    {
      num: 40,
      topic: "Circular Motion",
      topicZh: "同轴转动",
      question: "Two objects A and B of equal mass sit at different radii on a horizontal disk rotating uniformly around a vertical axis, remaining stationary relative to the disk. Then ( ).",
      questionZh: "质量相等的 A、B 两物体放在绕竖直轴匀速转动的水平圆盘上的不同半径处，且相对圆盘静止，则（ ）。",
      image: "images/mar26_q40.jpg",
      options: [
        "The angular velocity of A is the same as B",
        "The angular velocity of A is smaller than that of B",
        "The linear velocity of A is the same as B",
        "The angular velocity of A is greater than that of B"
      ],
      optionsZh: [
        "A 和 B 的角速度相同",
        "A 的角速度小于 B 的角速度",
        "A 和 B 的线速度相同",
        "A 的角速度大于 B 的角速度"
      ],
      answer: 0,
      explanation: "All points rotating together on the same rigid disk complete the same angle in the same time, so they have the same angular velocity ω (while linear velocity v = ωr differs with radius).",
      explanationZh: "同轴转动的物体具有相同的角速度 ω（线速度 v = ωr 随半径不同而不同）。"
    },
    {
      num: 41,
      topic: "Electrostatics",
      topicZh: "库仑定律",
      question: "Two identical metal spheres carry -Q and +3Q respectively. At distance r, their Coulomb force is F. After touching and separating to distance r/2, their new Coulomb force is ( ).",
      questionZh: "两个相同的金属小球分别带电 -Q 和 +3Q，相距 r 时库仑力为 F。接触后再分开到距离 r/2 处，它们之间的库仑力变为（ ）。",
      options: ["12F", "(4/3)F", "(3/4)F", "(1/12)F"],
      optionsZh: ["12F", "(4/3)F", "(3/4)F", "(1/12)F"],
      answer: 1,
      explanation: "Initial force: F = k(Q)(3Q)/r² = 3kQ²/r². After touching, charge splits equally: (-Q + 3Q)/2 = +Q on each. At distance r/2: F' = k(Q)(Q)/(r/2)² = 4kQ²/r² = (4/3)F.",
      explanationZh: "初始 F = 3kQ²/r²。接触平分后各带 +Q，相距 r/2 时 F' = kQ²/(r/2)² = 4kQ²/r² = (4/3)F。"
    },
    {
      num: 42,
      topic: "Electrostatics",
      topicZh: "电势能与电场力做功",
      question: "In the electric field of a positive point charge Q, the potential difference between A (closer) and B (farther) is U. When a positive charge q is moved from B to A, then ( ).",
      questionZh: "在正点电荷 Q 的电场中，A 点（较近）与 B 点（较远）间的电势差为 U。将正电荷 q 从 B 移到 A 时（ ）。",
      image: "images/mar26_q42.jpg",
      options: [
        "External force does work qU to overcome electric field force, and increases potential energy by qU",
        "External force does work QU to overcome electric field force, and decreases potential energy by QU",
        "External force does work qU to overcome electric field force, and increases potential energy by QU",
        "External force does work QU to overcome electric field force, and increases potential energy by qU"
      ],
      optionsZh: [
        "外力克服电场力做功 qU，电势能增加 qU",
        "外力克服电场力做功 QU，电势能减少 QU",
        "外力克服电场力做功 qU，电势能增加 QU",
        "外力克服电场力做功 QU，电势能增加 qU"
      ],
      answer: 0,
      explanation: "Moving a positive charge q closer to +Q moves against the repulsive electric force, so an external agent must do positive work W = qU, increasing the system's electric potential energy by qU.",
      explanationZh: "将正电荷 q 移近 +Q 需克服斥力做功 W = qU，系统电势能增加 qU。"
    },
    {
      num: 43,
      topic: "Circuits",
      topicZh: "串并联电路",
      question: "Three identical resistors are connected in series or in parallel. The minimum combined resistance among all combinations is 9 Ω. The resistance of a single resistor is ( ).",
      questionZh: "三个相同的电阻进行串联或并联组合，所有组合中最小的总电阻为 9 Ω，则单个电阻的阻值为（ ）。",
      options: ["18 Ω", "27 Ω", "3 Ω", "9 Ω"],
      optionsZh: ["18 Ω", "27 Ω", "3 Ω", "9 Ω"],
      answer: 1,
      explanation: "Minimum resistance is achieved in parallel: R_eq = R / 3 = 9 Ω → R = 27 Ω.",
      explanationZh: "三个电阻并联时总电阻最小：R_eq = R / 3 = 9 Ω，解得 R = 27 Ω。",
      note: "Original PDF OCR showed '90' instead of '9 Ω' and '92' instead of '9 Ω'; fixed here."
    },
    {
      num: 44,
      topic: "Kinematics",
      topicZh: "牛顿运动定律",
      question: "A smooth wedge M with a horizontal top surface sits on a fixed incline plane. A smooth ball m rests on top of the wedge. When M is released from rest, before the ball hits the slope, the ball's trajectory is ( ).",
      questionZh: "上表面水平的光滑斜面体 M 放在固定斜面上，光滑小球 m 静止在 M 的上表面。将 M 由静止释放，在小球碰到斜面前，其运动轨迹为（ ）。",
      image: "images/mar26_q44.jpg",
      options: [
        "Irregular curve",
        "Straight line along the slope downwards",
        "Parabola",
        "Straight line vertically downwards"
      ],
      optionsZh: [
        "不规则曲线",
        "沿斜面向下的直线",
        "抛物线",
        "竖直向下的直线"
      ],
      answer: 3,
      explanation: "Because the top surface is smooth, no horizontal force acts on the ball m. With zero initial horizontal velocity, the ball only experiences vertical forces (gravity and normal force) and therefore moves in a straight line vertically downwards.",
      explanationZh: "因上表面光滑，小球在水平方向不受力，且水平初速度为零，只受竖直方向的力，所以沿竖直向下的直线运动。"
    },
    {
      num: 45,
      topic: "Lenz's Law",
      topicZh: "楞次定律",
      question: "When a bar magnet (N pole pointing down, S pole pointing up) passes vertically downward through a fixed coil from top to bottom, ( ).",
      questionZh: "条形磁铁（N 极朝下，S 极朝上）自上而下竖直穿过固定线圈时，（ ）。",
      image: "images/mar26_q45.jpg",
      options: [
        "The induced current has direction b → (G) → a first, then a → (G) → b",
        "The induced current has direction a → (G) → b first, then b → (G) → a",
        "When the S pole moves away from the coil at the bottom, it will be subject to a repulsive force by the coil",
        "When the N pole approaches the coil at the top, it will be subject to an attractive force by the coil"
      ],
      optionsZh: [
        "感应电流方向先是 b → (G) → a，后是 a → (G) → b",
        "感应电流方向先是 a → (G) → b，后是 b → (G) → a",
        "S 极从下方离开线圈时受到线圈的排斥力",
        "N 极从上方靠近线圈时受到线圈的吸引力"
      ],
      answer: 0,
      explanation: "By Lenz's law, when the N pole enters from above, the downward flux increases, so the coil induces an upward magnetic field (current flows b → G → a, producing a repelling N pole on top). As the S pole leaves at the bottom, the downward flux decreases, reversing the induced current to a → G → b.",
      explanationZh: "由楞次定律，N 极进入时向下磁通量增大，电流方向为 b → G → a；S 极离开时向下磁通量减小，电流反向为 a → G → b。"
    },
    {
      num: 46,
      topic: "Inclined Planes & Friction",
      topicZh: "斜面与平衡",
      question: "An object moves uniformly upward along a 30° incline pulled by a rope parallel to the plane. If μ = √3 / 3, g = 10 m/s², and max rope tension is 1500 N, the maximum mass is ( ).",
      questionZh: "用平行于 30° 斜面的绳子拉物体沿斜面匀速向上运动。已知 μ = √3 / 3，g = 10 m/s²，绳子最大拉力为 1500 N，则物体的最大质量为（ ）。",
      options: ["200√3 kg", "100√3 kg", "200 kg", "150 kg"],
      optionsZh: ["200√3 kg", "100√3 kg", "200 kg", "150 kg"],
      answer: 3,
      explanation: "At constant velocity: T = mg sin(30°) + μmg cos(30°) = mg(0.5) + (√3/3)mg(√3/2) = 0.5mg + 0.5mg = mg. With T_max = 1500 N and g = 10 m/s², m = 1500 / 10 = 150 kg.",
      explanationZh: "匀速上滑时 T = mg sin30° + μmg cos30° = 0.5mg + 0.5mg = mg。当 T_max = 1500 N 时，m = 150 kg。"
    },
    {
      num: 47,
      topic: "Electromagnetic Induction",
      topicZh: "电磁感应",
      question: "Parallel horizontal metal rails are connected to a resistor R in a vertical uniform magnetic field. A frictionless conducting rod ab moves uniformly to the right. Which statement is correct? ( )",
      questionZh: "接有电阻 R 的平行水平金属导轨处于竖直匀强磁场中，光滑导体棒 ab 向右匀速运动，下列说法正确的是（ ）。",
      image: "images/mar26_q47.jpg",
      options: [
        "The higher the speed of wire ab's movement, the smaller the required pulling force",
        "If the external force is removed after reaching a certain speed, wire ab maintains uniform motion",
        "Wire ab is not only subjected to tension force, but also to magnetic field force",
        "At constant speed, increasing resistance R increases the required pulling force"
      ],
      optionsZh: [
        "ab 棒运动速度越大，所需拉力越小",
        "撤去外力后，ab 棒保持匀速运动",
        "ab 棒除受拉力外，还受到安培力（磁场力）作用",
        "速度不变时，增大电阻 R 会使所需拉力增大"
      ],
      answer: 2,
      explanation: "Moving the rod induces a current I = BLv / R, which experiences an opposing Ampere (magnetic) force F_B = B²L²v / R. To move uniformly, the pulling force must balance this magnetic force. Increasing R reduces F_B, and removing the pull causes the rod to decelerate.",
      explanationZh: "导体棒切割磁感线产生感应电流，受到阻碍运动的安培力 F_B = B²L²v / R，因此同时受拉力和安培力作用。"
    },
    {
      num: 48,
      topic: "Electromagnetic Induction",
      topicZh: "电磁感应与动力学",
      question: "A high-speed train (mass m, length s) has a rectangular wireframe of width L and resistance R underneath. It enters a uniform upward magnetic field B at speed v₀ against constant mechanical resistance f. Which statement is true? ( )",
      questionZh: "一质量为 m、长为 s 的高速列车底部装有宽 L、电阻 R 的矩形线框，以速度 v₀ 驶入竖直向上的匀强磁场 B，所受机械阻力恒为 f。下列说法正确的是（ ）。",
      image: "images/mar26_q48.jpg",
      options: [
        "From entering the station to stopping, the total charge passing through the circuit is q ≥ BLs / R",
        "From entering to stopping, the relation between q and BLs / R cannot be determined",
        "As side ab enters the field, the acceleration is a = (4B²L²v₀ - fR) / (mR)",
        "As side ab enters the field, the acceleration is a = (B²L²v₀ + fR) / (mR)"
      ],
      optionsZh: [
        "从进站到停止，通过电路的总电荷量 q ≥ BLs / R",
        "从进站到停止，q 与 BLs / R 的关系无法确定",
        "ab 边进入磁场瞬间，加速度为 a = (4B²L²v₀ - fR) / (mR)",
        "ab 边进入磁场瞬间，加速度为 a = (B²L²v₀ + fR) / (mR)"
      ],
      answer: 3,
      explanation: "When side ab enters the magnetic field at speed v₀, the induced EMF is E = BLv₀, current is I = BLv₀ / R, and the opposing Ampere force is F_B = BIL = B²L²v₀ / R. Together with the mechanical resistance f, Newton's second law gives the deceleration magnitude: a = (F_B + f) / m = (B²L²v₀ + fR) / (mR).",
      explanationZh: "ab 边刚进入磁场时 E = BLv₀，I = BLv₀ / R，安培力 F_B = B²L²v₀ / R。由牛顿第二定律得减速加速度大小 a = (F_B + f) / m = (B²L²v₀ + fR) / (mR)。"
    }
  ]
};