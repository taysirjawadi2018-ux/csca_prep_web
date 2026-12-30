const PHYSICS_MOCK_1 = [
  {
    id: 'pm1_1',
    topic: 'Scalars & Vectors',
    q: {
      en: 'Which of the following groups contains only scalar quantities?',
      zh: '下列各组物理量中，全部为标量的是（ ）。'
    },
    options: {
      en: ['time, speed, electric potential', 'velocity, mass, energy', 'force, distance, work', 'momentum, temperature, charge'],
      zh: ['时间、速率、电势', '速度、质量、能量', '力、路程、功', '动量、温度、电荷量']
    },
    answer: 0,
    exp: {
      en: 'Time, speed, and electric potential have magnitude only (scalars). Velocity, force, and momentum are vectors.',
      zh: '时间、速率和电势只有大小没有方向，都是标量。速度、力和动量是矢量。'
    }
  },
  {
    id: 'pm1_2',
    topic: 'Units & Measurements',
    q: {
      en: 'The SI units of power, momentum, and magnetic flux are, in order:',
      zh: '功率、动量和磁通量的国际单位制单位依次是（ ）。'
    },
    options: {
      en: ['joule, newton, tesla', 'watt, kg·m/s, weber', 'watt, N/s, tesla', 'volt, kg·m/s, weber'],
      zh: ['焦耳、牛顿、特斯拉', '瓦特、kg·m/s、韦伯', '瓦特、N/s、特斯拉', '伏特、kg·m/s、韦伯']
    },
    answer: 1,
    exp: {
      en: 'Power is measured in watts (W), momentum in kg·m/s (or N·s), and magnetic flux in webers (Wb).',
      zh: '功率单位是瓦特（W），动量单位是 kg·m/s，磁通量单位是韦伯（Wb）。'
    }
  },
  {
    id: 'pm1_3',
    topic: 'Gravity & Mass',
    q: {
      en: 'An astronaut has a mass of 72 kg on Earth. On a planet where gravitational acceleration is 1/4 of Earth\'s, the astronaut\'s mass and weight are (g_Earth = 10 m/s²):',
      zh: '一名宇航员在地球上的质量为 72 kg。在重力加速度为地球 1/4 的某行星上，其质量和重力分别为（g_地 = 10 m/s²）（ ）。'
    },
    options: {
      en: ['18 kg, 180 N', '72 kg, 720 N', '72 kg, 180 N', '18 kg, 720 N'],
      zh: ['18 kg, 180 N', '72 kg, 720 N', '72 kg, 180 N', '18 kg, 720 N']
    },
    answer: 2,
    exp: {
      en: 'Mass does not change with location (72 kg). Weight becomes W = 72 × (10 / 4) = 180 N.',
      zh: '质量不随位置改变，仍为 72 kg；重力 W = 72 × (10 / 4) = 180 N。'
    }
  },
  {
    id: 'pm1_4',
    topic: 'Hooke\'s Law',
    q: {
      en: 'A light spring has an original length of 12 cm and a spring constant of 200 N/m. If a 10 N pulling force stretches it within its elastic limit, its new length is:',
      zh: '一轻质弹簧原长 12 cm，劲度系数为 200 N/m。在弹性限度内用 10 N 的力拉它，其新长度为（ ）。'
    },
    options: {
      en: ['15 cm', '17 cm', '14 cm', '22 cm'],
      zh: ['15 cm', '17 cm', '14 cm', '22 cm']
    },
    answer: 1,
    exp: {
      en: 'Extension x = F / k = 10 / 200 = 0.05 m = 5 cm. New length = 12 + 5 = 17 cm.',
      zh: '伸长量 x = F / k = 10 / 200 = 0.05 m = 5 cm，新长度 = 12 + 5 = 17 cm。'
    }
  },
  {
    id: 'pm1_5',
    topic: 'Forces',
    q: {
      en: 'Two forces of 9 N and 4 N act on a particle at the same time. Which of the following CANNOT be the magnitude of their resultant force?',
      zh: '大小为 9 N 和 4 N 的两个力同时作用在一质点上，它们的合力大小不可能是（ ）。'
    },
    options: {
      en: ['5 N', '7 N', '13 N', '14 N'],
      zh: ['5 N', '7 N', '13 N', '14 N']
    },
    answer: 3,
    exp: {
      en: 'The resultant force must lie between |9 - 4| = 5 N and 9 + 4 = 13 N. Thus 14 N is impossible.',
      zh: '合力大小范围为 5 N 到 13 N，因此不可能是 14 N。'
    }
  },
  {
    id: 'pm1_6',
    topic: 'Forces',
    q: {
      en: 'Two forces F₁ = 9 N and F₂ = 12 N act perpendicular to each other on an object. The magnitude of their resultant is:',
      zh: '两个相互垂直的力 F₁ = 9 N 和 F₂ = 12 N 作用在同一物体上，其合力大小为（ ）。'
    },
    options: {
      en: ['21 N', '15 N', '3 N', '10.5 N'],
      zh: ['21 N', '15 N', '3 N', '10.5 N']
    },
    answer: 1,
    exp: {
      en: 'F = √(9² + 12²) = √(81 + 144) = √225 = 15 N.',
      zh: '由勾股定理得 F = √(9² + 12²) = 15 N。'
    }
  },
  {
    id: 'pm1_7',
    topic: 'Friction',
    q: {
      en: 'A 6 kg box rests on a horizontal floor with coefficient of friction μ = 0.25. If a horizontal force of 10 N pulls it, the friction force on the box is:',
      zh: '质量为 6 kg 的木箱静止在水平地面上，动摩擦因数 μ = 0.25。用 10 N 的水平力拉它，木箱受到的摩擦力为（ ）。'
    },
    options: {
      en: ['15 N', '10 N', '5 N', '0 N'],
      zh: ['15 N', '10 N', '5 N', '0 N']
    },
    answer: 1,
    exp: {
      en: 'Max static friction f_max = μmg = 0.25 × 6 × 10 = 15 N. Since 10 N < 15 N, the box stays at rest and static friction equals 10 N.',
      zh: '最大静摩擦力 f_max = 0.25 × 6 × 10 = 15 N。因拉力 10 N < 15 N，木箱静止，静摩擦力为 10 N。'
    }
  },
  {
    id: 'pm1_8',
    topic: 'Kinematics',
    q: {
      en: 'A runner completes half a lap around a circular track of radius 20 m. The magnitude of her displacement and the distance she ran are, respectively:',
      zh: '一名跑者沿半径为 20 m 的圆形跑道跑了半圈，她的位移大小和路程分别是（ ）。'
    },
    options: {
      en: ['40 m, 20π m', '20π m, 40 m', '20 m, 40π m', '0 m, 20π m'],
      zh: ['40 m, 20π m', '20π m, 40 m', '20 m, 40π m', '0 m, 20π m']
    },
    answer: 0,
    exp: {
      en: 'Displacement is the diameter: 2R = 40 m. Distance is half the circumference: πR = 20π m.',
      zh: '位移等于直径 2R = 40 m，路程等于半圆弧长 πR = 20π m。'
    }
  },
  {
    id: 'pm1_9',
    topic: 'Kinematics',
    q: {
      en: 'A train moves uniformly along a straight track at 90 km/h. How many meters does it travel in 4 s?',
      zh: '一列火车在平直轨道上以 90 km/h 的速度匀速行驶，4 s 内行驶的距离为（ ）。'
    },
    options: {
      en: ['360 m', '100 m', '25 m', '90 m'],
      zh: ['360 m', '100 m', '25 m', '90 m']
    },
    answer: 1,
    exp: {
      en: 'Convert speed: 90 km/h = 90 / 3.6 = 25 m/s. Distance = 25 × 4 = 100 m.',
      zh: '90 km/h = 25 m/s，4 s 内路程 s = 25 × 4 = 100 m。'
    }
  },
  {
    id: 'pm1_10',
    topic: 'Kinematics',
    q: {
      en: 'Starting from rest, a scooter accelerates uniformly at 2 m/s². What is its displacement during the 3rd second alone?',
      zh: '一滑板车由静止开始以 2 m/s² 的加速度做匀加速直线运动，它在第 3 秒内的位移为（ ）。'
    },
    options: {
      en: ['9 m', '5 m', '4 m', '6 m'],
      zh: ['9 m', '5 m', '4 m', '6 m']
    },
    answer: 1,
    exp: {
      en: 'x_3rd = x(3) - x(2) = ½(2)(3²) - ½(2)(2²) = 9 - 4 = 5 m.',
      zh: '第 3 秒内位移 = 前 3 秒位移 − 前 2 秒位移 = 9 − 4 = 5 m。'
    }
  },
  {
    id: 'pm1_11',
    topic: 'Free Fall',
    q: {
      en: 'A stone is dropped from rest from a cliff of height 80 m. How long does it take to hit the ground?',
      zh: '一块石头从 80 m 高的悬崖由静止自由下落，落地所需时间为（ ）。'
    },
    options: {
      en: ['2 s', '4 s', '8 s', '16 s'],
      zh: ['2 s', '4 s', '8 s', '16 s']
    },
    answer: 1,
    exp: {
      en: 'h = ½gt² → 80 = 5t² → t² = 16 → t = 4 s.',
      zh: '由 h = ½gt² 得 80 = 5t²，解得 t = 4 s。'
    }
  },
  {
    id: 'pm1_12',
    topic: 'Free Fall',
    q: {
      en: 'An object falls freely from a height of 45 m. What is its speed just before striking the ground?',
      zh: '一物体从 45 m 高处自由下落，落地前瞬间的速度大小为（ ）。'
    },
    options: {
      en: ['30 m/s', '20 m/s', '15 m/s', '45 m/s'],
      zh: ['30 m/s', '20 m/s', '15 m/s', '45 m/s']
    },
    answer: 0,
    exp: {
      en: 'v² = 2gh = 2 × 10 × 45 = 900 → v = 30 m/s.',
      zh: '由 v² = 2gh = 2 × 10 × 45 = 900，得 v = 30 m/s。'
    }
  },
  {
    id: 'pm1_13',
    topic: 'Circular Motion',
    q: {
      en: 'A satellite moves uniformly on a circle of radius 4 m with angular speed 5 rad/s. Its linear speed and centripetal acceleration are, respectively:',
      zh: '一质点在半径为 4 m 的圆周上以 5 rad/s 的角速度做匀速圆周运动，其线速度和向心加速度分别为（ ）。'
    },
    options: {
      en: ['20 m/s, 100 m/s²', '20 m/s, 20 m/s²', '1.25 m/s, 25 m/s²', '9 m/s, 100 m/s²'],
      zh: ['20 m/s, 100 m/s²', '20 m/s, 20 m/s²', '1.25 m/s, 25 m/s²', '9 m/s, 100 m/s²']
    },
    answer: 0,
    exp: {
      en: 'v = ωr = 5 × 4 = 20 m/s. a_c = ω²r = 25 × 4 = 100 m/s².',
      zh: 'v = ωr = 20 m/s，a_c = ω²r = 25 × 4 = 100 m/s²。'
    }
  },
  {
    id: 'pm1_14',
    topic: 'Newton\'s Second Law',
    q: {
      en: 'A 3 kg object rests on a rough horizontal table (μ = 0.2). A horizontal pulling force of 15 N is applied. What is its acceleration?',
      zh: '质量为 3 kg 的物体放在粗糙水平桌面上（μ = 0.2），施加 15 N 的水平拉力后，其加速度为（ ）。'
    },
    options: {
      en: ['5 m/s²', '3 m/s²', '2 m/s²', '4 m/s²'],
      zh: ['5 m/s²', '3 m/s²', '2 m/s²', '4 m/s²']
    },
    answer: 1,
    exp: {
      en: 'Friction f = μmg = 0.2 × 3 × 10 = 6 N. Net force = 15 - 6 = 9 N. Acceleration a = 9 / 3 = 3 m/s².',
      zh: '摩擦力 f = 6 N，合力 = 15 - 6 = 9 N，加速度 a = 9 / 3 = 3 m/s²。'
    }
  },
  {
    id: 'pm1_15',
    topic: 'Newton\'s Second Law',
    q: {
      en: 'A 60 kg person stands on a scale inside an elevator accelerating downward at 2 m/s². The scale reads:',
      zh: '质量为 60 kg 的人站在以 2 m/s² 向下加速的电梯内的体重秤上，秤的示数为（ ）。'
    },
    options: {
      en: ['600 N', '720 N', '480 N', '120 N'],
      zh: ['600 N', '720 N', '480 N', '120 N']
    },
    answer: 2,
    exp: {
      en: 'mg - N = ma → N = m(g - a) = 60 × (10 - 2) = 480 N.',
      zh: '由 mg - N = ma 得 N = 60 × (10 - 2) = 480 N。'
    }
  },
  {
    id: 'pm1_16',
    topic: 'Inclined Planes',
    q: {
      en: 'A block slides from rest down a smooth 30° incline. Its speed after 3 s is:',
      zh: '一滑块从倾角为 30° 的光滑斜面由静止下滑，3 s 末的速度为（ ）。'
    },
    options: {
      en: ['15 m/s', '30 m/s', '10 m/s', '5 m/s'],
      zh: ['15 m/s', '30 m/s', '10 m/s', '5 m/s']
    },
    answer: 0,
    exp: {
      en: 'a = g sin30° = 5 m/s². After 3 s, v = at = 5 × 3 = 15 m/s.',
      zh: '加速度 a = g sin30° = 5 m/s²，3 s 末速度 v = 5 × 3 = 15 m/s。'
    }
  },
  {
    id: 'pm1_17',
    topic: 'Work & Energy',
    q: {
      en: 'A force of 40 N acts at 60° above the horizontal to pull a crate 5 m along a floor. The work done by this force is:',
      zh: '与水平方向成 60° 角、大小为 40 N 的力拉着木箱沿地面移动 5 m，该力做的功为（ ）。'
    },
    options: {
      en: ['200 J', '100 J', '100√3 J', '50 J'],
      zh: ['200 J', '100 J', '100√3 J', '50 J']
    },
    answer: 1,
    exp: {
      en: 'W = F·d·cos60° = 40 × 5 × 0.5 = 100 J.',
      zh: 'W = F·d·cos60° = 40 × 5 × 0.5 = 100 J。'
    }
  },
  {
    id: 'pm1_18',
    topic: 'Work & Energy',
    q: {
      en: 'A 2 kg ball accelerates from 3 m/s to 7 m/s on a smooth horizontal surface. The net work done on the ball is:',
      zh: '光滑水平面上质量为 2 kg 的球速度从 3 m/s 增加到 7 m/s，合外力对它做的功为（ ）。'
    },
    options: {
      en: ['40 J', '16 J', '49 J', '20 J'],
      zh: ['40 J', '16 J', '49 J', '20 J']
    },
    answer: 0,
    exp: {
      en: 'W = ½m(v₂² - v₁²) = ½(2)(49 - 9) = 40 J.',
      zh: '由动能定理 W = ½m(v₂² - v₁²) = ½(2)(49 - 9) = 40 J。'
    }
  },
  {
    id: 'pm1_19',
    topic: 'Power & Work',
    q: {
      en: 'A car engine outputs a constant power of 40 kW while driving at a steady speed of 20 m/s on a flat road. The total resistance force is:',
      zh: '汽车发动机以 40 kW 的恒定功率在平直路面上以 20 m/s 匀速行驶，所受总阻力为（ ）。'
    },
    options: {
      en: ['800 N', '2000 N', '4000 N', '200 N'],
      zh: ['800 N', '2000 N', '4000 N', '200 N']
    },
    answer: 1,
    exp: {
      en: 'At steady speed, f = P / v = 40,000 / 20 = 2000 N.',
      zh: '匀速行驶时阻力 f = P / v = 40000 / 20 = 2000 N。'
    }
  },
  {
    id: 'pm1_20',
    topic: 'Momentum & Impulse',
    q: {
      en: 'A 0.5 kg ball moves right at 6 m/s, hits a wall, and rebounds left at 4 m/s in 0.2 s. The magnitude of the average force exerted by the wall is:',
      zh: '质量为 0.5 kg 的球以 6 m/s 向右撞墙，经 0.2 s 后以 4 m/s 向左反弹，墙壁对球的平均作用力大小为（ ）。'
    },
    options: {
      en: ['5 N', '10 N', '25 N', '50 N'],
      zh: ['5 N', '10 N', '25 N', '50 N']
    },
    answer: 2,
    exp: {
      en: 'Δp = m(v₂ - v₁) = 0.5 × (-4 - 6) = -5 kg·m/s. |F| = |Δp| / Δt = 5 / 0.2 = 25 N.',
      zh: 'Δp = 0.5 × (-4 - 6) = -5 kg·m/s，平均力大小 |F| = 5 / 0.2 = 25 N。'
    }
  },
  {
    id: 'pm1_21',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 3 kg cart moving at 4 m/s collides and sticks to a stationary 1 kg cart on a frictionless track. Their common speed afterward is:',
      zh: '光滑轨道上 3 kg 的小车以 4 m/s 撞上静止的 1 kg 小车并粘在一起，碰后共同速度为（ ）。'
    },
    options: {
      en: ['1 m/s', '2 m/s', '3 m/s', '4 m/s'],
      zh: ['1 m/s', '2 m/s', '3 m/s', '4 m/s']
    },
    answer: 2,
    exp: {
      en: 'mv = (m + M)v\' → 3 × 4 = 4v\' → v\' = 3 m/s.',
      zh: '由动量守恒 3 × 4 = (3 + 1)v\'，得 v\' = 3 m/s。'
    }
  },
  {
    id: 'pm1_22',
    topic: 'Simple Harmonic Motion',
    q: {
      en: 'A pendulum completes 20 full oscillations in 40 s. Its period and frequency are, respectively:',
      zh: '一单摆在 40 s 内完成 20 次全振动，其周期和频率分别为（ ）。'
    },
    options: {
      en: ['2 s, 0.5 Hz', '0.5 s, 2 Hz', '4 s, 0.25 Hz', '2 s, 2 Hz'],
      zh: ['2 s, 0.5 Hz', '0.5 s, 2 Hz', '4 s, 0.25 Hz', '2 s, 2 Hz']
    },
    answer: 0,
    exp: {
      en: 'T = 40 / 20 = 2 s. f = 1 / T = 0.5 Hz.',
      zh: 'T = 40 / 20 = 2 s，f = 1 / T = 0.5 Hz。'
    }
  },
  {
    id: 'pm1_23',
    topic: 'Waves',
    q: {
      en: 'A transverse wave has frequency 50 Hz and wavelength 0.6 m. Its propagation speed is:',
      zh: '一列横波的频率为 50 Hz，波长为 0.6 m，其波速为（ ）。'
    },
    options: {
      en: ['83 m/s', '30 m/s', '50.6 m/s', '15 m/s'],
      zh: ['83 m/s', '30 m/s', '50.6 m/s', '15 m/s']
    },
    answer: 1,
    exp: {
      en: 'v = λf = 0.6 × 50 = 30 m/s.',
      zh: 'v = λf = 0.6 × 50 = 30 m/s。'
    }
  },
  {
    id: 'pm1_24',
    topic: 'Projectile Motion',
    q: {
      en: 'A ball is thrown horizontally from a 20 m high tower at 15 m/s. How far horizontally from the base does it land?',
      zh: '从 20 m 高的塔顶以 15 m/s 的速度水平抛出一小球，落地点距塔底的水平距离为（ ）。'
    },
    options: {
      en: ['15 m', '20 m', '30 m', '45 m'],
      zh: ['15 m', '20 m', '30 m', '45 m']
    },
    answer: 2,
    exp: {
      en: 'Fall time t = √(2h/g) = √(40/10) = 2 s. Range x = v₀t = 15 × 2 = 30 m.',
      zh: '下落时间 t = √(2h/g) = 2 s，水平射程 x = 15 × 2 = 30 m。'
    }
  },
  {
    id: 'pm1_25',
    topic: 'Electrostatics',
    q: {
      en: 'Two point charges exert force F on each other at distance r. If both charges are doubled and the distance is halved, the new force is:',
      zh: '两个点电荷相距 r 时库仑力为 F。若两电荷量都加倍，且距离减半，则新库仑力变为（ ）。'
    },
    options: {
      en: ['4F', '8F', '16F', '2F'],
      zh: ['4F', '8F', '16F', '2F']
    },
    answer: 2,
    exp: {
      en: 'F\' = k(2q₁)(2q₂) / (r/2)² = (4 / 0.25)F = 16F.',
      zh: 'F\' = 4 / (1/4) F = 16F。'
    }
  },
  {
    id: 'pm1_26',
    topic: 'Electrostatics',
    q: {
      en: 'Two identical metal spheres carry +10q and -4q. They are touched together and separated. Each sphere now carries:',
      zh: '两个完全相同的金属球分别带电 +10q 和 -4q，接触后分开，每个球带电（ ）。'
    },
    options: {
      en: ['+7q', '+3q', '+6q', '-3q'],
      zh: ['+7q', '+3q', '+6q', '-3q']
    },
    answer: 1,
    exp: {
      en: '(+10q - 4q) / 2 = +3q on each sphere.',
      zh: '总电量平分：(+10q - 4q) / 2 = +3q。'
    }
  },
  {
    id: 'pm1_27',
    topic: 'Electrostatics',
    q: {
      en: 'A charge of 2.0 × 10⁻⁶ C experiences a force of 8.0 × 10⁻³ N at point P. The electric field strength at P is:',
      zh: '2.0 × 10⁻⁶ C 的电荷在 P 点受到 8.0 × 10⁻³ N 的电场力，则 P 点的场强为（ ）。'
    },
    options: {
      en: ['4.0 × 10³ N/C', '1.6 × 10⁻⁸ N/C', '4.0 × 10² N/C', '2.5 × 10⁻⁴ N/C'],
      zh: ['4.0 × 10³ N/C', '1.6 × 10⁻⁸ N/C', '4.0 × 10² N/C', '2.5 × 10⁻⁴ N/C']
    },
    answer: 0,
    exp: {
      en: 'E = F / q = (8.0 × 10⁻³) / (2.0 × 10⁻⁶) = 4.0 × 10³ N/C.',
      zh: 'E = F / q = 4.0 × 10³ N/C。'
    }
  },
  {
    id: 'pm1_28',
    topic: 'Electrostatics',
    q: {
      en: 'Moving a charge of +2 × 10⁻⁵ C from A to B requires the electric field to do 4 × 10⁻³ J of work. The potential difference U_AB is:',
      zh: '将 +2 × 10⁻⁵ C 的电荷从 A 移到 B，电场力做功 4 × 10⁻³ J，则电势差 U_AB 为（ ）。'
    },
    options: {
      en: ['100 V', '200 V', '-200 V', '50 V'],
      zh: ['100 V', '200 V', '-200 V', '50 V']
    },
    answer: 1,
    exp: {
      en: 'U_AB = W_AB / q = (4 × 10⁻³) / (2 × 10⁻⁵) = 200 V.',
      zh: 'U_AB = W_AB / q = 200 V。'
    }
  },
  {
    id: 'pm1_29',
    topic: 'Electrostatics',
    q: {
      en: 'Two parallel plates are separated by 2 cm with a potential difference of 100 V across them. The uniform electric field strength between the plates is:',
      zh: '两平行金属板相距 2 cm，板间电势差为 100 V，则板间匀强电场的场强大小为（ ）。'
    },
    options: {
      en: ['50 V/m', '5000 V/m', '200 V/m', '2000 V/m'],
      zh: ['50 V/m', '5000 V/m', '200 V/m', '2000 V/m']
    },
    answer: 1,
    exp: {
      en: 'Convert d = 0.02 m. E = U / d = 100 / 0.02 = 5000 V/m.',
      zh: 'd = 0.02 m，E = U / d = 100 / 0.02 = 5000 V/m。'
    }
  },
  {
    id: 'pm1_30',
    topic: 'Electric Current',
    q: {
      en: 'A steady current of 2.5 A flows through a wire for 4 s. How much charge passes through its cross-section?',
      zh: '2.5 A 的恒定电流通过导线 4 s，通过其横截面的电荷量为（ ）。'
    },
    options: {
      en: ['0.625 C', '10 C', '6.5 C', '1.6 C'],
      zh: ['0.625 C', '10 C', '6.5 C', '1.6 C']
    },
    answer: 1,
    exp: {
      en: 'q = I·t = 2.5 × 4 = 10 C.',
      zh: 'q = I·t = 2.5 × 4 = 10 C。'
    }
  },
  {
    id: 'pm1_31',
    topic: 'Circuits',
    q: {
      en: 'Two resistors R₁ = 4 Ω and R₂ = 12 Ω are connected in parallel. Their equivalent resistance is:',
      zh: '电阻 R₁ = 4 Ω 和 R₂ = 12 Ω 并联，其等效电阻为（ ）。'
    },
    options: {
      en: ['16 Ω', '8 Ω', '3 Ω', '6 Ω'],
      zh: ['16 Ω', '8 Ω', '3 Ω', '6 Ω']
    },
    answer: 2,
    exp: {
      en: 'R_eq = (4 × 12) / (4 + 12) = 48 / 16 = 3 Ω.',
      zh: 'R_eq = (4 × 12) / (4 + 12) = 3 Ω。'
    }
  },
  {
    id: 'pm1_32',
    topic: 'Circuits',
    q: {
      en: 'An electric heater has a resistance of 10 Ω and draws a current of 4 A. What is its heating power?',
      zh: '一个电阻为 10 Ω 的电热器通过 4 A 的电流，其发热功率为（ ）。'
    },
    options: {
      en: ['40 W', '160 W', '400 W', '16 W'],
      zh: ['40 W', '160 W', '400 W', '16 W']
    },
    answer: 1,
    exp: {
      en: 'P = I²R = 4² × 10 = 160 W.',
      zh: 'P = I²R = 16 × 10 = 160 W。'
    }
  },
  {
    id: 'pm1_33',
    topic: 'Circuits',
    q: {
      en: 'A battery of EMF 6 V and internal resistance 1 Ω is connected to a 5 Ω external resistor. The circuit current is:',
      zh: '电动势为 6 V、内阻为 1 Ω 的电源接在 5 Ω 的外电阻上，电路中的电流为（ ）。'
    },
    options: {
      en: ['1 A', '1.2 A', '6 A', '0.5 A'],
      zh: ['1 A', '1.2 A', '6 A', '0.5 A']
    },
    answer: 0,
    exp: {
      en: 'I = E / (R + r) = 6 / (5 + 1) = 1 A.',
      zh: 'I = E / (R + r) = 6 / (5 + 1) = 1 A。'
    }
  },
  {
    id: 'pm1_34',
    topic: 'Magnetism',
    q: {
      en: 'A straight wire of length 0.4 m carrying 5 A sits perpendicular to a 0.2 T uniform magnetic field. The Ampère force on it is:',
      zh: '长 0.4 m、通有 5 A 电流的直导线垂直置于 0.2 T 的匀强磁场中，受到的安培力为（ ）。'
    },
    options: {
      en: ['0.4 N', '0.8 N', '2 N', '0.1 N'],
      zh: ['0.4 N', '0.8 N', '2 N', '0.1 N']
    },
    answer: 0,
    exp: {
      en: 'F = BIL = 0.2 × 5 × 0.4 = 0.4 N.',
      zh: 'F = BIL = 0.2 × 5 × 0.4 = 0.4 N。'
    }
  },
  {
    id: 'pm1_35',
    topic: 'Magnetism',
    q: {
      en: 'A loop of area 0.2 m² is placed with its plane perpendicular to a uniform 0.5 T magnetic field. The magnetic flux through the loop is:',
      zh: '面积为 0.2 m² 的线圈平面垂直置于 0.5 T 的匀强磁场中，穿过线圈的磁通量为（ ）。'
    },
    options: {
      en: ['0.1 Wb', '1.0 Wb', '2.5 Wb', '0.05 Wb'],
      zh: ['0.1 Wb', '1.0 Wb', '2.5 Wb', '0.05 Wb']
    },
    answer: 0,
    exp: {
      en: 'Φ = B·S = 0.5 × 0.2 = 0.1 Wb.',
      zh: 'Φ = B·S = 0.5 × 0.2 = 0.1 Wb。'
    }
  },
  {
    id: 'pm1_36',
    topic: 'Electromagnetic Induction',
    q: {
      en: 'A 20-turn coil experiences a flux change from 0.1 Wb to 0.5 Wb in 0.2 s. The magnitude of the induced EMF is:',
      zh: '一个 20 匝的线圈在 0.2 s 内磁通量从 0.1 Wb 变为 0.5 Wb，感应电动势大小为（ ）。'
    },
    options: {
      en: ['4 V', '40 V', '8 V', '20 V'],
      zh: ['4 V', '40 V', '8 V', '20 V']
    },
    answer: 1,
    exp: {
      en: 'ε = N |ΔΦ / Δt| = 20 × (0.4 / 0.2) = 40 V.',
      zh: 'ε = N |ΔΦ / Δt| = 20 × 2 = 40 V。'
    }
  },
  {
    id: 'pm1_37',
    topic: 'Thermodynamics',
    q: {
      en: 'A fixed amount of ideal gas is compressed isothermally (constant temperature) to half its volume. Its pressure:',
      zh: '一定质量的理想气体在等温条件下被压缩到原来体积的一半，其压强（ ）。'
    },
    options: {
      en: ['halves', 'doubles', 'stays the same', 'quadruples'],
      zh: ['减半', '加倍', '不变', '变为四倍']
    },
    answer: 1,
    exp: {
      en: 'By Boyle\'s Law (PV = constant at constant T), halving V doubles P.',
      zh: '由玻意耳定律，等温下体积减半则压强加倍。'
    }
  },
  {
    id: 'pm1_38',
    topic: 'Thermodynamics',
    q: {
      en: 'A rigid tank holds an ideal gas at 300 K and 100 kPa. When heated to 450 K, the pressure becomes:',
      zh: '刚性容器内的理想气体在 300 K 时压强为 100 kPa，加热到 450 K 时压强变为（ ）。'
    },
    options: {
      en: ['150 kPa', '200 kPa', '67 kPa', '125 kPa'],
      zh: ['150 kPa', '200 kPa', '67 kPa', '125 kPa']
    },
    answer: 0,
    exp: {
      en: 'At constant volume, P₂ = P₁ × (T₂ / T₁) = 100 × (450 / 300) = 150 kPa.',
      zh: '等容变化下 P₂ = 100 × (450 / 300) = 150 kPa。'
    }
  },
  {
    id: 'pm1_39',
    topic: 'Optics',
    q: {
      en: 'A ray passes from air into water with angle of incidence 45° and angle of refraction 30°. The refractive index of water is:',
      zh: '一束光从空气射入水中，入射角为 45°，折射角为 30°，则水的折射率为（ ）。'
    },
    options: {
      en: ['√2', '√3', '1/√2', '1.5'],
      zh: ['√2', '√3', '1/√2', '1.5']
    },
    answer: 0,
    exp: {
      en: 'n = sin(45°) / sin(30°) = (√2/2) / (1/2) = √2.',
      zh: 'n = sin(45°) / sin(30°) = √2。'
    }
  },
  {
    id: 'pm1_40',
    topic: 'Optics',
    q: {
      en: 'A ray hits a plane mirror such that the angle between the ray and the mirror surface is 25°. The angle between the incident and reflected rays is:',
      zh: '一束光射向平面镜，光线与镜面夹角为 25°，则入射光线与反射光线的夹角为（ ）。'
    },
    options: {
      en: ['50°', '65°', '130°', '90°'],
      zh: ['50°', '65°', '130°', '90°']
    },
    answer: 2,
    exp: {
      en: 'Angle of incidence i = 90° - 25° = 65°. Angle between incident and reflected rays = 2i = 130°.',
      zh: '入射角 i = 90° - 25° = 65°，入射与反射光线夹角为 2i = 130°。'
    }
  },
  {
    id: 'pm1_41',
    topic: 'Friction',
    q: {
      en: 'A horizontal force of 300 N presses a 3 kg block against a rough vertical wall (μ = 0.2). The block stays at rest. The friction force on it is:',
      zh: '用 300 N 的水平力将 3 kg 的木块压在粗糙竖直墙上（μ = 0.2），木块保持静止，其受到的摩擦力为（ ）。'
    },
    options: {
      en: ['60 N', '30 N', '300 N', '0 N'],
      zh: ['60 N', '30 N', '300 N', '0 N']
    },
    answer: 1,
    exp: {
      en: 'Static friction balances the weight: f = mg = 3 × 10 = 30 N (since max friction μF = 60 N > 30 N).',
      zh: '静摩擦力与重力平衡：f = mg = 30 N。'
    }
  },
  {
    id: 'pm1_42',
    topic: 'Work & Energy',
    q: {
      en: 'A bullet enters a wooden block at 500 m/s and exits at 300 m/s. How fast is it after passing through a second identical block?',
      zh: '子弹以 500 m/s 射入一块木板，穿出时为 300 m/s。若再穿过第二块相同木板，其末速度为（ ）。'
    },
    options: {
      en: ['100 m/s', '0 m/s', '150 m/s', '200 m/s'],
      zh: ['100 m/s', '0 m/s', '150 m/s', '200 m/s']
    },
    answer: 1,
    exp: {
      en: 'First block reduces v² by 500² - 300² = 160,000. Since 300² = 90,000 < 160,000, the bullet stops inside the second block (v = 0).',
      zh: '第一块损失 v² 达 160000，而 300² = 90000 < 160000，故停在第二块内，速度为 0。'
    }
  },
  {
    id: 'pm1_43',
    topic: 'Conservation of Momentum',
    q: {
      en: 'A 1 kg ball moving at 6 m/s hits an identical stationary ball and they stick together. The kinetic energy lost is:',
      zh: '1 kg 的球以 6 m/s 撞上另一完全相同的静止球并粘在一起，损失的动能为（ ）。'
    },
    options: {
      en: ['18 J', '9 J', '6 J', '12 J'],
      zh: ['18 J', '9 J', '6 J', '12 J']
    },
    answer: 1,
    exp: {
      en: 'Common speed v\' = 3 m/s. KE_initial = ½(1)(36) = 18 J. KE_final = ½(2)(9) = 9 J. Loss = 9 J.',
      zh: '共同速度 v\' = 3 m/s，初动能 18 J，末动能 9 J，损失动能 9 J。'
    }
  },
  {
    id: 'pm1_44',
    topic: 'Electrostatics',
    q: {
      en: 'Two identical metal spheres carry +6q and -2q at distance r. After touching and placing them r/2 apart, the new Coulomb force is how many times the original?',
      zh: '两个相同的金属球分别带 +6q 和 -2q，相距 r。接触后放在 r/2 处，新的库仑力是原来的多少倍？（ ）'
    },
    options: {
      en: ['4/3', '3/4', '2/3', '1/3'],
      zh: ['4/3', '3/4', '2/3', '1/3']
    },
    answer: 0,
    exp: {
      en: 'Original F₁ ∝ |6 × -2| / r² = 12 / r². After touching, each has +2q. At r/2: F₂ ∝ (2 × 2) / (1/4)r² = 16 / r². Ratio = 16/12 = 4/3.',
      zh: '原来 F₁ ∝ 12/r²；接触后各带 +2q，相距 r/2 时 F₂ ∝ 16/r²，比值 = 4/3。'
    }
  },
  {
    id: 'pm1_45',
    topic: 'Power & Work',
    q: {
      en: 'A 2 kg object falls freely from rest. At t = 3 s, the instantaneous power of gravity is:',
      zh: '2 kg 的物体由静止自由下落，在 t = 3 s 时刻重力的瞬时功率为（ ）。'
    },
    options: {
      en: ['60 W', '300 W', '600 W', '900 W'],
      zh: ['60 W', '300 W', '600 W', '900 W']
    },
    answer: 2,
    exp: {
      en: 'v = gt = 30 m/s. P = mgv = 2 × 10 × 30 = 600 W.',
      zh: 'v = gt = 30 m/s，瞬时功率 P = mgv = 600 W。'
    }
  },
  {
    id: 'pm1_46',
    topic: 'Equilibrium',
    q: {
      en: 'A 4 kg ball hangs on a string. A horizontal force F holds the string at 45° to the vertical in equilibrium. The tension in the string is:',
      zh: '质量为 4 kg 的球用细线悬挂，受水平力 F 作用平衡时细线与竖直方向成 45° 角，细线的拉力为（ ）。'
    },
    options: {
      en: ['40 N', '40√2 N', '20√2 N', '80 N'],
      zh: ['40 N', '40√2 N', '20√2 N', '80 N']
    },
    answer: 1,
    exp: {
      en: 'T cos45° = mg = 40 N → T = 40 / (√2/2) = 40√2 N.',
      zh: 'T cos45° = mg = 40 N，解得 T = 40√2 N。'
    }
  },
  {
    id: 'pm1_47',
    topic: 'Work & Energy',
    q: {
      en: 'A ball is thrown straight up with speed v₀ under constant air resistance f. Its speed upon returning to the launch point is:',
      zh: '小球以速度 v₀ 竖直上抛，受到恒定空气阻力 f，返回抛出点时的速度大小为（ ）。'
    },
    options: {
      en: ['v₀', 'v₀ √((mg - f) / (mg + f))', 'v₀ √((mg + f) / (mg - f))', 'v₀ (mg - f) / (mg + f)'],
      zh: ['v₀', 'v₀ √((mg - f) / (mg + f))', 'v₀ √((mg + f) / (mg - f))', 'v₀ (mg - f) / (mg + f)']
    },
    answer: 1,
    exp: {
      en: 'Going up: ½mv₀² = (mg + f)h. Coming down: ½mv² = (mg - f)h. Dividing gives v = v₀ √((mg - f) / (mg + f)).',
      zh: '上升与下降两式相除得 v = v₀ √((mg - f) / (mg + f))。'
    }
  },
  {
    id: 'pm1_48',
    topic: 'Kinematics',
    q: {
      en: 'A car travels at 20 m/s with a driver reaction time of 0.8 s and max braking deceleration of 5 m/s². The minimum stopping distance is:',
      zh: '汽车以 20 m/s 行驶，驾驶员反应时间为 0.8 s，最大刹车减速度为 5 m/s²，最小停车距离为（ ）。'
    },
    options: {
      en: ['40 m', '56 m', '16 m', '80 m'],
      zh: ['40 m', '56 m', '16 m', '80 m']
    },
    answer: 1,
    exp: {
      en: 'Reaction distance d₁ = 20 × 0.8 = 16 m. Braking distance d₂ = v² / (2a) = 400 / 10 = 40 m. Total = 16 + 40 = 56 m.',
      zh: '反应距离 16 m + 刹车距离 40 m = 56 m。'
    }
  }
];