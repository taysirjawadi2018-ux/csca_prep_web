const CSCA_PHYSICS_DEC_2026 = {
  id: "physics-dec-2026",
  title: "CSCA Physics Exam — December 2026",
  titleZh: "CSCA 物理真题 — 2026年12月",
  subject: "physics",
  date: "2026-12",
  durationMinutes: 60,
  questions: [
    {
      num: 1,
      topic: "Scalars & Vectors",
      topicZh: "标量与矢量",
      question: "Which of the following physical quantities is a vector?",
      questionZh: "下列哪个物理量是矢量？",
      options: ["Impulse", "Electric current", "Power", "Voltage"],
      optionsZh: ["冲量", "电流", "功率", "电压"],
      answer: 0,
      explanation: "Impulse (I = F·Δt) has both magnitude and direction, so it is a vector. Electric current, power, and voltage are scalar quantities.",
      explanationZh: "冲量（I = F·Δt）既有大小又有方向，是矢量。电流、功率和电压都是标量。"
    },
    {
      num: 2,
      topic: "Units & Measurements",
      topicZh: "单位与测量",
      question: "In the International System of Units (SI), the watt (W), the unit of power, is expressed in base units as ( ).",
      questionZh: "在国际单位制中，功率的单位 W 用基本单位表示为（ ）。",
      options: ["kg·m²/s³", "kg·m²/s", "kg·m²/s²", "kg·m/s²"],
      optionsZh: ["kg·m²/s³", "kg·m²/s", "kg·m²/s²", "kg·m/s²"],
      answer: 0,
      explanation: "Power P = W/t = F·v = (kg·m/s²)(m/s) = kg·m²/s³.",
      explanationZh: "功率 P = W/t = F·v = (kg·m/s²)(m/s) = kg·m²/s³。"
    },
    {
      num: 3,
      topic: "Kinematics",
      topicZh: "匀速直线运动",
      question: "An object moves with constant velocity along a straight line. Starting from time zero, its displacement in the first 2 s is 10 cm. After moving for a further 3 s, its displacement from the starting point is ( ).",
      questionZh: "一个物体做匀速直线运动，以零时刻为运动起点，运动 2 s 的位移为 10 cm，继续运动 3 s 后，相对起点位移是（ ）。",
      options: ["15 cm", "20 cm", "25 cm", "30 cm"],
      optionsZh: ["15 cm", "20 cm", "25 cm", "30 cm"],
      answer: 2,
      explanation: "Constant velocity v = 10 cm / 2 s = 5 cm/s. Total time is 2 + 3 = 5 s, so displacement x = 5 × 5 = 25 cm.",
      explanationZh: "匀速速度 v = 10 cm / 2 s = 5 cm/s。总时间 t = 2 + 3 = 5 s，总位移 x = 5 × 5 = 25 cm。"
    },
    {
      num: 4,
      topic: "Kinematics",
      topicZh: "路程与位移",
      question: "A person drives from Zhuhai to Hong Kong via the Hong Kong–Zhuhai–Macao Bridge, covering 60 km in 1 h along a curved route. From the starting point to the destination, the car ( ).",
      questionZh: "某人驾车从珠海出发，经港珠澳大桥行驶了 60 km 到达香港，用时 1 h，行车路线为曲线。该汽车从起点到终点（ ）。",
      options: [
        "travels a distance of 60 km",
        "has a displacement of magnitude 60 km",
        "has an average velocity of magnitude exactly 60 km/h",
        "has an instantaneous speed of exactly 60 km/h"
      ],
      optionsZh: [
        "路程为 60 km",
        "位移大小为 60 km",
        "平均速度大小一定为 60 km/h",
        "瞬时速度大小一定为 60 km/h"
      ],
      answer: 0,
      explanation: "The 60 km along a curved route is the path length (distance). The straight-line displacement is strictly less than 60 km, so average velocity < 60 km/h.",
      explanationZh: "沿曲线行驶的 60 km 是路程，直线位移小于 60 km，平均速度小于 60 km/h。"
    },
    {
      num: 5,
      topic: "Kinematics",
      topicZh: "匀加速直线运动",
      question: "In a test, China's domestically developed large aircraft C919 accelerates uniformly from rest along a horizontal runway. After covering 1.6×10³ m it reaches 80 m/s. Its acceleration is ( ).",
      questionZh: "中国自行研制的大飞机 C919 在某次测试中，飞机在水平跑道上做初速度为零的匀加速直线运动。通过距离 1.6×10³ m，速度达到 80 m/s，飞机的加速度为（ ）。",
      options: ["2 m/s²", "1 m/s²", "8 m/s²", "4 m/s²"],
      optionsZh: ["2 m/s²", "1 m/s²", "8 m/s²", "4 m/s²"],
      answer: 0,
      explanation: "Using v² = 2ax: a = v² / (2x) = 80² / (2 × 1600) = 6400 / 3200 = 2 m/s².",
      explanationZh: "由 v² = 2ax 得 a = 80² / (2 × 1600) = 2 m/s²。"
    },
    {
      num: 6,
      topic: "Kinematics Graphs",
      topicZh: "运动学图像",
      question: "The figure below is the v–t graph of a train traveling along a straight line from station A to station B. Which of the following statements is correct?",
      questionZh: "下图为某列车从甲站沿直线开到乙站的 v-t 图像，下列选项正确的是（ ）。",
      image: "images/dec26_q6.jpg",
      options: [
        "The train moves at constant velocity along OA",
        "The accelerations along OA and BC are in opposite directions",
        "The magnitudes of acceleration along OA and BC are equal",
        "The train accelerates uniformly along AB"
      ],
      optionsZh: [
        "OA 段做匀速直线运动",
        "OA 段与 BC 段的加速度方向相反",
        "OA 段与 BC 段的加速度大小相同",
        "AB 段做匀加速直线运动"
      ],
      answer: 1,
      explanation: "On a v–t graph, the slope represents acceleration. OA slopes upward (positive acceleration), AB is flat (constant velocity), and BC slopes downward (negative acceleration).",
      explanationZh: "v-t 图像的斜率表示加速度。OA 段斜率为正（匀加速），BC 段斜率为负（匀减速），两者加速度方向相反。"
    },
    {
      num: 7,
      topic: "Free Fall",
      topicZh: "自由落体",
      question: "A small ball falls freely from rest, with air resistance neglected. Its speed on reaching the ground is 30 m/s and g = 10 m/s². For the ball's fall, ( ).",
      questionZh: "小球由静止开始自由下落，不计空气阻力，落地速度为 30 m/s，g = 10 m/s²，小球下落的（ ）。",
      options: [
        "the time is 3 s",
        "the height is 90 m",
        "the time is 6 s",
        "the height is 30 cm"
      ],
      optionsZh: [
        "时间是 3 s",
        "高度是 90 m",
        "时间是 6 s",
        "高度是 30 cm"
      ],
      answer: 0,
      explanation: "t = v / g = 30 / 10 = 3 s. The fall height is h = v² / (2g) = 900 / 20 = 45 m.",
      explanationZh: "下落时间 t = v / g = 30 / 10 = 3 s，下落高度 h = v² / (2g) = 45 m。"
    },
    {
      num: 8,
      topic: "Kinematics",
      topicZh: "匀加速直线运动",
      question: "An object moves with uniform acceleration a = 2 m/s² and initial velocity v = 4 m/s, the two being in the same direction. The time taken to cover x = 21 m is ( ).",
      questionZh: "物体以初速度 v = 4 m/s，加速度 a = 2 m/s² 做匀加速直线运动，初速度与加速度同方向，运行 x = 21 m 所用的时间为（ ）。",
      options: ["t = 6 s", "t = 2 s", "t = 4 s", "t = 3 s"],
      optionsZh: ["t = 6 s", "t = 2 s", "t = 4 s", "t = 3 s"],
      answer: 3,
      explanation: "x = v₀t + ½at² → 21 = 4t + t² → t² + 4t - 21 = 0 → (t + 7)(t - 3) = 0 → t = 3 s.",
      explanationZh: "由 x = v₀t + ½at² 得 t² + 4t - 21 = 0，解得 t = 3 s。"
    },
    {
      num: 9,
      topic: "Free Fall",
      topicZh: "自由落体图像",
      question: "Which of the following four graphs can describe an object in free fall?",
      questionZh: "下列四幅图像中能描述物体做自由落体运动的是（ ）。",
      options: ["A", "B", "C", "D"],
      optionsZh: ["A", "B", "C", "D"],
      optionImages: [
        "images/dec26_q9_a.jpg",
        "images/dec26_q9_b.jpg",
        "images/dec26_q9_c.jpg",
        "images/dec26_q9_d.jpg"
      ],
      answer: 3,
      explanation: "In free fall, v = gt, so the v–t graph is a straight line through the origin. F and a are constant, and x = ½gt² is parabolic.",
      explanationZh: "自由落体运动中 v = gt，故 v-t 图像是过原点的倾斜直线。"
    },
    {
      num: 10,
      topic: "Projectile Motion",
      topicZh: "平抛运动",
      question: "A small stone thrown horizontally at 10 m/s from a height of 5 m above the ground. Air resistance is neglected and g = 10 m/s². The stone ( ).",
      questionZh: "从距地面高 5 m 的位置，一个小石块以 10 m/s 的速度水平抛出，不计空气阻力，重力加速度 g = 10 m/s²，则小石块（ ）。",
      options: [
        "has a speed of 10 m/s on landing",
        "is in the air for 1 s",
        "is in the air for 2 s",
        "has a speed of 20 m/s on landing"
      ],
      optionsZh: [
        "落地时速度大小为 10 m/s",
        "在空中运动的时间为 1 s",
        "在空中运动的时间为 2 s",
        "落地时速度大小为 20 m/s"
      ],
      answer: 1,
      explanation: "Fall time t = √(2h/g) = √(10/10) = 1 s. Landing speed v = √(10² + 10²) = 10√2 m/s.",
      explanationZh: "下落时间 t = √(2h/g) = 1 s，落地速度 v = 10√2 m/s。"
    },
    {
      num: 11,
      topic: "Inertia",
      topicZh: "惯性",
      question: "When a motor vehicle is in motion, the driver and passengers should wear seat belts as required, because seat belts can ( ).",
      questionZh: "机动车行驶时，驾驶人、乘坐人员应当按规定使用安全带，这是因为使用安全带可以（ ）。",
      options: [
        "reduce injuries caused by inertia",
        "reduce a person's inertia",
        "reduce the vehicle's inertia",
        "increase a person's inertia"
      ],
      optionsZh: [
        "减小因惯性造成的伤害",
        "减小人的惯性",
        "减小车的惯性",
        "增大人的惯性"
      ],
      answer: 0,
      explanation: "Inertia depends only on mass. Seat belts cannot change a person's inertia, but they reduce injuries caused by inertia during sudden stops.",
      explanationZh: "惯性只与质量有关，安全带不能改变惯性大小，但可以减小因惯性造成的伤害。"
    },
    {
      num: 12,
      topic: "Hooke's Law",
      topicZh: "胡克定律",
      question: "A spring has a spring constant of 100 N/m. If a pulling force of 40 N is applied, its extension is ( ).",
      questionZh: "一根弹簧的弹性系数为 100 N/m，若弹簧受到 40 N 的拉力，则弹簧伸长量为（ ）。",
      options: ["400 m", "40 m", "4 m", "0.4 m"],
      optionsZh: ["400 m", "40 m", "4 m", "0.4 m"],
      answer: 3,
      explanation: "By Hooke's Law, x = F / k = 40 / 100 = 0.4 m.",
      explanationZh: "由胡克定律得 x = F / k = 40 / 100 = 0.4 m。"
    },
    {
      num: 13,
      topic: "Circular Motion",
      topicZh: "圆周运动",
      question: "An object undergoes uniform circular motion of radius R with period T. Its linear speed and angular speed are, respectively, ( ).",
      questionZh: "一个物体做半径为 R 的匀速圆周运动，周期为 T，则该物体运动时的线速度和角速度分别是（ ）。",
      options: ["πR/T, π/T", "2πR/T, 2π/T", "πR/T, 2π/T", "2π/T, 2πR/T"],
      optionsZh: ["πR/T, π/T", "2πR/T, 2π/T", "πR/T, 2π/T", "2π/T, 2πR/T"],
      answer: 1,
      explanation: "Linear speed v = 2πR / T and angular speed ω = 2π / T.",
      explanationZh: "线速度 v = 2πR / T，角速度 ω = 2π / T。"
    },
    {
      num: 14,
      topic: "Kinematics",
      topicZh: "路程与位移",
      question: "A ball falls from a height of 3 m, bounces off the ground and is caught at a height of 1 m. The distance it travels and the magnitude of its displacement are, respectively, ( ).",
      questionZh: "小球从 3 m 高处落下，被地面弹回，在 1 m 高处被接住。那么，小球通过的路程和位移的大小分别是（ ）。",
      options: ["4 m, 3 m", "4 m, 2 m", "3 m, 2 m", "3 m, 1 m"],
      optionsZh: ["4 m, 3 m", "4 m, 2 m", "3 m, 2 m", "3 m, 1 m"],
      answer: 1,
      explanation: "Distance = 3 + 1 = 4 m. Magnitude of displacement = 3 - 1 = 2 m.",
      explanationZh: "路程 = 3 + 1 = 4 m，位移大小 = 3 - 1 = 2 m。"
    },
    {
      num: 15,
      topic: "Equilibrium",
      topicZh: "共点力平衡",
      question: "An object is in equilibrium under three concurrent forces, where F₁ = 1 N and F₂ = 5 N. The magnitude of the third force F₃ may be ( ).",
      questionZh: "一物体在三个共点力作用下处于平衡状态，其中 F₁ = 1 N，F₂ = 5 N，则第三个力 F₃ 的大小可能为（ ）。",
      options: ["7 N", "3 N", "5 N", "2 N"],
      optionsZh: ["7 N", "3 N", "5 N", "2 N"],
      answer: 2,
      explanation: "F₃ must balance the resultant of F₁ and F₂, which lies in [|5 - 1|, 5 + 1] = [4 N, 6 N]. Only 5 N fits.",
      explanationZh: "F₃ 的大小应在 |F₁ - F₂| 到 F₁ + F₂ 之间，即 [4 N, 6 N]，故可能为 5 N。"
    },
    {
      num: 16,
      topic: "Gravity & Mass",
      topicZh: "重力",
      question: "An object has a mass of 10 kg. Its weight on the surface of the Moon is ( ). (Gravitational acceleration on the Moon's surface: g = 1.6 m/s²)",
      questionZh: "一个物体的质量为 10 kg，它在月球表面上的重力大小为（ ）。（月球表面重力加速度 g = 1.6 m/s²）",
      options: ["8 N", "16 N", "100 N", "0 N"],
      optionsZh: ["8 N", "16 N", "100 N", "0 N"],
      answer: 1,
      explanation: "W = mg = 10 × 1.6 = 16 N.",
      explanationZh: "W = mg = 10 × 1.6 = 16 N。"
    },
    {
      num: 17,
      topic: "Hooke's Law",
      topicZh: "胡克定律",
      question: "A spring extends by 2 cm when an object weighing 8 N is hung from it. If another object weighing 4 N is then hung from the same spring, the total extension is ( ).",
      questionZh: "一根弹簧挂上重 8 N 的物体时，伸长 2 cm，若这根弹簧再挂上重 4 N 的物体时，此时弹簧伸长总长度为（ ）。",
      options: ["1 cm", "3 cm", "2 cm", "4 cm"],
      optionsZh: ["1 cm", "3 cm", "2 cm", "4 cm"],
      answer: 1,
      explanation: "k = 8 N / 2 cm = 4 N/cm. Total weight = 8 + 4 = 12 N, so total extension = 12 / 4 = 3 cm.",
      explanationZh: "k = 8 / 2 = 4 N/cm，总拉力 12 N 时总伸长量 = 12 / 4 = 3 cm。"
    },
    {
      num: 18,
      topic: "Inclined Planes",
      topicZh: "力的分解",
      question: "A car of weight G drives up a slope inclined at an angle θ. The magnitude of the pressure the car exerts on the slope is ( ).",
      questionZh: "重为 G 的汽车沿倾角为 θ 的斜坡向上行驶，汽车对斜坡的压力大小为（ ）。",
      options: ["G", "G tan θ", "G cos θ", "G sin θ"],
      optionsZh: ["G", "G tan θ", "G cos θ", "G sin θ"],
      answer: 2,
      explanation: "The normal force equals the perpendicular component of weight: N = G cos θ.",
      explanationZh: "汽车对斜坡的压力大小等于重力垂直于斜面的分力 G cos θ。"
    },
    {
      num: 19,
      topic: "Friction",
      topicZh: "静摩擦力",
      question: "As shown in the figure, a block remains at rest on a rough horizontal surface under two horizontal pushing forces F₁ = 10 N and F₂ = 2 N. The magnitude and direction of the static friction acting on the block are, respectively, ( ).",
      questionZh: "如图所示，一物块在两水平推力 F₁ = 10 N、F₂ = 2 N 作用下静止在粗糙水平面上，则物块受到静摩擦力的大小和方向分别为（ ）。",
      image: "images/dec26_q19.jpg",
      options: [
        "8 N, horizontally to the right",
        "8 N, horizontally to the left",
        "12 N, horizontally to the right",
        "12 N, horizontally to the left"
      ],
      optionsZh: [
        "8 N，水平向右",
        "8 N，水平向左",
        "12 N，水平向右",
        "12 N，水平向左"
      ],
      answer: 1,
      explanation: "F₁ (10 N right) minus F₂ (2 N left) gives 8 N right. To keep the block at rest, static friction is 8 N horizontally to the left.",
      explanationZh: "两推力的合力为 10 - 2 = 8 N（水平向右），为保持静止，静摩擦力为 8 N，水平向左。"
    },
    {
      num: 20,
      topic: "Friction",
      topicZh: "静摩擦力",
      question: "Object A rests on horizontal ground under a horizontal pulling force F = 5 N. Keeping F unchanged, another object B of the same mass as A is gently placed on top of A. The friction between A and the ground is now ( ).",
      questionZh: "物体 A 在水平拉力 F = 5 N 作用下，静止在水平地面上，保持 F 不变，将另一质量与 A 相同的物体 B 轻放在 A 上，此时 A 与地面的摩擦力为（ ）。",
      options: ["20 N", "2.5 N", "5 N", "10 N"],
      optionsZh: ["20 N", "2.5 N", "5 N", "10 N"],
      answer: 2,
      explanation: "Adding B increases maximum static friction, so A remains at rest. Static friction still balances the unchanged 5 N pull.",
      explanationZh: "放上 B 后最大静摩擦力增大，A 仍静止，静摩擦力仍与拉力平衡，大小为 5 N。"
    },
    {
      num: 21,
      topic: "Work & Energy",
      topicZh: "动能定理",
      question: "A small ball of mass 0.2 kg falls 2 m from a point 10 m above the ground. Its kinetic energy increases by ( ). (g = 10 m/s²)",
      questionZh: "质量是 0.2 kg 的小球，从离地面高 10 m 的地方下落 2 m 时，它的动能增加了（ ）。（g = 10 m/s²）",
      options: ["0 J", "16 J", "20 J", "4 J"],
      optionsZh: ["0 J", "16 J", "20 J", "4 J"],
      answer: 3,
      explanation: "ΔE_k = mgh = 0.2 × 10 × 2 = 4 J.",
      explanationZh: "动能增加量等于重力做的功：ΔE_k = mgh = 0.2 × 10 × 2 = 4 J。"
    },
    {
      num: 22,
      topic: "Work & Energy",
      topicZh: "重力势能",
      question: "Water in a waterfall falls from a height. Which of the following statements is correct?",
      questionZh: "瀑布中的水从高处下落，下列说法正确的是（ ）。",
      options: [
        "The gravitational potential energy of the water decreases",
        "The mechanical energy of the water increases",
        "Gravity does negative work on the water",
        "The gravitational potential energy of the water increases"
      ],
      optionsZh: [
        "水的重力势能减少",
        "水的机械能增加",
        "重力对水做负功",
        "水的重力势能增加"
      ],
      answer: 0,
      explanation: "As water falls downward, gravity does positive work and its gravitational potential energy decreases.",
      explanationZh: "水下落时重力做正功，重力势能减少。"
    },
    {
      num: 23,
      topic: "Newton's Third Law",
      topicZh: "作用力与反作用力",
      question: "A block is suspended from the ceiling by a thin string. The reaction force to the tension exerted by the string on the block is ( ).",
      questionZh: "一物块用细绳悬挂在天花板上。绳子对物块拉力的反作用力是（ ）。",
      options: [
        "the tension the string exerts on the ceiling",
        "the tension the block exerts on the string",
        "the weight of the block",
        "the tension the ceiling exerts on the string"
      ],
      optionsZh: [
        "绳子对天花板的拉力",
        "物块对绳子的拉力",
        "物块的重力",
        "天花板对绳子的拉力"
      ],
      answer: 1,
      explanation: "Action and reaction act between the same pair of objects: string on block ↔ block on string.",
      explanationZh: "作用力与反作用力是物体间的相互作用，故“绳子对物块的拉力”的反作用力是“物块对绳子的拉力”。"
    },
    {
      num: 24,
      topic: "Newton's Second Law",
      topicZh: "牛顿第二定律",
      question: "A tower crane lifts 2 t of building materials vertically from the ground, starting from rest with uniform acceleration. When the materials are 10 m above the ground, their speed reaches 2 m/s. Take g = 10 m/s². The magnitude of the pulling force exerted by the crane on the materials is ( ).",
      questionZh: "塔吊将 2 t 重的建材从地面由静止匀加速竖直吊起，建材距地面 10 m 时，速度达到 2 m/s，重力加速度 g = 10 m/s²，塔吊对建材的拉力大小为（ ）。",
      options: ["2.04×10⁴ N", "2.02×10⁴ N", "2.4×10⁴ N", "2.0×10⁴ N"],
      optionsZh: ["2.04×10⁴ N", "2.02×10⁴ N", "2.4×10⁴ N", "2.0×10⁴ N"],
      answer: 0,
      explanation: "a = v²/(2h) = 4/20 = 0.2 m/s². T = m(g + a) = 2000 × 10.2 = 2.04 × 10⁴ N.",
      explanationZh: "加速度 a = v²/(2h) = 0.2 m/s²，拉力 T = m(g + a) = 2.04×10⁴ N。"
    },
    {
      num: 25,
      topic: "Work & Energy",
      topicZh: "功的计算",
      question: "A horizontal pulling force of 100 N moves a 5 kg object 3 m along a rough horizontal surface. In this process the work done by the pulling force is ( ).",
      questionZh: "用 100 N 的水平拉力，拉一个质量为 5 kg 的物体，在粗糙的水平面上前进了 3 m，则在该过程中拉力做功为（ ）。",
      options: ["20 J", "15 J", "300 J", "500 J"],
      optionsZh: ["20 J", "15 J", "300 J", "500 J"],
      answer: 2,
      explanation: "W = F·d = 100 × 3 = 300 J.",
      explanationZh: "W = F·d = 100 × 3 = 300 J。"
    },
    {
      num: 26,
      topic: "Circular Motion",
      topicZh: "同轴转动",
      question: "For a parking barrier at the entrance of a residential area, O is the axis of rotation on the bar, and A and B are two points on the bar such that AO = 2BO. As the bar rotates about O, the two points A and B ( ).",
      questionZh: "某小区门口的车闸杆，O 为杆上的转动轴，A、B 分别为杆上的两点，且 AO = 2BO。杆绕轴 O 转动的过程中，A、B 两点（ ）。",
      options: [
        "have angular speeds in the ratio 2 : 1",
        "have angular speeds in the ratio 1 : 2",
        "have linear speeds in the ratio 2 : 1",
        "have linear speeds in the ratio 1 : 2"
      ],
      optionsZh: [
        "角速度大小之比为 2 : 1",
        "角速度大小之比为 1 : 2",
        "线速度大小之比为 2 : 1",
        "线速度大小之比为 1 : 2"
      ],
      answer: 2,
      explanation: "Points on the same rotating bar share the same angular speed ω. Since v = ωr, v_A : v_B = AO : BO = 2 : 1.",
      explanationZh: "同轴转动角速度相同，由 v = ωr 可知线速度之比等于半径之比 2 : 1。"
    },
    {
      num: 27,
      topic: "Work & Energy",
      topicZh: "动能",
      question: "As a wooden block slides down an inclined plane at constant speed, its kinetic energy ( ).",
      questionZh: "一木块沿斜面匀速下滑的过程中，木块的动能（ ）。",
      options: ["decreases", "remains unchanged", "increases", "cannot be determined"],
      optionsZh: ["变小", "不变", "变大", "无法确定"],
      answer: 1,
      explanation: "Kinetic energy E_k = ½mv². Since both mass and speed remain constant, kinetic energy remains unchanged.",
      explanationZh: "匀速下滑时质量和速度大小均不变，故动能不变。"
    },
    {
      num: 28,
      topic: "Electrostatics",
      topicZh: "电场强度",
      question: "In a vacuum there is a point charge A with charge Q. Another point charge B with charge q (q ≪ Q) is placed at point P at a distance r from A. The force exerted on B by A is F. The electric field strength at point P is ( ).",
      questionZh: "真空中有一个带电量为 Q 的点电荷 A，在距其 r 处的 P 点放置着另一电量为 q (q ≪ Q) 的点电荷 B，该点电荷受到电量为 Q 的 A 点电荷作用力为 F，那么 P 点的场强为（ ）。",
      options: ["F/Q", "0", "kq/r²", "F/q"],
      optionsZh: ["F/Q", "0", "kq/r²", "F/q"],
      answer: 3,
      explanation: "By definition, electric field strength is E = F / q (where q is the test charge).",
      explanationZh: "由电场强度的定义式得 E = F / q。"
    },
    {
      num: 29,
      topic: "Electrostatics",
      topicZh: "电场线与电势",
      question: "The electric field lines of an electrostatic field are distributed as shown in the figure, where M and N are two points in the field. Then ( ).",
      questionZh: "某静电场的电场线分布如图所示，M、N 为电场中的两点，则（ ）。",
      image: "images/dec26_q29.jpg",
      options: [
        "a positive charge has greater electric potential energy at M than at N",
        "the electric field strength at M is smaller than that at N",
        "when a negative charge moves from M to N, the electric force does positive work",
        "the electric potential at M is higher than that at N"
      ],
      optionsZh: [
        "正电荷在 M 点的电势能比在 N 点的电势能大",
        "M 点的电场强度比 N 点的电场强度小",
        "负电荷从 M 点运动到 N 点，电场力做正功",
        "M 点的电势比 N 点的电势高"
      ],
      answer: 2,
      explanation: "Field lines point right (from N to M), so φ_N > φ_M and E_M > E_N. A negative charge feels a force pointing left (from M to N), so moving from M to N the electric force does positive work.",
      explanationZh: "电场线向右且 M 处更密，故 E_M > E_N、φ_N > φ_M。负电荷受向左的电场力，从 M 移到 N 时电场力做正功。"
    },
    {
      num: 30,
      topic: "Circuits",
      topicZh: "电阻定律",
      question: "A uniform copper wire of length L has resistance R. When it is folded in half, its resistance becomes ( ).",
      questionZh: "一根粗细均匀、长为 L、电阻为 R 的铜导线，把它对折后，其电阻变为（ ）。",
      options: ["4R", "2R", "R/2", "R/4"],
      optionsZh: ["4R", "2R", "R/2", "R/4"],
      answer: 3,
      explanation: "Folding in half halves the length (L/2) and doubles the cross-sectional area (2S). Since R = ρL/S, the new resistance is R/4.",
      explanationZh: "对折后长度变为 L/2，横截面积变为 2S，由 R = ρL/S 可知电阻变为 R/4。"
    },
    {
      num: 31,
      topic: "Electrostatics",
      topicZh: "匀强电场",
      question: "The voltage between two parallel metal plates is 8 V and their separation is 0.02 m. The electric field strength of the uniform field between the plates is ( ).",
      questionZh: "两平行金属板间的电压为 8 V，间距为 0.02 m，则两金属板间匀强电场的电场强度为（ ）。",
      options: ["4 V/m", "25 V/m", "0.25 V/m", "400 V/m"],
      optionsZh: ["4 V/m", "25 V/m", "0.25 V/m", "400 V/m"],
      answer: 3,
      explanation: "E = U / d = 8 / 0.02 = 400 V/m.",
      explanationZh: "E = U / d = 8 / 0.02 = 400 V/m。"
    },
    {
      num: 32,
      topic: "Electrostatics",
      topicZh: "库仑定律",
      question: "There are two point charges in a vacuum, and the electrostatic force between them is F. If the distance between them is doubled, the magnitude of the electrostatic force becomes ( ).",
      questionZh: "真空中有两个点电荷，它们间的静电力为 F。若将电荷间的距离变为原来的 2 倍，则静电力大小变为（ ）。",
      options: ["2F", "F/2", "F", "F/4"],
      optionsZh: ["2F", "F/2", "F", "F/4"],
      answer: 3,
      explanation: "By Coulomb's Law, F ∝ 1/r². Doubling distance reduces the force to F/4.",
      explanationZh: "由库仑定律 F ∝ 1/r² 可知，距离加倍后静电力变为 F/4。"
    },
    {
      num: 33,
      topic: "Electrostatics",
      topicZh: "电场力做功",
      question: "The potential difference between points A and B in an electric field is U_AB = 150 V. A charged particle with charge q = -2.0×10⁻⁵ C is moved from A to B. The work done by the electric force is ( ).",
      questionZh: "电场中 A、B 两点间的电势差 U_AB = 150 V，将一个电荷量 q = -2.0×10⁻⁵ C 的带电粒子从 A 点移到 B 点，电场力做功（ ）。",
      options: ["3.0×10⁻³ J", "7.5×10⁶ J", "-7.5×10⁶ J", "-3.0×10⁻³ J"],
      optionsZh: ["3.0×10⁻³ J", "7.5×10⁶ J", "-7.5×10⁶ J", "-3.0×10⁻³ J"],
      answer: 3,
      explanation: "W = qU_AB = (-2.0×10⁻⁵)(150) = -3.0×10⁻³ J.",
      explanationZh: "W = qU_AB = (-2.0×10⁻⁵)(150) = -3.0×10⁻³ J。"
    },
    {
      num: 34,
      topic: "Electrostatics",
      topicZh: "匀强电场与电势",
      question: "As shown in the figure, the electric field lines are equally spaced parallel lines. For the field strengths E_M, E_N and the electric potentials φ_M, φ_N at points M and N, which relation is correct?",
      questionZh: "如图所示，电场线是间隔相等的平行线，电场中 M、N 两点的场强 E_M、E_N，电势 φ_M、φ_N 的大小关系正确的是（ ）。",
      image: "images/dec26_q34.jpg",
      options: ["φ_M < φ_N", "φ_M > φ_N", "E_M > E_N", "E_M < E_N"],
      optionsZh: ["φ_M < φ_N", "φ_M > φ_N", "E_M > E_N", "E_M < E_N"],
      answer: 1,
      explanation: "In a uniform field, E_M = E_N. Electric potential decreases along the direction of field lines, so φ_M > φ_N.",
      explanationZh: "匀强电场中 E_M = E_N，沿电场线方向电势降低，故 φ_M > φ_N。"
    },
    {
      num: 35,
      topic: "Magnetism",
      topicZh: "磁通量",
      question: "a and b are two single-turn closed circular loops made of the same wire, with radii R_a = 2R_b. A uniform magnetic field is perpendicular to the plane of the loops. The magnetic flux through loop a is Φ_a and that through loop b is Φ_b. Then ( ).",
      questionZh: "a、b 是两个用同样的导线制成的单匝圆形闭合线圈，线圈半径 R_a = 2R_b。匀强磁场垂直于线圈平面，穿过线框 a 的磁通量为 Φ_a，穿过线框 b 的磁通量为 Φ_b，则（ ）。",
      options: ["Φ_a = ½Φ_b", "Φ_a = ¼Φ_b", "Φ_a = 2Φ_b", "Φ_a = 4Φ_b"],
      optionsZh: ["Φ_a = ½Φ_b", "Φ_a = ¼Φ_b", "Φ_a = 2Φ_b", "Φ_a = 4Φ_b"],
      answer: 3,
      explanation: "Φ = B·S = BπR². Since R_a = 2R_b, S_a = 4S_b, so Φ_a = 4Φ_b.",
      explanationZh: "Φ = BπR²，因 R_a = 2R_b，面积之比为 4:1，故 Φ_a = 4Φ_b。"
    },
    {
      num: 36,
      topic: "Magnetism",
      topicZh: "安培力",
      question: "A straight current-carrying wire is placed in a uniform magnetic field, perpendicular to the field direction. If the wire is 0.5 m long, the current is 4 A and the magnetic flux density is 1×10⁻² T, the magnitude of the Ampere force on the wire is ( ).",
      questionZh: "把一条通电直导线垂直于磁场方向放入匀强磁场中，若导线长为 0.5 m，电流为 4 A，磁场的磁感应强度大小为 1×10⁻² T，该导线受到的安培力大小为（ ）。",
      options: ["2×10⁻³ N", "2×10⁻² N", "4×10⁻³ N", "5×10⁻² N"],
      optionsZh: ["2×10⁻³ N", "2×10⁻² N", "4×10⁻³ N", "5×10⁻² N"],
      answer: 1,
      explanation: "F = BIL = (1×10⁻²)(4)(0.5) = 2×10⁻² N.",
      explanationZh: "F = BIL = (1×10⁻²)(4)(0.5) = 2×10⁻² N。"
    },
    {
      num: 37,
      topic: "Thermodynamics",
      topicZh: "理想气体",
      question: "As shown in the figure, a certain mass of ideal gas changes from state 1 to state 2, and its p–1/V graph is an inclined straight line. Which of the following statements about this ideal gas is correct?",
      questionZh: "如图所示，一定质量的理想气体，从状态 1 变化到状态 2，其 p-1/V 图线为倾斜直线，下述关于该理想气体的说法正确的是（ ）。",
      image: "images/dec26_q37.jpg",
      options: [
        "its density remains unchanged",
        "its temperature remains unchanged",
        "its volume remains unchanged",
        "its pressure remains unchanged"
      ],
      optionsZh: [
        "密度不变",
        "温度不变",
        "体积不变",
        "压强不变"
      ],
      answer: 1,
      explanation: "A straight line through the origin on a p–1/V graph means p ∝ 1/V, so pV = constant. By Boyle's Law, the temperature remains unchanged.",
      explanationZh: "p-1/V 图像是过原点的直线，说明 pV = 恒量，即温度不变。"
    },
    {
      num: 38,
      topic: "Magnetism",
      topicZh: "带电粒子在磁场中运动",
      question: "Charged particles M and N, equal in mass and in charge magnitude, enter a uniform magnetic field perpendicularly through a small hole S at different speeds. Their semicircular trajectories are shown by the dashed lines in the figure. Which of the following statements is correct?",
      questionZh: "质量和电荷量都相等的带电粒子 M 和 N 以不同的速率经小孔 S 垂直进入匀强磁场，运动的半圆轨迹如图中虚线所示。下列表述正确的是（ ）。",
      image: "images/dec26_q38.jpg",
      options: [
        "the speed of M is smaller than that of N",
        "M stays in the field longer than N",
        "the Lorentz force does positive work on M and N",
        "M is negatively charged and N is positively charged"
      ],
      optionsZh: [
        "M 的速率小于 N 的速率",
        "M 的运行时间大于 N 的运行时间",
        "洛伦兹力对 M、N 做正功",
        "M 带负电，N 带正电"
      ],
      answer: 3,
      explanation: "B points into the page and particles enter upward. By the left-hand rule, positive charges deflect left (N) and negative charges deflect right (M). Radius r = mv/qB shows v_M > v_N, and both spend the same half-period t = πm/qB.",
      explanationZh: "由左手定则可知，向左偏转的 N 带正电，向右偏转的 M 带负电。两者运动时间均为半个周期。"
    },
    {
      num: 39,
      topic: "Circuits",
      topicZh: "电功率",
      question: "An LED is a kind of semiconductor energy-saving lamp. A certain model of LED emits yellow light when its operating voltage is 1.8 V and its operating current is 20 mA. The electric power consumed by the LED while emitting yellow light is ( ).",
      questionZh: "LED 灯是一种半导体节能灯。某型号的 LED 灯工作电压为 1.8 V 时发黄光，工作电流为 20 mA，该 LED 灯发黄光时消耗的电功率为（ ）。",
      options: ["90 W", "3.6×10⁻³ W", "3.6×10⁻² W", "9×10² W"],
      optionsZh: ["90 W", "3.6×10⁻³ W", "3.6×10⁻² W", "9×10² W"],
      answer: 2,
      explanation: "P = UI = 1.8 × 0.02 = 0.036 = 3.6×10⁻² W.",
      explanationZh: "P = UI = 1.8 × 0.02 = 3.6×10⁻² W。"
    },
    {
      num: 40,
      topic: "Simple Harmonic Motion",
      topicZh: "简谐运动",
      question: "The vibration graph of a spring oscillator is shown in the figure. The ball is pulled 4 cm away from its equilibrium position and then released, with timing started at the moment of release. Then ( ).",
      questionZh: "某弹簧振子的振动图象如图所示，将小球从平衡位置拉开 4 cm 后放开，同时开始计时，则（ ）。",
      image: "images/dec26_q40.jpg",
      options: [
        "the acceleration of the ball is zero at 0.2 s",
        "the period of vibration is 0.2 s",
        "the distance traveled by the ball in one complete vibration is 16 cm",
        "the velocity of the ball is zero at 0.1 s"
      ],
      optionsZh: [
        "0.2 s 时小球的加速度为零",
        "振动的周期为 0.2 s",
        "一次全振动小球的路程为 16 cm",
        "0.1 s 时小球的速度为零"
      ],
      answer: 2,
      explanation: "Amplitude A = 4 cm, period T = 0.4 s. In one complete oscillation, distance traveled is 4A = 4 × 4 = 16 cm.",
      explanationZh: "振幅 A = 4 cm，周期 T = 0.4 s，一次全振动通过的路程为 4A = 16 cm。"
    },
    {
      num: 41,
      topic: "Optics",
      topicZh: "光的折射与反射",
      question: "The situation of a beam of monochromatic light passing obliquely from air into water is shown in the figure. Which of the following statements is correct?",
      questionZh: "一束单色光从空气斜射入水中的情境如图所示，下列说法正确的是（ ）。",
      image: "images/dec26_q41.jpg",
      options: [
        "∠AOM is the angle of incidence and ∠BON is the angle of reflection",
        "if light is incident along CO, it will emerge along OA and OB",
        "OB is the incident ray and OA is the reflected ray",
        "AO is the incident ray and OC is the refracted ray"
      ],
      optionsZh: [
        "∠AOM 是入射角，∠BON 是反射角",
        "光若沿 CO 入射，将沿 OA 和 OB 射出",
        "OB 是入射光，OA 是反射光",
        "AO 是入射光，OC 是折射光"
      ],
      answer: 3,
      explanation: "Light travels from air into water, bending toward the normal. Thus AO is the incident ray, OB is reflected, and OC is refracted.",
      explanationZh: "光从空气斜射入水中，AO 是入射光，OB 是反射光，OC 是折射光。"
    },
    {
      num: 42,
      topic: "Waves",
      topicZh: "机械波",
      question: "A simple harmonic transverse wave propagates along the positive x-axis. Its waveform at t = 0 is shown by the solid line in the figure, and at t = 0.3 s the waveform shown by the dashed line appears for the first time. Then ( ).",
      questionZh: "一列沿 x 轴正方向传播的简谐横波，t = 0 时刻的波形如图中实线所示，t = 0.3 s 时刻第一次出现图中虚线所示的波形，则（ ）。",
      image: "images/dec26_q42.jpg",
      options: [
        "particle P moves to the right",
        "the propagation speed of this wave is 60 m/s",
        "the wavelength of this wave is 12 m",
        "the period of this wave is 1.2 s"
      ],
      optionsZh: [
        "质点 P 的运动方向向右",
        "这列波的传播速度为 60 m/s",
        "这列波的波长为 12 m",
        "这列波的周期为 1.2 s"
      ],
      answer: 1,
      explanation: "Wavelength λ = 24 m. From t = 0 to t = 0.3 s (first time), the wave shifts right by Δx = 18 m (3/4 of a wavelength). Speed v = Δx / t = 18 / 0.3 = 60 m/s.",
      explanationZh: "波长 λ = 24 m，0.3 s 内波向右传播 18 m，波速 v = 18 / 0.3 = 60 m/s。"
    },
    {
      num: 43,
      topic: "Electrostatics",
      topicZh: "带电粒子在电场中运动",
      question: "Two parallel metal plates carrying equal and opposite charges are placed horizontally. Three particles a, b and c, identical in charge and mass (gravity neglected), enter the electric field successively from the same point O in a direction perpendicular to the field. Their trajectories are shown in the figure, and b just leaves the field along the edge of the lower plate. Which of the following statements is correct?",
      questionZh: "带有等量异种电荷的两平行金属板水平放置，a、b、c 三个电量、质量相同粒子（重力忽略不计）先后从同一点 O 沿垂直电场方向进入电场，其运动轨迹如图所示，其中 b 恰好沿下极板的边缘飞出电场。下列说法正确的是（ ）。",
      image: "images/dec26_q43.jpg",
      options: [
        "b stays in the field longer than a",
        "the speed of a when it hits the negative plate equals the speed of b when it leaves the field",
        "on entering the field, c has the greatest speed and a has the smallest",
        "b and c stay in the field for the same time"
      ],
      optionsZh: [
        "b 在电场中运动的时间大于 a 在电场中运动的时间",
        "a 打在负极板上的速度与 b 飞离电场时的速度大小相等",
        "进入电场时 c 的速度最大，a 的速度最小",
        "b 在电场中运动的时间等于 c 在电场中运动的时间"
      ],
      answer: 2,
      explanation: "Vertical deflection y = ½at². Since y_a = y_b > y_c, we have t_a = t_b > t_c. Horizontally, x = v₀t with x_c = x_b > x_a, so v_0c > v_0b > v_0a.",
      explanationZh: "竖直位移 y_a = y_b > y_c，故运动时间 t_a = t_b > t_c；结合水平位移 x_c = x_b > x_a 可得初速度 c 最大，a 最小。"
    },
    {
      num: 44,
      topic: "Conservation of Momentum",
      topicZh: "动量守恒",
      question: "A child of mass M stands on a skateboard of mass m, and both are at rest. Friction between the skateboard and the ground is neglected. The child jumps off the skateboard in the horizontal direction with a speed v when leaving it. At that moment the speed of the skateboard is ( ).",
      questionZh: "质量为 M 的小孩站在质量为 m 的滑板上，小孩和滑板均处于静止状态，忽略滑板与地面间的摩擦。小孩沿水平方向跃离滑板，离开滑板时的速度大小为 v，此时滑板的速度大小为（ ）。",
      options: ["M/(M+m)·v", "m/(M+m)·v", "M/m·v", "m/M·v"],
      optionsZh: ["M/(M+m)·v", "m/(M+m)·v", "M/m·v", "m/M·v"],
      answer: 2,
      explanation: "By conservation of momentum: Mv = m·v_board → v_board = (M/m)v.",
      explanationZh: "由动量守恒 Mv = m·v_滑板，得 v_滑板 = (M/m)v。"
    },
    {
      num: 45,
      topic: "Work & Energy",
      topicZh: "功与能",
      question: "An object is initially at rest on rough horizontal ground. A horizontal pulling force of magnitude F₁ sets it in motion, and after some time its speed becomes v. If the pulling force is changed to magnitude F₂, the object, starting from rest, reaches a speed of 2v after the same time. For the two processes, let W_F1 and W_F2 denote the work done by the pulling forces F₁ and F₂ respectively, and W_f1 and W_f2 the work done against friction in the first and second processes respectively. Then ( ).",
      questionZh: "一物体静止在粗糙水平地面上，现用一大小为 F₁ 的水平拉力拉动物体，经过一段时间后其速度变为 v，若将水平拉力的大小改为 F₂，物体从静止开始经过同样的时间后速度变为 2v。对于上述两个过程，用 W_F1、W_F2 分别表示拉力 F₁、F₂ 所做的功，W_f1、W_f2 分别表示前后两次克服摩擦力所做的功，则（ ）。",
      options: [
        "W_F2 < 4W_F1, W_f2 = 2W_f1",
        "W_F2 > 4W_F1, W_f2 > 2W_f1",
        "W_F2 < 4W_F1, W_f2 < 2W_f1",
        "W_F2 > 4W_F1, W_f2 = 2W_f1"
      ],
      optionsZh: [
        "W_F2 < 4W_F1, W_f2 = 2W_f1",
        "W_F2 > 4W_F1, W_f2 > 2W_f1",
        "W_F2 < 4W_F1, W_f2 < 2W_f1",
        "W_F2 > 4W_F1, W_f2 = 2W_f1"
      ],
      answer: 0,
      explanation: "With the same time t, a₂ = 2a₁ and x₂ = 2x₁, so W_f2 = 2W_f1. Also F₂ - f = 2(F₁ - f) → F₂ = 2F₁ - f < 2F₁, so W_F2 = F₂x₂ < (2F₁)(2x₁) = 4W_F1.",
      explanationZh: "相同时间内 a₂ = 2a₁，x₂ = 2x₁，故 W_f2 = 2W_f1。又因 F₂ = 2F₁ - f < 2F₁，故 W_F2 < 4W_F1。"
    },
    {
      num: 46,
      topic: "Electrostatics & Kinematics",
      topicZh: "动量守恒与加速度",
      question: "On a smooth insulating horizontal surface, two positively charged particles are released from rest. At any moment afterwards, regarding the ratio of their accelerations and the ratio of their speeds, which of the following statements is correct?",
      questionZh: "在光滑绝缘的水平面上，两个带正电的粒子从静止释放后的任一时刻，关于它们的加速度之比与速度之比，下列说法正确的是（ ）。",
      options: [
        "a₁/a₂ > v₁/v₂",
        "a₁/a₂ = v₁/v₂",
        "the ratio of their speeds gradually increases",
        "the ratio of their accelerations varies with time"
      ],
      optionsZh: [
        "a₁/a₂ > v₁/v₂",
        "a₁/a₂ = v₁/v₂",
        "速度之比逐渐增大",
        "加速度之比随时间而变"
      ],
      answer: 1,
      explanation: "Equal and opposite Coulomb forces give a₁/a₂ = m₂/m₁. Momentum conservation m₁v₁ = m₂v₂ gives v₁/v₂ = m₂/m₁ = a₁/a₂.",
      explanationZh: "任意时刻受力等大反向，a₁/a₂ = m₂/m₁；由动量守恒 m₁v₁ = m₂v₂ 得 v₁/v₂ = m₂/m₁，故 a₁/a₂ = v₁/v₂。"
    },
    {
      num: 47,
      topic: "Work & Energy",
      topicZh: "机械能守恒",
      question: "As shown in the figure, a light string passes over a fixed pulley with a small ball A and a small ball B attached to its two ends. Ball A has mass m and ball B has mass 3m. Ball B is held by hand; when the string is just taut, the height of B above the ground is h and A rests on the ground. The mass of the pulley and the friction between the pulley and its axle are neglected, and the gravitational acceleration is g. From the release of ball B until it just reaches the ground, ( ).",
      questionZh: "如图所示，一条轻绳跨过定滑轮，绳的两端各系一个小球 A 和 B。A 球质量为 m，B 球质量为 3m，用手托住 B 球，当轻绳刚好被拉紧时，B 球离地面的高度是 h，A 球静止于地面。定滑轮的质量、轮与轴间的摩擦均不计，重力加速度为 g。在释放 B 球后，至 B 球刚落地，（ ）。",
      image: "images/dec26_q47.jpg",
      options: [
        "when B just reaches the ground, its speed is √(gh)",
        "in this process, the decrease in the gravitational potential energy of B equals its increase in kinetic energy",
        "in this process, the string does work mgh on ball A",
        "in this process, the gravitational potential energy of ball A increases by 3mgh"
      ],
      optionsZh: [
        "B 球刚落地时，B 球的速度大小为 √(gh)",
        "此过程中，B 球重力势能的减少量等于其动能的增加量",
        "此过程中，绳子对小球 A 做功 mgh",
        "此过程中，小球 A 的重力势能增加了 3mgh"
      ],
      answer: 0,
      explanation: "By system energy conservation: 3mgh - mgh = ½(3m + m)v² → 2mgh = 2mv² → v = √(gh).",
      explanationZh: "由系统机械能守恒：3mgh - mgh = ½(3m + m)v²，解得 v = √(gh)。"
    },
    {
      num: 48,
      topic: "Newton's Second Law",
      topicZh: "连接体与牛顿第二定律",
      question: "High-speed rail has become a calling card of China. The prototype of China's CR450 EMU train made a grand appearance at the 12th World High-Speed Rail Congress, with a maximum speed exceeding 450 km/h. The train consists of 8 cars, of which cars 2, 3, 6 and 7 are powered and the rest are unpowered. Each powered car provides a driving force of magnitude F, each car experiences a resistance of magnitude f, and every car has mass m. When the train runs at full power along a straight horizontal track, which of the following statements is correct?",
      questionZh: "高铁已成为中国名片。中国产 CR450 动车组样车在第十二届世界高铁大会上重磅亮相，其最高速度可超过 450 km/h。该动车组由 8 节车厢组成，其中 2、3、6、7 号车厢为动力车厢，其余车厢无动力。每节动力车厢所提供驱动力大小均为 F，每节车厢所受阻力大小均为 f，各车厢的质量均为 m。该列车动力全开沿水平直轨道行驶时，下列说法正确的是（ ）。",
      options: [
        "if the train moves with uniform acceleration, the pulling force of car 7 on car 8 is F/3",
        "if the train moves at constant speed, none of the pulling forces between cars is zero",
        "if the train moves at constant speed, all the pulling forces between cars are zero",
        "if the train moves with uniform acceleration, the pulling force of car 3 on car 4 is F/2"
      ],
      optionsZh: [
        "若列车匀加速行驶，则第 7 节车厢对第 8 节车厢的拉力大小为 F/3",
        "若列车匀速行驶，则车厢间拉力均不为零",
        "若列车匀速行驶，则车厢间拉力均为零",
        "若列车匀加速行驶，则第 3 节车厢对第 4 节车厢的拉力大小为 F/2"
      ],
      answer: 3,
      explanation: "For the whole train: 4F - 8f = 8ma → ma = F/2 - f. Isolating cars 4–8 (5 cars, 2 powered): T₃₄ + 2F - 5f = 5ma = (5/2)F - 5f → T₃₄ = F/2.",
      explanationZh: "整体法：4F - 8f = 8ma → ma = F/2 - f。隔离 4–8 号车厢（共 5 节，其中 2 节有动力）：T₃₄ + 2F - 5f = 5ma，解得 T₃₄ = F/2。"
    }
  ]
};