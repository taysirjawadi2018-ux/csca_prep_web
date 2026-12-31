const PHYSICS_MOCK_2 = [
  {
    id: 'pm2_1',
    topic: 'Scalars & Vectors',
    q: {
      en: 'Which of the following physical quantities is a vector?',
      zh: '下列物理量中属于矢量的是（ ）。'
    },
    options: {
      en: ['Kinetic energy', 'Electric current', 'Displacement', 'Temperature'],
      zh: ['动能', '电流', '位移', '温度']
    },
    answer: 2,
    exp: {
      en: 'Displacement has both magnitude and direction, making it a vector. Kinetic energy, electric current, and temperature are scalars.',
      zh: '位移既有大小又有方向，是矢量。动能、电流和温度都是标量。'
    }
  },
  {
    id: 'pm2_2',
    topic: 'Units & Measurements',
    q: {
      en: 'In SI base units, the unit of force (newton, N) is equivalent to:',
      zh: '在国际单位制基本单位中，力的单位牛顿（N）等价于（ ）。'
    },
    options: {
      en: ['kg·m/s', 'kg·m/s²', 'kg·m²/s²', 'kg·m²/s³'],
      zh: ['kg·m/s', 'kg·m/s²', 'kg·m²/s²', 'kg·m²/s³']
    },
    answer: 1,
    exp: {
      en: 'From F = ma, 1 N = 1 kg × 1 m/s² = 1 kg·m/s².',
      zh: '由 F = ma 可知，1 N = 1 kg·m/s²。'
    }
  },
  {
    id: 'pm2_3',
    topic: 'Kinematics',
    q: {
      en: 'A cyclist rides 1200 m east in 100 s, then immediately turns around and rides 400 m west in 60 s. Her average velocity magnitude is:',
      zh: '一名骑行者向东骑行 1200 m 用时 100 s，随即掉头向西骑行 400 m 用时 60 s，其平均速度大小为（ ）。'
    },
    options: {
      en: ['5 m/s', '10 m/s', '8 m/s', '6 m/s'],
      zh: ['5 m/s', '10 m/s', '8 m/s', '6 m/s']
    },
    answer: 0,
    exp: {
      en: 'Net displacement = 1200 - 400 = 800 m east. Total time = 100 + 60 = 160 s. Average velocity = 800 / 160 = 5 m/s.',
      zh: '总位移 = 1200 - 400 = 800 m，总时间 = 160 s，平均速度 = 800 / 160 = 5 m/s。'
    }
  },
  {
    id: 'pm2_4',
    topic: 'Kinematics',
    q: {
      en: 'A car moving at 12 m/s accelerates uniformly at 2 m/s² for 5 s. Its final speed is:',
      zh: '一辆以 12 m/s 行驶的汽车以 2 m/s² 匀加速 5 s，其末速度为（ ）。'
    },
    options: {
      en: ['17 m/s', '22 m/s', '24 m/s', '10 m/s'],
      zh: ['17 m/s', '22 m/s', '24 m/s', '10 m/s']
    },
    answer: 1,
    exp: {
      en: 'v = v₀ + at = 12 + 2 × 5 = 22 m/s.',
      zh: 'v = v₀ + at = 12 + 2 × 5 = 22 m/s。'
    }
  },
  {
    id: 'pm2_5',
    topic: 'Kinematics',
    q: {
      en: 'A train decelerates uniformly from 30 m/s to rest over a distance of 150 m. The magnitude of its deceleration is:',
      zh: '一列火车从 30 m/s 匀减速至静止，滑行距离为 150 m，其减速度大小为（ ）。'
    },
    options: {
      en: ['3 m/s²', '5 m/s²', '6 m/s²', '2 m/s²'],
      zh: ['3 m/s²', '5 m/s²', '6 m/s²', '2 m/s²']
    },
    answer: 0,
    exp: {
      en: 'Using v² = v₀² - 2ax: 0 = 900 - 300a → a = 3 m/s².',
      zh: '由 v² = v₀² - 2ax 得 900 = 300a，解得 a = 3 m/s²。'
    }
  },
  {
    id: 'pm2_6',
    topic: 'Free Fall',
    q: {
      en: 'An object is dropped from rest and falls freely for 3 s (g = 10 m/s²). The distance it falls during the 3rd second alone is:',
      zh: '物体由静止自由下落 3 s（g = 10 m/s²），它在第 3 秒内下落的距离为（ ）。'
    },
    options: {
      en: ['45 m', '30 m', '25 m', '15 m'],
      zh: ['45 m', '30 m', '25 m', '15 m']
    },
    answer: 2,
    exp: {
      en: 'h₃ = ½g(3²) - ½g(2²) = 45 - 20 = 25 m.',
      zh: '第 3 秒内下落距离 = 45 - 20 = 25 m。'
    }
  },
  {
    id: 'pm2_7',
    topic: 'Projectile Motion',
    q: {
      en: 'A stone is thrown horizontally from a height of 45 m at 20 m/s (g = 10 m/s²). Its vertical speed upon hitting the ground is:',
      zh: '从 45 m 高处以 20 m/s 水平抛出一块石头（g = 10 m/s²），落地时其竖直分速度大小为（ ）。'
    },
    options: {
      en: ['20 m/s', '30 m/s', '45 m/s', '15 m/s'],
      zh: ['20 m/s', '30 m/s', '45 m/s', '15 m/s']
    },
    answer: 1,
    exp: {
      en: 'v_y = √(2gh) = √(2 × 10 × 45) = √900 = 30 m/s.',
      zh: 'v_y = √(2gh) = √900 = 30 m/s。'
    }
  },
  {
    id: 'pm2_8',
    topic: 'Hooke\'s Law',
    q: {
      en: 'A spring stretches from 15 cm to 21 cm when a 12 N weight hangs from it. Its spring constant k is:',
      zh: '一根弹簧悬挂 12 N 的重物时，长度由 15 cm 伸长到 21 cm，其劲度系数 k 为（ ）。'
    },
    options: {
      en: ['200 N/m', '2 N/m', '57 N/m', '120 N/m'],
      zh: ['200 N/m', '2 N/m', '57 N/m', '120 N/m']
    },
    answer: 0,
    exp: {
      en: 'Extension x = 21 - 15 = 6 cm = 0.06 m. k = F / x = 12 / 0.06 = 200 N/m.',
      zh: '伸长量 x = 0.06 m，k = 12 / 0.06 = 200 N/m。'
    }
  },
  {
    id: 'pm2_9',
    topic: 'Forces',
    q: {
      en: 'Two forces of 10 N and 6 N act on an object. The minimum possible magnitude of their resultant is:',
      zh: '大小分别为 10 N 和 6 N 的两个力作用在物体上，合力的最小可能值为（ ）。'
    },
    options: {
      en: ['4 N', '6 N', '16 N', '8 N'],
      zh: ['4 N', '6 N', '16 N', '8 N']
    },
    answer: 0,
    exp: {
      en: 'Minimum resultant occurs when forces are opposite: 10 - 6 = 4 N.',
      zh: '两力反向时合力最小：10 - 6 = 4 N。'
    }
  },
  {
    id: 'pm2_10',
    topic: 'Friction',
    q: {
      en: 'A 10 kg wooden crate is pushed across a horizontal floor at constant speed by a 25 N horizontal force (g = 10 m/s²). The coefficient of kinetic friction μ is:',
      zh: '用 25 N 的水平力推着 10 kg 的木箱在水平地面上匀速前进（g = 10 m/s²），动摩擦因数 μ 为（ ）。'
    },
    options: {
      en: ['0.25', '0.5', '0.4', '0.15'],
      zh: ['0.25', '0.5', '0.4', '0.15']
    },
    answer: 0,
    exp: {
      en: 'At constant speed, f = 25 N. μ = f / (mg) = 25 / 100 = 0.25.',
      zh: '匀速运动时 f = 25 N，μ = f / (mg) = 25 / 100 = 0.25。'
    }
  },
  {
    id: 'pm2_11',
    topic: 'Newton\'s Second Law',
    q: {
      en: 'A net force of 18 N acts on a 4.5 kg mass. Its acceleration is:',
      zh: '18 N 的合外力作用在 4.5 kg 的物体上，其加速度为（ ）。'
    },
    options: {
      en: ['2 m/s²', '4 m/s²', '6 m/s²', '9 m/s²'],
      zh: ['2 m/s²', '4 m/s²', '6 m/s²', '9 m/s²']
    },
    answer: 1,
    exp: {
      en: 'a = F / m = 18 / 4.5 = 4 m/s².',
      zh: 'a = F / m = 18 / 4.5 = 4 m/s²。'
    }
  },
  {
    id: 'pm2_12',
    topic: 'Newton\'s Third Law',
    q: {
      en: 'A book sits at rest on a horizontal table. The reaction force to the normal force exerted by the table on the book is:',
      zh: '一本书静止在水平桌面上，“桌面对书的支持力”的反作用力是（ ）。'
    },
    options: {
      en: ['The weight of the book', 'The downward force exerted by the book on the table', 'The gravity of Earth on the table', 'The normal force of the floor on the table'],
      zh: ['书的重力', '书对桌面的压力', '地球对桌子的引力', '地面对桌子的支持力']
    },
    answer: 1,
    exp: {
      en: 'Action and reaction act between the same two interacting objects: table on book ↔ book on table.',
      zh: '作用力与反作用力作用在相互作用的两个物体上：桌面对书的支持力 ↔ 书对桌面的压力。'
    }
  },
  {
    id: 'pm2_13',
    topic: 'Inclined Planes',
    q: {
      en: 'A 2 kg block rests on a fixed 30° inclined plane (g = 10 m/s²). The static friction force acting on the block is:',
      zh: '质量为 2 kg 的滑块静止在倾角 30° 的固定斜面上（g = 10 m/s²），它受到的静摩擦力大小为（ ）。'
    },
    options: {
      en: ['10 N', '10√3 N', '20 N', '5 N'],
      zh: ['10 N', '10√3 N', '20 N', '5 N']
    },
    answer: 0,
    exp: {
      en: 'Static friction balances the slope component of weight: f = mg sin30° = 2 × 10 × 0.5 = 10 N.',
      zh: 'f = mg sin30° = 2 × 10 × 0.5 = 10 N。'
    }
  },
  {
    id: 'pm2_14',
    topic: 'Circular Motion',
    q: {
      en: 'A wheel rotates uniformly with a period of 0.2 s. Its angular speed ω is:',
      zh: '一个轮子做匀速圆周运动，周期为 0.2 s，其角速度 ω 为（ ）。'
    },
    options: {
      en: ['5π rad/s', '10π rad/s', '2π rad/s', '20π rad/s'],
      zh: ['5π rad/s', '10π rad/s', '2π rad/s', '20π rad/s']
    },
    answer: 1,
    exp: {
      en: 'ω = 2π / T = 2π / 0.2 = 10π rad/s.',
      zh: 'ω = 2π / T = 2π / 0.2 = 10π rad/s。'
    }
  },
  {
    id: 'pm2_15',
    topic: 'Circular Motion',
    q: {
      en: 'Two points A and B sit on the same rigidly rotating disk with r_A = 3r_B. The ratio of their linear speeds v_A : v_B is:',
      zh: '同一匀速转动圆盘上两点 A、B 满足 r_A = 3r_B，它们的线速度之比 v_A : v_B 为（ ）。'
    },
    options: {
      en: ['1:3', '3:1', '9:1', '1:1'],
      zh: ['1:3', '3:1', '9:1', '1:1']
    },
    answer: 1,
    exp: {
      en: 'Both points share the same ω, so v_A : v_B = r_A : r_B = 3:1.',
      zh: '同轴转动角速度相同，线速度与半径成正比：3:1。'
    }
  },
  {
    id: 'pm2_16',
    topic: 'Gravity & Mass',
    q: {
      en: 'If the distance between two spheres is doubled while their masses remain unchanged, the gravitational force between them becomes:',
      zh: '若两个球体的质量不变而间距加倍，它们之间的万有引力变为原来的（ ）。'
    },
    options: {
      en: ['1/2', '1/4', '2 times', '4 times'],
      zh: ['1/2', '1/4', '2 倍', '4 倍']
    },
    answer: 1,
    exp: {
      en: 'By Newton\'s law of universal gravitation (F ∝ 1/r²), doubling r divides the force by 4.',
      zh: '由万有引力定律 F ∝ 1/r² 可知，间距加倍引力变为原来的 1/4。'
    }
  },
  {
    id: 'pm2_17',
    topic: 'Work & Energy',
    q: {
      en: 'A boy lifts a 5 kg backpack vertically upward by 1.2 m at constant speed (g = 10 m/s²). The work he does on the backpack is:',
      zh: '一名男孩将 5 kg 的书包匀速竖直提起 1.2 m（g = 10 m/s²），他对书包做的功为（ ）。'
    },
    options: {
      en: ['6 J', '60 J', '50 J', '120 J'],
      zh: ['6 J', '60 J', '50 J', '120 J']
    },
    answer: 1,
    exp: {
      en: 'W = mgh = 5 × 10 × 1.2 = 60 J.',
      zh: 'W = mgh = 5 × 10 × 1.2 = 60 J。'
    }
  },
  {
    id: 'pm2_18',
    topic: 'Work & Energy',
    q: {
      en: 'A 1 kg ball is thrown vertically upward with speed 10 m/s (no air resistance, g = 10 m/s²). The maximum height it reaches is:',
      zh: '1 kg 的小球以 10 m/s 竖直上抛（不计阻力，g = 10 m/s²），上升的最大高度为（ ）。'
    },
    options: {
      en: ['5 m', '10 m', '2.5 m', '20 m'],
      zh: ['5 m', '10 m', '2.5 m', '20 m']
    },
    answer: 0,
    exp: {
      en: 'h = v₀² / (2g) = 100 / 20 = 5 m.',
      zh: 'h = v₀² / (2g) = 100 / 20 = 5 m。'
    }
  },
  {
    id: 'pm2_19',
    topic: 'Power & Work',
    q: {
      en: 'A crane does 60,000 J of work in 15 s lifting a load at constant speed. Its power output is:',
      zh: '起重机在 15 s 内做功 60,000 J 匀速吊起重物，其输出功率为（ ）。'
    },
    options: {
      en: ['400 W', '4 kW', '9 kW', '40 kW'],
      zh: ['400 W', '4 kW', '9 kW', '40 kW']
    },
    answer: 1,
    exp: {
      en: 'P = W / t = 60,000 / 15 = 4,000 W = 4 kW.',
      zh: 'P = W / t = 60000 / 15 = 4000 W = 4 kW。'
    }
  },
  {
    id: 'pm2_20',
    topic: 'Momentum & Impulse',
    q: {
      en: 'A constant net force of 12 N acts on a resting object for 4 s. The object\'s final momentum is:',
      zh: '12 N 的恒定合外力作用在静止物体上 4 s，物体最终的动量为（ ）。'
    },
    options: {
      en: ['3 kg·m/s', '16 kg·m/s', '48 kg·m/s', '24 kg·m/s'],
      zh: ['3 kg·m/s', '16 kg·m/s', '48 kg·m/s', '24 kg·m/s']
    },
    answer: 2,
    exp: {
      en: 'p = I = F·t = 12 × 4 = 48 kg·m/s.',
      zh: 'p = F·t = 12 × 4 = 48 kg·m/s。'
    }
  },
  {
    id: 'pm2_21',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 60 kg swimmer stands at rest in a 120 kg stationary boat. If she dives horizontally at 4 m/s, the boat recoils at:',
      zh: '60 kg 的人静止站在 120 kg 的小船上，以 4 m/s 水平跳出（忽略水阻力），船的反冲速度大小为（ ）。'
    },
    options: {
      en: ['1 m/s', '2 m/s', '4 m/s', '8 m/s'],
      zh: ['1 m/s', '2 m/s', '4 m/s', '8 m/s']
    },
    answer: 1,
    exp: {
      en: 'm₁v₁ = m₂v₂ → 60 × 4 = 120v₂ → v₂ = 2 m/s.',
      zh: '由动量守恒 60 × 4 = 120v₂，得 v₂ = 2 m/s。'
    }
  },
  {
    id: 'pm2_22',
    topic: 'Simple Harmonic Motion',
    q: {
      en: 'A spring oscillator has an amplitude of 5 cm. During one complete oscillation, the total distance it travels is:',
      zh: '一弹簧振子的振幅为 5 cm，完成一次全振动通过的路程为（ ）。'
    },
    options: {
      en: ['5 cm', '10 cm', '20 cm', '0 cm'],
      zh: ['5 cm', '10 cm', '20 cm', '0 cm']
    },
    answer: 2,
    exp: {
      en: 'One full oscillation covers 4 amplitudes: 4 × 5 = 20 cm.',
      zh: '一次全振动经过的路程为 4A = 4 × 5 = 20 cm。'
    }
  },
  {
    id: 'pm2_23',
    topic: 'Waves',
    q: {
      en: 'A water wave moves at 6 m/s with a wavelength of 1.5 m. Its frequency is:',
      zh: '一列水波波速为 6 m/s，波长为 1.5 m，其频率为（ ）。'
    },
    options: {
      en: ['4 Hz', '9 Hz', '0.25 Hz', '4.5 Hz'],
      zh: ['4 Hz', '9 Hz', '0.25 Hz', '4.5 Hz']
    },
    answer: 0,
    exp: {
      en: 'f = v / λ = 6 / 1.5 = 4 Hz.',
      zh: 'f = v / λ = 6 / 1.5 = 4 Hz。'
    }
  },
  {
    id: 'pm2_24',
    topic: 'Electrostatics',
    q: {
      en: 'When a glass rod is rubbed with silk, the glass rod becomes positively charged because it:',
      zh: '丝绸摩擦过的玻璃棒带正电，是因为玻璃棒（ ）。'
    },
    options: {
      en: ['gained protons', 'lost electrons', 'gained electrons', 'lost neutrons'],
      zh: ['得到了质子', '失去了电子', '得到了电子', '失去了中子']
    },
    answer: 1,
    exp: {
      en: 'Charging by friction transfers electrons; losing negatively charged electrons leaves a positive charge.',
      zh: '摩擦起电是电子的转移，失去电子带正电。'
    }
  },
  {
    id: 'pm2_25',
    topic: 'Electrostatics',
    q: {
      en: 'Two point charges in vacuum are separated by 0.3 m. If one charge is doubled and the distance is kept constant, the Coulomb force:',
      zh: '真空中两个点电荷相距 0.3 m，保持距离不变将其中一个电荷加倍，库仑力（ ）。'
    },
    options: {
      en: ['halves', 'doubles', 'quadruples', 'stays the same'],
      zh: ['减半', '加倍', '变为四倍', '不变']
    },
    answer: 1,
    exp: {
      en: 'F = kq₁q₂ / r², so doubling one charge doubles F.',
      zh: '由库仑定律可知，一个电荷量加倍则库仑力加倍。'
    }
  },
  {
    id: 'pm2_26',
    topic: 'Electrostatics',
    q: {
      en: 'The electric field strength at a distance r from point charge Q is E. At distance 2r, the field strength is:',
      zh: '距点电荷 Q 为 r 处的场强为 E，则距其 2r 处的场强为（ ）。'
    },
    options: {
      en: ['E/2', 'E/4', '2E', '4E'],
      zh: ['E/2', 'E/4', '2E', '4E']
    },
    answer: 1,
    exp: {
      en: 'E ∝ 1/r², so doubling r reduces E to E/4.',
      zh: '场强与距离平方成反比，距离加倍场强变为 E/4。'
    }
  },
  {
    id: 'pm2_27',
    topic: 'Electrostatics',
    q: {
      en: 'Two parallel plates are 4 cm apart with a potential difference of 200 V. The uniform field strength between them is:',
      zh: '两平行金属板相距 4 cm，电压为 200 V，板间匀强电场场强为（ ）。'
    },
    options: {
      en: ['50 V/m', '5000 V/m', '800 V/m', '8000 V/m'],
      zh: ['50 V/m', '5000 V/m', '800 V/m', '8000 V/m']
    },
    answer: 1,
    exp: {
      en: 'd = 0.04 m. E = U / d = 200 / 0.04 = 5000 V/m.',
      zh: 'E = 200 / 0.04 = 5000 V/m。'
    }
  },
  {
    id: 'pm2_28',
    topic: 'Electrostatics',
    q: {
      en: 'A charge of -3×10⁻⁶ C sits at a point where electric potential is 400 V. Its electric potential energy is:',
      zh: '-3×10⁻⁶ C 的电荷放在电势为 400 V 处，其电势能为（ ）。'
    },
    options: {
      en: ['1.2×10⁻³ J', '-1.2×10⁻³ J', '7.5×10⁻⁹ J', '-1.2×10⁻⁴ J'],
      zh: ['1.2×10⁻³ J', '-1.2×10⁻³ J', '7.5×10⁻⁹ J', '-1.2×10⁻⁴ J']
    },
    answer: 1,
    exp: {
      en: 'E_p = qφ = (-3×10⁻⁶)(400) = -1.2×10⁻³ J.',
      zh: 'E_p = qφ = -1.2×10⁻³ J。'
    }
  },
  {
    id: 'pm2_29',
    topic: 'Circuits',
    q: {
      en: 'A uniform wire of resistance R is stretched uniformly to twice its original length. Its new resistance is:',
      zh: '一根电阻为 R 的均匀导线被均匀拉长为原来的 2 倍，其新电阻为（ ）。'
    },
    options: {
      en: ['2R', '4R', 'R/2', 'R/4'],
      zh: ['2R', '4R', 'R/2', 'R/4']
    },
    answer: 1,
    exp: {
      en: 'Volume stays constant, so doubling L halves S. R\' = ρ(2L)/(S/2) = 4R.',
      zh: '拉长后长度加倍、横截面积减半，电阻变为 4R。'
    }
  },
  {
    id: 'pm2_30',
    topic: 'Circuits',
    q: {
      en: 'Three resistors of 6 Ω each are connected in parallel. Their equivalent resistance is:',
      zh: '三个阻值均为 6 Ω 的电阻并联，总电阻为（ ）。'
    },
    options: {
      en: ['18 Ω', '6 Ω', '2 Ω', '3 Ω'],
      zh: ['18 Ω', '6 Ω', '2 Ω', '3 Ω']
    },
    answer: 2,
    exp: {
      en: 'R_eq = R / 3 = 6 / 3 = 2 Ω.',
      zh: 'R_eq = 6 / 3 = 2 Ω。'
    }
  },
  {
    id: 'pm2_31',
    topic: 'Circuits',
    q: {
      en: 'A 12 Ω resistor is connected across a 24 V battery. The power dissipated is:',
      zh: '12 Ω 电阻接在 24 V 电源两端，消耗的电功率为（ ）。'
    },
    options: {
      en: ['2 W', '48 W', '24 W', '288 W'],
      zh: ['2 W', '48 W', '24 W', '288 W']
    },
    answer: 1,
    exp: {
      en: 'P = U² / R = 576 / 12 = 48 W.',
      zh: 'P = U² / R = 576 / 12 = 48 W。'
    }
  },
  {
    id: 'pm2_32',
    topic: 'Circuits',
    q: {
      en: 'Two resistors R₁ = 3 Ω and R₂ = 6 Ω are connected in series across 18 V. The voltage across R₂ is:',
      zh: 'R₁ = 3 Ω 和 R₂ = 6 Ω 串联接在 18 V 电源两端，R₂ 两端的电压为（ ）。'
    },
    options: {
      en: ['6 V', '12 V', '9 V', '18 V'],
      zh: ['6 V', '12 V', '9 V', '18 V']
    },
    answer: 1,
    exp: {
      en: 'I = 18 / (3 + 6) = 2 A. U₂ = I·R₂ = 2 × 6 = 12 V.',
      zh: '电流 I = 18 / 9 = 2 A，U₂ = 2 × 6 = 12 V。'
    }
  },
  {
    id: 'pm2_33',
    topic: 'Circuits',
    q: {
      en: 'A battery with EMF 9 V and internal resistance 1 Ω supplies a current of 1.5 A. The terminal voltage is:',
      zh: '电动势 9 V、内阻 1 Ω 的电源输出电流为 1.5 A，路端电压为（ ）。'
    },
    options: {
      en: ['7.5 V', '9 V', '6 V', '8.5 V'],
      zh: ['7.5 V', '9 V', '6 V', '8.5 V']
    },
    answer: 0,
    exp: {
      en: 'U = E - Ir = 9 - 1.5(1) = 7.5 V.',
      zh: 'U = E - Ir = 9 - 1.5 = 7.5 V。'
    }
  },
  {
    id: 'pm2_34',
    topic: 'Magnetism',
    q: {
      en: 'A straight wire 0.2 m long carries 3 A at 30° to a 0.5 T uniform magnetic field. The Ampère force on the wire is:',
      zh: '长 0.2 m、电流 3 A 的直导线与 0.5 T 匀强磁场成 30° 角放置，所受安培力为（ ）。'
    },
    options: {
      en: ['0.3 N', '0.15 N', '0.15√3 N', '0 N'],
      zh: ['0.3 N', '0.15 N', '0.15√3 N', '0 N']
    },
    answer: 1,
    exp: {
      en: 'F = BIL sin30° = 0.5 × 3 × 0.2 × 0.5 = 0.15 N.',
      zh: 'F = BIL sin30° = 0.15 N。'
    }
  },
  {
    id: 'pm2_35',
    topic: 'Magnetism',
    q: {
      en: 'The magnetic flux through a 0.4 m² coil perpendicular to a uniform 0.25 T field is:',
      zh: '面积 0.4 m² 的线圈垂直于 0.25 T 匀强磁场放置，磁通量为（ ）。'
    },
    options: {
      en: ['0.1 Wb', '1 Wb', '0.65 Wb', '0.01 Wb'],
      zh: ['0.1 Wb', '1 Wb', '0.65 Wb', '0.01 Wb']
    },
    answer: 0,
    exp: {
      en: 'Φ = B·S = 0.25 × 0.4 = 0.1 Wb.',
      zh: 'Φ = 0.25 × 0.4 = 0.1 Wb。'
    }
  },
  {
    id: 'pm2_36',
    topic: 'Electromagnetic Induction',
    q: {
      en: 'In a 10-turn coil, the magnetic flux decreases uniformly by 0.6 Wb in 0.3 s. The induced EMF is:',
      zh: '10 匝线圈在 0.3 s 内磁通量均匀减少 0.6 Wb，感应电动势为（ ）。'
    },
    options: {
      en: ['2 V', '20 V', '1.8 V', '6 V'],
      zh: ['2 V', '20 V', '1.8 V', '6 V']
    },
    answer: 1,
    exp: {
      en: 'ε = N |ΔΦ/Δt| = 10 × (0.6 / 0.3) = 20 V.',
      zh: 'ε = 10 × 2 = 20 V。'
    }
  },
  {
    id: 'pm2_37',
    topic: 'Thermodynamics',
    q: {
      en: 'At constant pressure, an ideal gas has volume 2 m³ at 250 K. At 500 K its volume is:',
      zh: '一定质量的理想气体等压变化，250 K 时体积为 2 m³，500 K 时体积为（ ）。'
    },
    options: {
      en: ['1 m³', '2 m³', '4 m³', '3 m³'],
      zh: ['1 m³', '2 m³', '4 m³', '3 m³']
    },
    answer: 2,
    exp: {
      en: 'V₂ = V₁(T₂/T₁) = 2 × (500 / 250) = 4 m³.',
      zh: 'V₂ = 2 × 2 = 4 m³。'
    }
  },
  {
    id: 'pm2_38',
    topic: 'Thermodynamics',
    q: {
      en: 'When a fixed mass of ideal gas expands at constant temperature, its internal energy:',
      zh: '一定质量的理想气体等温膨胀时，其内能（ ）。'
    },
    options: {
      en: ['increases', 'decreases', 'remains unchanged', 'becomes zero'],
      zh: ['增加', '减少', '保持不变', '变为零']
    },
    answer: 2,
    exp: {
      en: 'The internal energy of an ideal gas depends only on temperature; constant T means constant internal energy.',
      zh: '理想气体内能只与温度有关，温度不变内能不变。'
    }
  },
  {
    id: 'pm2_39',
    topic: 'Optics',
    q: {
      en: 'A light ray hits a plane mirror at an angle of incidence of 35°. The angle of reflection is:',
      zh: '一束光以 35° 入射角射向平面镜，反射角为（ ）。'
    },
    options: {
      en: ['35°', '55°', '70°', '90°'],
      zh: ['35°', '55°', '70°', '90°']
    },
    answer: 0,
    exp: {
      en: 'Angle of reflection equals angle of incidence: 35°.',
      zh: '反射角等于入射角，为 35°。'
    }
  },
  {
    id: 'pm2_40',
    topic: 'Optics',
    q: {
      en: 'The critical angle for total internal reflection from a medium of refractive index n = √2 into air is:',
      zh: '折射率为 √2 的介质射向空气发生全反射的临界角为（ ）。'
    },
    options: {
      en: ['30°', '45°', '60°', '90°'],
      zh: ['30°', '45°', '60°', '90°']
    },
    answer: 1,
    exp: {
      en: 'sin C = 1 / n = 1 / √2 → C = 45°.',
      zh: 'sin C = 1 / √2，得 C = 45°。'
    }
  },
  {
    id: 'pm2_41',
    topic: 'Electrostatics',
    q: {
      en: 'Two identical metal spheres carry +9q and -3q. After touching and returning to the same distance, the ratio of new force to old force F₂/F₁ is:',
      zh: '两个相同的金属球带电 +9q 和 -3q，接触后放回原处，新库仑力与原来之比 F₂/F₁ 为（ ）。'
    },
    options: {
      en: ['1/3', '3/1', '1/9', '9/1'],
      zh: ['1/3', '3/1', '1/9', '9/1']
    },
    answer: 0,
    exp: {
      en: 'Old force ∝ |9 × -3| = 27. After touching, each has +3q, so new force ∝ 3 × 3 = 9. Ratio = 9/27 = 1/3.',
      zh: '原来正比于 27，接触后各带 +3q，新力正比于 9，比值为 1/3。'
    }
  },
  {
    id: 'pm2_42',
    topic: 'Work & Energy',
    q: {
      en: 'A 4 kg block slides down a smooth 30° slope for 2 m from rest (g = 10 m/s²). Its speed at the bottom is:',
      zh: '4 kg 的滑块从倾角 30° 的光滑斜面由静止下滑 2 m（g = 10 m/s²），到底端时的速度为（ ）。'
    },
    options: {
      en: ['2√5 m/s', '4 m/s', '√10 m/s', '5 m/s'],
      zh: ['2√5 m/s', '4 m/s', '√10 m/s', '5 m/s']
    },
    answer: 0,
    exp: {
      en: 'Height h = 2 sin30° = 1 m. v = √(2gh) = √20 = 2√5 m/s.',
      zh: 'h = 1 m，v = √(2gh) = 2√5 m/s。'
    }
  },
  {
    id: 'pm2_43',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 2 kg ball moving at 5 m/s collides elastically head-on with a stationary 2 kg ball. The speed of the second ball afterward is:',
      zh: '2 kg 的球以 5 m/s 正碰静止的 2 kg 球（完全弹性碰撞），碰后第二球的速度为（ ）。'
    },
    options: {
      en: ['0 m/s', '2.5 m/s', '5 m/s', '10 m/s'],
      zh: ['0 m/s', '2.5 m/s', '5 m/s', '10 m/s']
    },
    answer: 2,
    exp: {
      en: 'Equal-mass elastic head-on collisions exchange velocities, so the second ball moves at 5 m/s.',
      zh: '等质量弹性正碰交换速度，故第二球速度为 5 m/s。'
    }
  },
  {
    id: 'pm2_44',
    topic: 'Power & Work',
    q: {
      en: 'A 3 kg object falls freely from rest. At t = 2 s (g = 10 m/s²), the instantaneous power of gravity is:',
      zh: '3 kg 的物体由静止自由下落，t = 2 s 时刻重力的瞬时功率为（g = 10 m/s²）（ ）。'
    },
    options: {
      en: ['300 W', '600 W', '120 W', '60 W'],
      zh: ['300 W', '600 W', '120 W', '60 W']
    },
    answer: 1,
    exp: {
      en: 'v = gt = 20 m/s. P = mgv = 3 × 10 × 20 = 600 W.',
      zh: 'v = 20 m/s，P = mgv = 600 W。'
    }
  },
  {
    id: 'pm2_45',
    topic: 'Circuits',
    q: {
      en: 'An electric motor has coil resistance 4 Ω and draws 2 A at 50 V. The useful mechanical power output is:',
      zh: '一电动机线圈电阻 4 Ω，工作电压 50 V、电流 2 A，其输出的机械功率为（ ）。'
    },
    options: {
      en: ['100 W', '84 W', '16 W', '68 W'],
      zh: ['100 W', '84 W', '16 W', '68 W']
    },
    answer: 1,
    exp: {
      en: 'Input P = UI = 100 W. Heat loss P_heat = I²R = 16 W. Output = 100 - 16 = 84 W.',
      zh: '总功率 100 W，发热功率 16 W，机械输出功率 = 84 W。'
    }
  },
  {
    id: 'pm2_46',
    topic: 'Magnetism',
    q: {
      en: 'A charged particle enters a uniform magnetic field perpendicularly and travels in a circle. The work done by the Lorentz force on the particle is:',
      zh: '带电粒子垂直进入匀强磁场做匀速圆周运动，洛伦兹力对粒子做的功为（ ）。'
    },
    options: {
      en: ['positive', 'negative', 'zero', 'depends on charge sign'],
      zh: ['正功', '负功', '零', '取决于电荷正负']
    },
    answer: 2,
    exp: {
      en: 'The Lorentz force is always perpendicular to velocity, so it does zero work.',
      zh: '洛伦兹力始终与速度方向垂直，不做功。'
    }
  },
  {
    id: 'pm2_47',
    topic: 'Kinematics',
    q: {
      en: 'A car travels at 15 m/s with reaction time 0.6 s and braking deceleration 5 m/s². The total stopping distance is:',
      zh: '汽车以 15 m/s 行驶，反应时间 0.6 s，刹车减速度 5 m/s²，总停车距离为（ ）。'
    },
    options: {
      en: ['22.5 m', '31.5 m', '9 m', '45 m'],
      zh: ['22.5 m', '31.5 m', '9 m', '45 m']
    },
    answer: 1,
    exp: {
      en: 'Reaction d₁ = 15 × 0.6 = 9 m. Braking d₂ = 225 / 10 = 22.5 m. Total = 31.5 m.',
      zh: '反应距离 9 m + 刹车距离 22.5 m = 31.5 m。'
    }
  },
  {
    id: 'pm2_48',
    topic: 'Electromagnetic Induction',
    q: {
      en: 'A conducting rod of length L slides at constant speed v perpendicular to a uniform magnetic field B on smooth rails connected to resistor R. The induced current is:',
      zh: '长为 L 的导体棒以速度 v 垂直切割匀强磁场 B，回路总电阻为 R，感应电流大小为（ ）。'
    },
    options: {
      en: ['BLv / R', 'BLvR', 'B²L²v / R', 'BR / Lv'],
      zh: ['BLv / R', 'BLvR', 'B²L²v / R', 'BR / Lv']
    },
    answer: 0,
    exp: {
      en: 'Induced EMF ε = BLv. By Ohm\'s Law, I = ε / R = BLv / R.',
      zh: '感应电动势 ε = BLv，电流 I = BLv / R。'
    }
  }
];