const PHYSICS_MOCK_3 = [
  {
    id: 'pm3_1',
    topic: 'Scalars & Vectors',
    q: {
      en: 'Which of the following physical quantities is a scalar?',
      zh: '下列物理量中属于标量的是（ ）。'
    },
    options: {
      en: ['Acceleration', 'Momentum', 'Work', 'Electric field strength'],
      zh: ['加速度', '动量', '功', '电场强度']
    },
    answer: 2,
    exp: {
      en: 'Work has magnitude only, so it is a scalar. Acceleration, momentum, and electric field strength are vectors.',
      zh: '功只有大小没有方向，是标量。加速度、动量和电场强度都是矢量。'
    }
  },
  {
    id: 'pm3_2',
    topic: 'Units & Measurements',
    q: {
      en: 'In SI base units, the joule (J), the unit of energy, is equivalent to:',
      zh: '在国际单位制基本单位中，能量单位焦耳（J）等价于（ ）。'
    },
    options: {
      en: ['kg·m/s²', 'kg·m²/s²', 'kg·m²/s³', 'kg·m/s'],
      zh: ['kg·m/s²', 'kg·m²/s²', 'kg·m²/s³', 'kg·m/s']
    },
    answer: 1,
    exp: {
      en: '1 J = 1 N·m = (1 kg·m/s²)·m = 1 kg·m²/s².',
      zh: '1 J = 1 N·m = 1 kg·m²/s²。'
    }
  },
  {
    id: 'pm3_3',
    topic: 'Kinematics',
    q: {
      en: 'An object moves along a straight line from rest with uniform acceleration 3 m/s². Its displacement in the first 4 s is:',
      zh: '物体由静止开始以 3 m/s² 做匀加速直线运动，前 4 s 内的位移为（ ）。'
    },
    options: {
      en: ['12 m', '24 m', '36 m', '48 m'],
      zh: ['12 m', '24 m', '36 m', '48 m']
    },
    answer: 1,
    exp: {
      en: 'x = ½at² = ½ × 3 × 4² = 24 m.',
      zh: 'x = ½at² = ½ × 3 × 16 = 24 m。'
    }
  },
  {
    id: 'pm3_4',
    topic: 'Kinematics',
    q: {
      en: 'A car travels at 72 km/h and brakes uniformly to a stop in 4 s. The magnitude of its deceleration is:',
      zh: '汽车以 72 km/h 行驶，经 4 s 匀减速停下，其减速度大小为（ ）。'
    },
    options: {
      en: ['18 m/s²', '5 m/s²', '4 m/s²', '10 m/s²'],
      zh: ['18 m/s²', '5 m/s²', '4 m/s²', '10 m/s²']
    },
    answer: 1,
    exp: {
      en: '72 km/h = 20 m/s. a = Δv / t = 20 / 4 = 5 m/s².',
      zh: '72 km/h = 20 m/s，减速度 a = 20 / 4 = 5 m/s²。'
    }
  },
  {
    id: 'pm3_5',
    topic: 'Kinematics',
    q: {
      en: 'A swimmer swims 100 m north in 50 s, then 100 m south in 50 s back to the start. Her average speed and average velocity magnitude are, respectively:',
      zh: '游泳者向北游 100 m 用时 50 s，再向南游 100 m 用时 50 s 回到起点，其平均速率和平均速度大小分别是（ ）。'
    },
    options: {
      en: ['2 m/s, 2 m/s', '2 m/s, 0 m/s', '0 m/s, 2 m/s', '1 m/s, 0 m/s'],
      zh: ['2 m/s, 2 m/s', '2 m/s, 0 m/s', '0 m/s, 2 m/s', '1 m/s, 0 m/s']
    },
    answer: 1,
    exp: {
      en: 'Total distance = 200 m in 100 s → average speed = 2 m/s. Net displacement = 0 → average velocity = 0 m/s.',
      zh: '总路程 200 m，平均速率为 2 m/s；总位移为 0，平均速度为 0 m/s。'
    }
  },
  {
    id: 'pm3_6',
    topic: 'Free Fall',
    q: {
      en: 'Two stones of masses 1 kg and 5 kg are dropped from rest from the same height in a vacuum. Compared to the lighter stone, the heavier stone hits the ground:',
      zh: '真空中将质量为 1 kg 和 5 kg 的两块石头从同一高度由静止释放，较重石头的落地时间（ ）。'
    },
    options: {
      en: ['5 times faster', 'in 1/5 the time', 'at the exact same time', 'with the same momentum'],
      zh: ['快 5 倍', '时间为原来的 1/5', '同时落地', '动量相同']
    },
    answer: 2,
    exp: {
      en: 'In free fall, all objects share the same acceleration g regardless of mass, so they land together.',
      zh: '自由落体加速度与质量无关，两石头同时落地。'
    }
  },
  {
    id: 'pm3_7',
    topic: 'Free Fall',
    q: {
      en: 'A ball is dropped from rest from a height of 20 m (g = 10 m/s²). What is its speed halfway down (at height 10 m)?',
      zh: '小球从 20 m 高处自由下落（g = 10 m/s²），下落到离地 10 m 处时的速度大小为（ ）。'
    },
    options: {
      en: ['10 m/s', '10√2 m/s', '20 m/s', '5√2 m/s'],
      zh: ['10 m/s', '10√2 m/s', '20 m/s', '5√2 m/s']
    },
    answer: 1,
    exp: {
      en: 'Distance fallen is Δh = 10 m. v = √(2gΔh) = √(2 × 10 × 10) = 10√2 m/s.',
      zh: '下落高度为 10 m，v = √(2gΔh) = 10√2 m/s。'
    }
  },
  {
    id: 'pm3_8',
    topic: 'Projectile Motion',
    q: {
      en: 'A projectile is launched horizontally from a table at 8 m/s and lands after 0.5 s (g = 10 m/s²). How high is the table?',
      zh: '一小球以 8 m/s 从桌面水平抛出，经 0.5 s 落地（g = 10 m/s²），桌面高度为（ ）。'
    },
    options: {
      en: ['1.25 m', '2.5 m', '4 m', '5 m'],
      zh: ['1.25 m', '2.5 m', '4 m', '5 m']
    },
    answer: 0,
    exp: {
      en: 'h = ½gt² = ½ × 10 × (0.5)² = 1.25 m.',
      zh: 'h = ½gt² = 5 × 0.25 = 1.25 m。'
    }
  },
  {
    id: 'pm3_9',
    topic: 'Hooke\'s Law',
    q: {
      en: 'A spring of constant k = 500 N/m is compressed by 4 cm. The magnitude of the restoring elastic force is:',
      zh: '劲度系数为 500 N/m 的弹簧被压缩 4 cm，其弹力大小为（ ）。'
    },
    options: {
      en: ['20 N', '200 N', '12.5 N', '2 N'],
      zh: ['20 N', '200 N', '12.5 N', '2 N']
    },
    answer: 0,
    exp: {
      en: 'F = kx = 500 × 0.04 = 20 N.',
      zh: 'F = kx = 500 × 0.04 = 20 N。'
    }
  },
  {
    id: 'pm3_10',
    topic: 'Forces',
    q: {
      en: 'Two perpendicular forces of 6 N and 8 N act on a 2 kg object initially at rest. Its acceleration is:',
      zh: '相互垂直的 6 N 和 8 N 两个力作用在 2 kg 的物体上，其加速度大小为（ ）。'
    },
    options: {
      en: ['7 m/s²', '5 m/s²', '1 m/s²', '10 m/s²'],
      zh: ['7 m/s²', '5 m/s²', '1 m/s²', '10 m/s²']
    },
    answer: 1,
    exp: {
      en: 'Resultant F = √(6² + 8²) = 10 N. a = F / m = 10 / 2 = 5 m/s².',
      zh: '合力 F = √(6² + 8²) = 10 N，a = 10 / 2 = 5 m/s²。'
    }
  },
  {
    id: 'pm3_11',
    topic: 'Equilibrium',
    q: {
      en: 'Three concurrent forces of 4 N, 7 N, and F keep a particle in equilibrium. Which value can F NOT take?',
      zh: '大小为 4 N、7 N 和 F 的三个共点力使质点平衡，F 不可能是（ ）。'
    },
    options: {
      en: ['3 N', '5 N', '11 N', '12 N'],
      zh: ['3 N', '5 N', '11 N', '12 N']
    },
    answer: 3,
    exp: {
      en: 'F must be in [|7 - 4|, 7 + 4] = [3 N, 11 N]. Thus 12 N is impossible.',
      zh: 'F 的范围为 [3 N, 11 N]，因此不可能是 12 N。'
    }
  },
  {
    id: 'pm3_12',
    topic: 'Friction',
    q: {
      en: 'A 4 kg block slides on a horizontal floor with μ = 0.3 (g = 10 m/s²). The magnitude of the kinetic friction force is:',
      zh: '4 kg 的木块在 μ = 0.3 的水平地面上滑动（g = 10 m/s²），滑动摩擦力大小为（ ）。'
    },
    options: {
      en: ['1.2 N', '12 N', '40 N', '13.3 N'],
      zh: ['1.2 N', '12 N', '40 N', '13.3 N']
    },
    answer: 1,
    exp: {
      en: 'f = μmg = 0.3 × 4 × 10 = 12 N.',
      zh: 'f = μmg = 0.3 × 4 × 10 = 12 N。'
    }
  },
  {
    id: 'pm3_13',
    topic: 'Newton\'s Second Law',
    q: {
      en: 'A 50 kg passenger rides an elevator accelerating upward at 2 m/s² (g = 10 m/s²). The normal force from the floor on the passenger is:',
      zh: '50 kg 的乘客站在以 2 m/s² 向上加速的电梯内（g = 10 m/s²），地板对乘客的支持力为（ ）。'
    },
    options: {
      en: ['400 N', '500 N', '600 N', '100 N'],
      zh: ['400 N', '500 N', '600 N', '100 N']
    },
    answer: 2,
    exp: {
      en: 'N = m(g + a) = 50 × (10 + 2) = 600 N.',
      zh: 'N = m(g + a) = 50 × 12 = 600 N。'
    }
  },
  {
    id: 'pm3_14',
    topic: 'Inertia',
    q: {
      en: 'Which object has the greatest inertia?',
      zh: '下列物体中惯性最大的是（ ）。'
    },
    options: {
      en: ['A 0.15 kg baseball moving at 40 m/s', 'A 1000 kg car parked at rest', 'A 70 kg runner sprinting at 10 m/s', 'A 2 kg bowling ball rolling at 8 m/s'],
      zh: ['以 40 m/s 飞行的 0.15 kg 棒球', '静止停放的 1000 kg 汽车', '以 10 m/s 奔跑的 70 kg 运动员', '以 8 m/s 滚动的 2 kg 保龄球']
    },
    answer: 1,
    exp: {
      en: 'Inertia depends solely on mass, regardless of speed. The 1000 kg car has the largest mass.',
      zh: '惯性大小仅由质量决定，与速度无关。1000 kg 的汽车惯性最大。'
    }
  },
  {
    id: 'pm3_15',
    topic: 'Inclined Planes',
    q: {
      en: 'A block of weight 50 N rests on a smooth 37° incline (sin37° = 0.6, cos37° = 0.8). The component of weight parallel to the incline is:',
      zh: '重 50 N 的物块放在倾角 37° 的光滑斜面上（sin37° = 0.6），重力沿斜面的分力为（ ）。'
    },
    options: {
      en: ['30 N', '40 N', '50 N', '25 N'],
      zh: ['30 N', '40 N', '50 N', '25 N']
    },
    answer: 0,
    exp: {
      en: 'F_parallel = G sin37° = 50 × 0.6 = 30 N.',
      zh: 'F_∥ = 50 × 0.6 = 30 N。'
    }
  },
  {
    id: 'pm3_16',
    topic: 'Circular Motion',
    q: {
      en: 'A 2 kg stone moves uniformly in a horizontal circle of radius 1 m at 4 m/s. The required centripetal force is:',
      zh: '2 kg 的石头在半径 1 m 的水平圆周上以 4 m/s 做匀速圆周运动，所需向心力为（ ）。'
    },
    options: {
      en: ['8 N', '16 N', '32 N', '4 N'],
      zh: ['8 N', '16 N', '32 N', '4 N']
    },
    answer: 2,
    exp: {
      en: 'F_c = mv² / r = (2 × 16) / 1 = 32 N.',
      zh: 'F_c = mv² / r = 32 N。'
    }
  },
  {
    id: 'pm3_17',
    topic: 'Work & Energy',
    q: {
      en: 'A 3 kg object moves at 4 m/s. Its kinetic energy is:',
      zh: '质量为 3 kg 的物体以 4 m/s 运动，其动能为（ ）。'
    },
    options: {
      en: ['12 J', '24 J', '48 J', '6 J'],
      zh: ['12 J', '24 J', '48 J', '6 J']
    },
    answer: 1,
    exp: {
      en: 'E_k = ½mv² = ½ × 3 × 16 = 24 J.',
      zh: 'E_k = ½mv² = 24 J。'
    }
  },
  {
    id: 'pm3_18',
    topic: 'Work & Energy',
    q: {
      en: 'A force of 25 N pushes a box 8 m along the direction of motion. The work done is:',
      zh: '25 N 的力沿运动方向推动木箱 8 m，该力做功为（ ）。'
    },
    options: {
      en: ['200 J', '100 J', '33 J', '3.125 J'],
      zh: ['200 J', '100 J', '33 J', '3.125 J']
    },
    answer: 0,
    exp: {
      en: 'W = F·d = 25 × 8 = 200 J.',
      zh: 'W = F·d = 200 J。'
    }
  },
  {
    id: 'pm3_19',
    topic: 'Power & Work',
    q: {
      en: 'A pump lifts 20 kg of water per second to a height of 5 m (g = 10 m/s²). The minimum power required is:',
      zh: '水泵每秒将 20 kg 的水提升 5 m 高（g = 10 m/s²），所需最小功率为（ ）。'
    },
    options: {
      en: ['100 W', '500 W', '1000 W', '2000 W'],
      zh: ['100 W', '500 W', '1000 W', '2000 W']
    },
    answer: 2,
    exp: {
      en: 'P = mgh / t = (20 × 10 × 5) / 1 = 1000 W.',
      zh: 'P = mgh / t = 1000 W。'
    }
  },
  {
    id: 'pm3_20',
    topic: 'Momentum & Impulse',
    q: {
      en: 'A 4 kg object moving at 3 m/s has a momentum magnitude of:',
      zh: '4 kg 的物体以 3 m/s 运动，其动量大小为（ ）。'
    },
    options: {
      en: ['12 kg·m/s', '18 kg·m/s', '7 kg·m/s', '36 kg·m/s'],
      zh: ['12 kg·m/s', '18 kg·m/s', '7 kg·m/s', '36 kg·m/s']
    },
    answer: 0,
    exp: {
      en: 'p = mv = 4 × 3 = 12 kg·m/s.',
      zh: 'p = mv = 12 kg·m/s。'
    }
  },
  {
    id: 'pm3_21',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 2 kg cart moving at 6 m/s collides and sticks to a stationary 4 kg cart on a smooth track. Their common final speed is:',
      zh: '光滑轨道上 2 kg 小车以 6 m/s 撞上静止的 4 kg 小车并粘在一起，共同速度为（ ）。'
    },
    options: {
      en: ['2 m/s', '3 m/s', '4 m/s', '1.5 m/s'],
      zh: ['2 m/s', '3 m/s', '4 m/s', '1.5 m/s']
    },
    answer: 0,
    exp: {
      en: 'v\' = (2 × 6) / (2 + 4) = 12 / 6 = 2 m/s.',
      zh: 'v\' = 12 / 6 = 2 m/s。'
    }
  },
  {
    id: 'pm3_22',
    topic: 'Simple Harmonic Motion',
    q: {
      en: 'A simple pendulum oscillates with frequency 0.5 Hz. Its period is:',
      zh: '一单摆的振动频率为 0.5 Hz，其周期为（ ）。'
    },
    options: {
      en: ['0.5 s', '1 s', '2 s', '4 s'],
      zh: ['0.5 s', '1 s', '2 s', '4 s']
    },
    answer: 2,
    exp: {
      en: 'T = 1 / f = 1 / 0.5 = 2 s.',
      zh: 'T = 1 / f = 2 s。'
    }
  },
  {
    id: 'pm3_23',
    topic: 'Waves',
    q: {
      en: 'Sound travels in air at 340 m/s. What is the wavelength of a 170 Hz sound wave?',
      zh: '空气中声速为 340 m/s，频率为 170 Hz 的声波波长为（ ）。'
    },
    options: {
      en: ['0.5 m', '2 m', '170 m', '4 m'],
      zh: ['0.5 m', '2 m', '170 m', '4 m']
    },
    answer: 1,
    exp: {
      en: 'λ = v / f = 340 / 170 = 2 m.',
      zh: 'λ = 340 / 170 = 2 m。'
    }
  },
  {
    id: 'pm3_24',
    topic: 'Electrostatics',
    q: {
      en: 'If the distance between two point charges is tripled while their charges remain unchanged, the Coulomb force becomes:',
      zh: '保持两电荷电量不变，距离变为原来的 3 倍，库仑力变为原来的（ ）。'
    },
    options: {
      en: ['1/3', '1/9', '3 times', '9 times'],
      zh: ['1/3', '1/9', '3 倍', '9 倍']
    },
    answer: 1,
    exp: {
      en: 'F ∝ 1/r², so tripling r reduces the force to 1/9.',
      zh: '距离变为 3 倍，库仑力变为原来的 1/9。'
    }
  },
  {
    id: 'pm3_25',
    topic: 'Electrostatics',
    q: {
      en: 'Two identical metal spheres carry +8q and -2q. After touching and separating, each sphere carries:',
      zh: '两个完全相同的金属球分别带 +8q 和 -2q，接触分开后每球带电（ ）。'
    },
    options: {
      en: ['+5q', '+3q', '+6q', '-3q'],
      zh: ['+5q', '+3q', '+6q', '-3q']
    },
    answer: 1,
    exp: {
      en: '(+8q - 2q) / 2 = +3q.',
      zh: '总电量平分：(+8q - 2q) / 2 = +3q。'
    }
  },
  {
    id: 'pm3_26',
    topic: 'Electrostatics',
    q: {
      en: 'A test charge of 4×10⁻⁶ C feels a force of 2×10⁻² N in an electric field. The field strength at that point is:',
      zh: '4×10⁻⁶ C 的试探电荷在电场中受力 2×10⁻² N，该点场强为（ ）。'
    },
    options: {
      en: ['5×10³ N/C', '8×10⁻⁸ N/C', '2×10⁻⁴ N/C', '5×10² N/C'],
      zh: ['5×10³ N/C', '8×10⁻⁸ N/C', '2×10⁻⁴ N/C', '5×10² N/C']
    },
    answer: 0,
    exp: {
      en: 'E = F / q = (2×10⁻²) / (4×10⁻⁶) = 5×10³ N/C.',
      zh: 'E = F / q = 5×10³ N/C。'
    }
  },
  {
    id: 'pm3_27',
    topic: 'Electrostatics',
    q: {
      en: 'Two parallel plates separated by 5 cm have a uniform electric field of 2000 V/m between them. The potential difference across the plates is:',
      zh: '两平行板相距 5 cm，板间匀强电场为 2000 V/m，板间电压为（ ）。'
    },
    options: {
      en: ['100 V', '400 V', '10000 V', '10 V'],
      zh: ['100 V', '400 V', '10000 V', '10 V']
    },
    answer: 0,
    exp: {
      en: 'U = E·d = 2000 × 0.05 = 100 V.',
      zh: 'U = E·d = 2000 × 0.05 = 100 V。'
    }
  },
  {
    id: 'pm3_28',
    topic: 'Electrostatics',
    q: {
      en: 'Along the direction of electric field lines, the electric potential:',
      zh: '沿着电场线的方向，电势（ ）。'
    },
    options: {
      en: ['increases', 'decreases', 'remains constant', 'first increases then decreases'],
      zh: ['升高', '降低', '不变', '先升高后降低']
    },
    answer: 1,
    exp: {
      en: 'Electric potential always decreases along the direction of electric field lines.',
      zh: '沿电场线方向电势逐渐降低。'
    }
  },
  {
    id: 'pm3_29',
    topic: 'Electric Current',
    q: {
      en: 'If 30 C of charge flows past a cross-section of a wire in 6 s, the average current is:',
      zh: '6 s 内通过导线横截面的电荷量为 30 C，电流为（ ）。'
    },
    options: {
      en: ['5 A', '180 A', '0.2 A', '24 A'],
      zh: ['5 A', '180 A', '0.2 A', '24 A']
    },
    answer: 0,
    exp: {
      en: 'I = q / t = 30 / 6 = 5 A.',
      zh: 'I = q / t = 30 / 6 = 5 A。'
    }
  },
  {
    id: 'pm3_30',
    topic: 'Circuits',
    q: {
      en: 'Two resistors of 6 Ω and 3 Ω are connected in parallel. Their equivalent resistance is:',
      zh: '6 Ω 和 3 Ω 的两个电阻并联，等效电阻为（ ）。'
    },
    options: {
      en: ['9 Ω', '4.5 Ω', '2 Ω', '1.5 Ω'],
      zh: ['9 Ω', '4.5 Ω', '2 Ω', '1.5 Ω']
    },
    answer: 2,
    exp: {
      en: 'R_eq = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω.',
      zh: 'R_eq = (6 × 3) / 9 = 2 Ω。'
    }
  },
  {
    id: 'pm3_31',
    topic: 'Circuits',
    q: {
      en: 'A resistor of 8 Ω carries a current of 3 A for 10 s. The heat generated is:',
      zh: '8 Ω 的电阻通过 3 A 电流 10 s 产生的热量为（ ）。'
    },
    options: {
      en: ['240 J', '720 J', '72 J', '80 J'],
      zh: ['240 J', '720 J', '72 J', '80 J']
    },
    answer: 1,
    exp: {
      en: 'Q = I²Rt = 9 × 8 × 10 = 720 J.',
      zh: 'Q = I²Rt = 9 × 8 × 10 = 720 J。'
    }
  },
  {
    id: 'pm3_32',
    topic: 'Circuits',
    q: {
      en: 'A 12 V battery with internal resistance 2 Ω is connected to a 4 Ω external resistor. The current is:',
      zh: '12 V、内阻 2 Ω 的电源接 4 Ω 外电阻，电流为（ ）。'
    },
    options: {
      en: ['2 A', '3 A', '6 A', '1 A'],
      zh: ['2 A', '3 A', '6 A', '1 A']
    },
    answer: 0,
    exp: {
      en: 'I = E / (R + r) = 12 / (4 + 2) = 2 A.',
      zh: 'I = 12 / 6 = 2 A。'
    }
  },
  {
    id: 'pm3_33',
    topic: 'Circuits',
    q: {
      en: 'A uniform wire has resistance R. If it is cut into two equal pieces and those two pieces are connected in parallel, the new resistance is:',
      zh: '电阻为 R 的均匀导线等分成两段后并联，总电阻变为（ ）。'
    },
    options: {
      en: ['R', 'R/2', 'R/4', '2R'],
      zh: ['R', 'R/2', 'R/4', '2R']
    },
    answer: 2,
    exp: {
      en: 'Each half has resistance R/2. Two R/2 resistors in parallel give R/4.',
      zh: '每段为 R/2，两段并联后为 R/4。'
    }
  },
  {
    id: 'pm3_34',
    topic: 'Magnetism',
    q: {
      en: 'A straight wire of length 0.5 m carrying 2 A sits parallel to a uniform 0.4 T magnetic field. The Ampère force on it is:',
      zh: '长 0.5 m、电流 2 A 的直导线平行于 0.4 T 匀强磁场放置，安培力为（ ）。'
    },
    options: {
      en: ['0.4 N', '0.2 N', '0 N', '0.8 N'],
      zh: ['0.4 N', '0.2 N', '0 N', '0.8 N']
    },
    answer: 2,
    exp: {
      en: 'When current is parallel to the magnetic field, θ = 0° and sin0° = 0, so F = 0.',
      zh: '导线与磁场平行时安培力为 0。'
    }
  },
  {
    id: 'pm3_35',
    topic: 'Magnetism',
    q: {
      en: 'The SI unit of magnetic flux density B is the:',
      zh: '磁感应强度 B 的国际单位是（ ）。'
    },
    options: {
      en: ['weber (Wb)', 'tesla (T)', 'volt (V)', 'ampere (A)'],
      zh: ['韦伯 (Wb)', '特斯拉 (T)', '伏特 (V)', '安培 (A)']
    },
    answer: 1,
    exp: {
      en: 'Magnetic flux density B is measured in teslas (T).',
      zh: '磁感应强度单位是特斯拉（T）。'
    }
  },
  {
    id: 'pm3_36',
    topic: 'Electromagnetic Induction',
    q: {
      en: 'A 50-turn coil experiences a flux change of 0.04 Wb in 0.1 s. The induced EMF is:',
      zh: '50 匝线圈在 0.1 s 内磁通量变化 0.04 Wb，感应电动势为（ ）。'
    },
    options: {
      en: ['2 V', '20 V', '0.2 V', '200 V'],
      zh: ['2 V', '20 V', '0.2 V', '200 V']
    },
    answer: 1,
    exp: {
      en: 'ε = N |ΔΦ/Δt| = 50 × (0.04 / 0.1) = 20 V.',
      zh: 'ε = 50 × 0.4 = 20 V。'
    }
  },
  {
    id: 'pm3_37',
    topic: 'Thermodynamics',
    q: {
      en: 'A fixed amount of ideal gas has pressure 200 kPa at volume 3 L. At constant temperature, if its volume expands to 6 L, the new pressure is:',
      zh: '一定质量理想气体在 3 L 时压强为 200 kPa，等温膨胀至 6 L 时压强变为（ ）。'
    },
    options: {
      en: ['100 kPa', '400 kPa', '200 kPa', '50 kPa'],
      zh: ['100 kPa', '400 kPa', '200 kPa', '50 kPa']
    },
    answer: 0,
    exp: {
      en: 'P₁V₁ = P₂V₂ → P₂ = (200 × 3) / 6 = 100 kPa.',
      zh: '由玻意耳定律 P₂ = 200 × 3 / 6 = 100 kPa。'
    }
  },
  {
    id: 'pm3_38',
    topic: 'Thermodynamics',
    q: {
      en: 'Absolute zero on the Celsius scale is approximately:',
      zh: '摄氏温标上的绝对零度约为（ ）。'
    },
    options: {
      en: ['0 °C', '-100 °C', '-273 °C', '-460 °C'],
      zh: ['0 °C', '-100 °C', '-273 °C', '-460 °C']
    },
    answer: 2,
    exp: {
      en: '0 K ≈ -273.15 °C (commonly rounded to -273 °C).',
      zh: '绝对零度约为 -273 °C。'
    }
  },
  {
    id: 'pm3_39',
    topic: 'Optics',
    q: {
      en: 'When light passes obliquely from air into glass, the angle of refraction is:',
      zh: '光从空气斜射入玻璃时，折射角（ ）。'
    },
    options: {
      en: ['greater than the angle of incidence', 'smaller than the angle of incidence', 'equal to the angle of incidence', 'equal to 90°'],
      zh: ['大于入射角', '小于入射角', '等于入射角', '等于 90°']
    },
    answer: 1,
    exp: {
      en: 'Glass is optically denser than air, so light bends toward the normal (r < i).',
      zh: '玻璃折射率大于空气，光线向法线偏折，折射角小于入射角。'
    }
  },
  {
    id: 'pm3_40',
    topic: 'Optics',
    q: {
      en: 'The speed of light in vacuum is c. In a medium of refractive index n = 1.5, the speed of light is:',
      zh: '真空中光速为 c，在折射率为 1.5 的介质中光速为（ ）。'
    },
    options: {
      en: ['1.5c', '2c/3', 'c', 'c/3'],
      zh: ['1.5c', '2c/3', 'c', 'c/3']
    },
    answer: 1,
    exp: {
      en: 'v = c / n = c / 1.5 = 2c/3.',
      zh: 'v = c / n = 2c/3。'
    }
  },
  {
    id: 'pm3_41',
    topic: 'Friction',
    q: {
      en: 'A horizontal force of 200 N presses a 2 kg block against a vertical wall (μ = 0.25, g = 10 m/s²). The block stays at rest. The static friction on it is:',
      zh: '用 200 N 水平力将 2 kg 木块压在竖直墙上静止（μ = 0.25），静摩擦力为（ ）。'
    },
    options: {
      en: ['50 N', '20 N', '200 N', '0 N'],
      zh: ['50 N', '20 N', '200 N', '0 N']
    },
    answer: 1,
    exp: {
      en: 'Static friction balances the weight: f = mg = 20 N (max friction is μN = 50 N).',
      zh: '静摩擦力与重力平衡，f = mg = 20 N。'
    }
  },
  {
    id: 'pm3_42',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 0.1 kg arrow moving at 40 m/s hits and embeds in a resting 1.9 kg block on a smooth table. The block\'s speed right after impact is:',
      zh: '0.1 kg 的箭以 40 m/s 射入静止在光滑桌面上的 1.9 kg 木块中，共同速度为（ ）。'
    },
    options: {
      en: ['2 m/s', '4 m/s', '1 m/s', '8 m/s'],
      zh: ['2 m/s', '4 m/s', '1 m/s', '8 m/s']
    },
    answer: 0,
    exp: {
      en: 'v\' = (0.1 × 40) / (0.1 + 1.9) = 4 / 2 = 2 m/s.',
      zh: 'v\' = 4 / 2 = 2 m/s。'
    }
  },
  {
    id: 'pm3_43',
    topic: 'Work & Energy',
    q: {
      en: 'A 2 kg ball falls freely from rest for 2 s (g = 10 m/s²). Its kinetic energy at t = 2 s is:',
      zh: '2 kg 的球由静止自由下落 2 s（g = 10 m/s²），t = 2 s 时动能为（ ）。'
    },
    options: {
      en: ['200 J', '400 J', '100 J', '800 J'],
      zh: ['200 J', '400 J', '100 J', '800 J']
    },
    answer: 1,
    exp: {
      en: 'v = gt = 20 m/s. E_k = ½mv² = ½(2)(400) = 400 J.',
      zh: 'v = 20 m/s，动能 E_k = 400 J。'
    }
  },
  {
    id: 'pm3_44',
    topic: 'Electrostatics',
    q: {
      en: 'Moving a charge of +5×10⁻⁶ C across a potential difference of 120 V requires the electric field to do work equal to:',
      zh: '+5×10⁻⁶ C 的电荷通过 120 V 电势差，电场力做功为（ ）。'
    },
    options: {
      en: ['6×10⁻⁴ J', '2.4×10⁻⁵ J', '6×10⁻³ J', '1.2×10⁻⁴ J'],
      zh: ['6×10⁻⁴ J', '2.4×10⁻⁵ J', '6×10⁻³ J', '1.2×10⁻⁴ J']
    },
    answer: 0,
    exp: {
      en: 'W = qU = (5×10⁻⁶)(120) = 6×10⁻⁴ J.',
      zh: 'W = qU = 6×10⁻⁴ J。'
    }
  },
  {
    id: 'pm3_45',
    topic: 'Magnetism',
    q: {
      en: 'Two particles of equal charge q and masses m and 2m enter the same uniform magnetic field perpendicularly with the same speed v. The ratio of their orbital radii r₁ : r₂ is:',
      zh: '电量相同、质量为 m 和 2m 的粒子以相同速度垂直进入同一匀强磁场，轨道半径之比 r₁ : r₂ 为（ ）。'
    },
    options: {
      en: ['1:2', '2:1', '1:4', '1:1'],
      zh: ['1:2', '2:1', '1:4', '1:1']
    },
    answer: 0,
    exp: {
      en: 'r = mv / (qB) ∝ m, so r₁ : r₂ = 1 : 2.',
      zh: 'r = mv / (qB) 与质量成正比，故为 1:2。'
    }
  },
  {
    id: 'pm3_46',
    topic: 'Circuits',
    q: {
      en: 'A light bulb is rated 220 V, 110 W. Its operating current is:',
      zh: '一盏额定参数为 220 V、110 W 的灯泡正常工作电流为（ ）。'
    },
    options: {
      en: ['0.5 A', '2 A', '1 A', '0.25 A'],
      zh: ['0.5 A', '2 A', '1 A', '0.25 A']
    },
    answer: 0,
    exp: {
      en: 'I = P / U = 110 / 220 = 0.5 A.',
      zh: 'I = P / U = 0.5 A。'
    }
  },
  {
    id: 'pm3_47',
    topic: 'Waves',
    q: {
      en: 'If a wave travels from one medium into another, which quantity remains unchanged?',
      zh: '一列波从一种介质进入另一种介质时，保持不变的物理量是（ ）。'
    },
    options: {
      en: ['Wave speed', 'Wavelength', 'Frequency', 'Amplitude'],
      zh: ['波速', '波长', '频率', '振幅']
    },
    answer: 2,
    exp: {
      en: 'Frequency is determined solely by the wave source and stays constant across media.',
      zh: '频率只由波源决定，在折射时保持不变。'
    }
  },
  {
    id: 'pm3_48',
    topic: 'Circular Motion',
    q: {
      en: 'A car rounds a flat curve of radius 50 m. If the coefficient of static friction is μ = 0.5 (g = 10 m/s²), the maximum safe speed without skidding is:',
      zh: '汽车在半径 50 m 的水平弯道转弯，静摩擦因数 μ = 0.5（g = 10 m/s²），不打滑的最大速度为（ ）。'
    },
    options: {
      en: ['10√5 m/s', '5√10 m/s', '25 m/s', '15 m/s'],
      zh: ['10√5 m/s', '5√10 m/s', '25 m/s', '15 m/s']
    },
    answer: 1,
    exp: {
      en: 'μmg = mv² / r → v = √(μgr) = √(0.5 × 10 × 50) = √250 = 5√10 m/s.',
      zh: 'v = √(μgr) = √250 = 5√10 m/s。'
    }
  }
];