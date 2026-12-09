/* 页面全部文字内容（中 / 英）。数值均取自宇树官方页面，见 SOURCES。 */
window.SOURCES = {
  site_a2w:  { zh: 'https://www.unitree.com/cn/A2-W/', en: 'https://www.unitree.com/A2-W/', label: { zh: '官网 A2-W', en: 'A2-W product page' } },
  doc_about: { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/about_a2w', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/about_a2w', label: { zh: '关于 A2W', en: 'About A2W' } },
  doc_periph:{ zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/custom_peripherals', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/custom_peripherals', label: { zh: '上装说明', en: 'Custom payloads' } },
  doc_dev:   { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/develop_module', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/develop_module', label: { zh: '用户开发单元', en: 'User development unit' } },
  doc_sport: { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/wheeled_sport_client_interface', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/wheeled_sport_client_interface', label: { zh: '轮足运动接口', en: 'Wheeled sport API' } },
  doc_odom:  { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/state_estimator', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/state_estimator', label: { zh: '里程计接口', en: 'Odometry API' } },
  doc_lidar: { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/lidar_service_interface', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/lidar_service_interface', label: { zh: '雷达接口', en: 'LiDAR API' } },
  site_pad:  { zh: 'https://www.unitree.com/cn/A2/ChargingDock', en: 'https://www.unitree.com/A2/ChargingDock', label: { zh: '官网 充电桩', en: 'Charging dock page' } },
  doc_dev2:  { zh: 'https://support.unitree.com/home/zh/A2_SDK_Development_Guide/get_sdk', en: 'https://support.unitree.com/home/en/A2_SDK_Development_Guide/get_sdk', label: { zh: 'SDK 与模型下载', en: 'SDK & model downloads' } },
  gh_sdk2:   { zh: 'https://github.com/unitreerobotics/unitree_sdk2', en: 'https://github.com/unitreerobotics/unitree_sdk2', label: { zh: 'GitHub SDK2', en: 'GitHub SDK2' } },
  fcc_eas:   { zh: 'https://apps.fcc.gov/oetcf/eas/reports/GenericSearch.cfm', en: 'https://apps.fcc.gov/oetcf/eas/reports/GenericSearch.cfm', label: { zh: 'FCC 授权查询', en: 'FCC authorization search' } }
};

window.UI = {
  zh: {
    docTitle: '宇树 A2-W · 大学城外卖配送试点方案',
    brand: 'A2-W 校园配送试点方案',
    nav: ['方案总览', '能力对需求', '送餐全过程', '全天运营', '交付与保障'],
    roles: { dog: 'A2-W', cust: '贵方系统', people: '现场人员' },
    heroEyebrow: '为贵方准备的试点方案 · 2026 年 12 月',
    heroTitle: 'Unitree A2-W',
    heroSub: '大学城外卖配送试点方案',
    heroRecoT: '推荐配置',
    heroReco: '<b>A2-W 标准版</b> · 双电池热插拔 + 充电板自助充电 · 贵方导航、RTK 和 4G 运行在自有计算板上',
    heroSpecs: [['25 kg', '持续行走负载'], ['15 km', '25 kg 负载续航'], ['30 cm', '最大台阶'], ['−20～55 ℃', '工作温度'], ['IP56', '防尘防水'], ['2 × 453.6 Wh', '双电池热插拔']],
    heroCta: '查看方案',
    s2k: '02', s2t: '您的需求，A2-W 的能力', s2s: '贵方的每条需求，对应 A2-W 的官方参数和我们的方案。',
    planT: '方案',
    viewerT: '看整机', viewerS: '拖动旋转，滚轮或双指缩放。点击编号查看对应需求。',
    viewerCap: '宇树官方 3D 模型',
    viewerLoading: '正在加载 3D 模型…', viewerFail: '当前浏览器不支持 3D 显示',
    hs: [
      { t: '前部感知', d: '激光雷达 + 高清相机', card: 'nav' },
      { t: '背部安装', d: '安装孔位 · 12V / 24V 供电 · 千兆网口', card: 'power' },
      { t: '腹部充电触点', d: '充电板自助充电', card: 'run' },
      { t: '轮足', d: '190 mm 轮胎 · 30 cm 台阶', card: 'road' }
    ],
    s3k: '03', s3t: '一单外卖的全过程', s3s: '从派单到送达，再到回去补能。',
    simTag: '仿真演示 · Isaac Sim', simT: '在仿真校园里跑一遍', simS: '在 NVIDIA Isaac Sim 里搭建的校园场景：机器狗背着餐箱沿规划路线走过人行道、斑马线和台阶，经过行人区域，最后停在指定位置。仅为仿真示意，不是实机拍摄。',
    play: '播放', pause: '暂停', prev: '上一步', next: '下一步',
    who: '谁来做', how: '关键能力',
    mapLabels: { charge: '充电间', canteen: '食堂取餐点', sidewalk: '人行道', curb: '路沿', steps: '台阶', grass: '草地', rain: '雨天 · IP56', dorm: '宿舍楼', cloud: '贵方调度中心' },
    mapNote: '示意路线',
    s4k: '04', s4t: '8 小时全天运营', s4s: '一次充满约跑 5–7 单，换电或充电板补能，两种方式可组合。',
    s4stats: [
      { v: '15', u: 'km', t: '25 kg 负载续航' },
      { v: '5–7', u: '单', t: '一次充满约可配送' },
      { v: '2 × 453.6', u: 'Wh', t: '双电池热插拔' },
      { v: '2', u: '种', t: '补能方式，可组合使用' }
    ],
    laneA: '方式 A · 热插拔换电', laneAn: '换电不停机',
    laneB: '方式 B · 充电板自助充电', laneBn: '回到充电板自动充电',
    walk: '配送', swap: '换电', charging: '充电',
    tlNote: '示意图',
    videoCap: '双电池热插拔',
    padT: '充电板', padS: '机器狗走上充电板，通过腹部触点自助充电。',
    s5k: '05', s5t: '交付与保障', s5s: '从方案确认到分批交付，交付后有保修、升级和开发支持。',
    tlT: '交付计划',
    phases: [
      { t: '方案确认', d: '会议确认需求和路线' },
      { t: '出口手续', d: '由宇树办理出口合规手续' },
      { t: '样机验证', d: '2–3 台样机上路验证' },
      { t: '分批交付', d: '验证后交付其余台数' }
    ],
    certT: '交付后的保障',
    certs: [
      { v: '1 年', t: '整机保修', d: '保修期 12 个月' },
      { v: 'OTA', t: '持续升级', d: '软件通过 OTA 在线升级' },
      { v: 'SDK', t: '开放二次开发', d: 'SDK 在 GitHub 开源，配套开发文档', src: ['gh_sdk2', 'doc_dev2'] },
      { v: 'FCC', t: '美国认证', d: 'FCC ID <span class="nw">2A5PE-YUSHU011</span>', src: ['fcc_eas'] }
    ],
    contactT: '联系我们', contactS: '关于本方案的任何问题，欢迎直接联系。', contactL: ['联系人', '邮箱', '电话'], contact: { name: '苏梓铙', email: 'suzinao.apply@gmail.com', phone: '+86 189 4866 6031' },
    appendixT: 'A2-W 详细参数', appendixSrc: '数据来源：宇树官网 A2-W 产品页', appendixNote: '性能数据基于实验室环境测得，实际表现因使用环境与工况而异。',
    foot: '© 2026 宇树科技股份有限公司',
    langBtn: 'EN'
  },
  en: {
    docTitle: 'Unitree A2-W · Campus Food Delivery Pilot Proposal',
    brand: 'A2-W Campus Delivery Pilot',
    nav: ['Overview', 'Needs & capabilities', 'Delivery walkthrough', 'Full-day operation', 'Delivery & support'],
    roles: { dog: 'A2-W', cust: 'Your system', people: 'On-site staff' },
    heroEyebrow: 'Pilot proposal prepared for you · December 2026',
    heroTitle: 'Unitree A2-W',
    heroSub: 'Campus Food Delivery Pilot',
    heroRecoT: 'Recommended setup',
    heroReco: '<b>A2-W standard version</b> · hot-swappable dual batteries + charging-pad self-charging · your navigation, RTK and 4G on your own compute board',
    heroSpecs: [['25 kg', 'continuous walking load'], ['15 km', 'range at 25 kg'], ['30 cm', 'max step height'], ['−20 to 55 °C', 'operating temperature'], ['IP56', 'dust & water protection'], ['2 × 453.6 Wh', 'hot-swappable batteries']],
    heroCta: 'See the proposal',
    s2k: '02', s2t: 'Your needs, A2-W capabilities', s2s: 'Each of your requirements, matched to A2-W specifications and our plan.',
    planT: 'Plan',
    viewerT: 'Explore the robot', viewerS: 'Drag to rotate, scroll or pinch to zoom. Click a number to see the matching requirement.',
    viewerCap: 'Official Unitree 3D model',
    viewerLoading: 'Loading 3D model…', viewerFail: '3D is not available in this browser',
    hs: [
      { t: 'Front sensing', d: 'LiDAR + HD camera', card: 'nav' },
      { t: 'Back mounting', d: 'Mounting holes · 12 V / 24 V power · Gigabit Ethernet', card: 'power' },
      { t: 'Belly charging contacts', d: 'Self-charging on a charging pad', card: 'run' },
      { t: 'Wheel-legs', d: '190 mm wheels · 30 cm steps', card: 'road' }
    ],
    s3k: '03', s3t: 'One order, start to finish', s3s: 'From dispatch to hand-over, and back to recharge.',
    simTag: 'Simulation · Isaac Sim', simT: 'A run through a simulated campus', simS: 'A campus scene built in NVIDIA Isaac Sim: the robot carries a food box along a planned route across sidewalks, a crosswalk and steps, past pedestrians, and stops at its designated spot. Simulation only, not real-robot footage.',
    play: 'Play', pause: 'Pause', prev: 'Back', next: 'Next',
    who: 'Who', how: 'Key capability',
    mapLabels: { charge: 'Charging room', canteen: 'Canteen pick-up', sidewalk: 'Sidewalk', curb: 'Kerb', steps: 'Steps', grass: 'Lawn', rain: 'Rain · IP56', dorm: 'Dormitory', cloud: 'Your dispatch centre' },
    mapNote: 'Illustrative route',
    s4k: '04', s4t: 'Full 8-hour operation', s4s: 'About 5–7 orders per full charge, with battery swaps, pad charging, or both.',
    s4stats: [
      { v: '15', u: 'km', t: 'range at 25 kg' },
      { v: '5–7', u: 'orders', t: 'per full charge (approx.)' },
      { v: '2 × 453.6', u: 'Wh', t: 'hot-swappable batteries' },
      { v: '2', u: 'options', t: 'for recharging, can be combined' }
    ],
    laneA: 'Option A · Hot-swap', laneAn: 'Swap without stopping',
    laneB: 'Option B · Charging pad', laneBn: 'Returns to the pad to charge',
    walk: 'Delivering', swap: 'Swap', charging: 'Charging',
    tlNote: 'Illustrative',
    videoCap: 'Hot-swappable dual batteries',
    padT: 'Charging pad', padS: 'The robot drives onto the pad and charges through its belly contacts.',
    s5k: '05', s5t: 'Delivery & support', s5s: 'From confirming the plan to phased delivery, with warranty, upgrades and development support after hand-over.',
    tlT: 'Delivery plan',
    phases: [
      { t: 'Confirm the plan', d: 'Meeting on requirements and route' },
      { t: 'Export procedures', d: 'Handled by Unitree' },
      { t: 'Pilot validation', d: '2–3 pilot units on the route' },
      { t: 'Phased delivery', d: 'Remaining units after validation' }
    ],
    certT: 'After hand-over',
    certs: [
      { v: '1 yr', t: 'Warranty', d: '12-month warranty on the robot' },
      { v: 'OTA', t: 'Continuous upgrades', d: 'Software upgraded over the air' },
      { v: 'SDK', t: 'Open development', d: 'Open-source SDK on GitHub, with developer docs', src: ['gh_sdk2', 'doc_dev2'] },
      { v: 'FCC', t: 'US certification', d: 'FCC ID <span class="nw">2A5PE-YUSHU011</span>', src: ['fcc_eas'] }
    ],
    contactT: 'Contact us', contactS: 'Questions about this proposal? Reach us directly.', contactL: ['Contact', 'Email', 'Phone'], contact: { name: 'Suson', email: 'suzinao.apply@gmail.com', phone: '+86 189 4866 6031' },
    appendixT: 'A2-W full specifications', appendixSrc: 'Source: Unitree A2-W product page', appendixNote: 'Performance data measured under laboratory conditions; actual results vary with environment and use.',
    foot: '© 2026 Unitree Robotics',
    langBtn: '中文'
  }
};

/* 6 条需求卡片 */
window.NEEDS = [
  {
    id: 'load', no: '1',
    title: { zh: '负载', en: 'Payload' },
    need: { zh: '保温餐箱加食物约 20 kg', en: 'Insulated box with food, about 20 kg' },
    big: { v: '25 kg', l: { zh: '持续行走负载', en: 'continuous walking load' } },
    specs: [
      { zh: '背部标准安装孔位', en: 'Standard back mounting holes' },
      { zh: '极限站立负载约 100 kg', en: 'Max standing load about 100 kg' }
    ],
    plan: { zh: '餐箱居中、低位安装，余下约 5 kg 给摄像头和计算板。', en: 'Box mounted low and centred, leaving about 5 kg for cameras and compute board.' },
    src: ['site_a2w', 'doc_periph']
  },
  {
    id: 'run', no: '2',
    title: { zh: '续航', en: 'Range' },
    need: { zh: '单次往返 2–3 km，每天 8 小时', en: '2–3 km round trips, 8 hours a day' },
    big: { v: '15 km', l: { zh: '25 kg 负载，1.5 小时以上', en: 'at 25 kg, over 1.5 hours' } },
    specs: [
      { zh: '空载约 35 km，3.5 小时以上', en: 'About 35 km unloaded, over 3.5 hours' },
      { zh: '双电池热插拔，单块 453.6 Wh', en: 'Dual hot-swappable batteries, 453.6 Wh each' },
      { zh: '腹部触点，充电板自助充电', en: 'Belly contacts for charging-pad self-charging' }
    ],
    plan: { zh: '一次充满约跑 5–7 单；换电或充电板补能，跑满 8 小时。', en: 'About 5–7 orders per charge; swaps or pad charging cover the 8-hour day.' },
    src: ['site_a2w', 'site_pad']
  },
  {
    id: 'road', no: '3', img: ['road', 'grass'],
    title: { zh: '路况', en: 'Terrain' },
    need: { zh: '人行道、路沿、台阶、草地，雨天照常', en: 'Sidewalks, kerbs, steps and lawns, rain or shine' },
    big: { v: '30 cm', l: { zh: '最大台阶高度', en: 'max step height' } },
    specs: [
      { zh: '轮足全地形：轮式行驶，遇台阶抬腿跨越', en: 'All-terrain wheel-legs: drives on wheels, steps over obstacles' },
      { zh: '斜坡约 45°', en: 'Slopes about 45°' },
      { zh: 'IP56 防尘防水，雨天照常运行', en: 'IP56 dust and water protection for rainy days' }
    ],
    plan: { zh: '人行道轮式通行，路沿和台阶直接跨越，草地可抄近路。', en: 'Wheels on sidewalks; kerbs and steps crossed directly; lawns as shortcuts.' },
    src: ['site_a2w']
  },
  {
    id: 'temp', no: '4',
    title: { zh: '工作温度', en: 'Temperature' },
    need: { zh: '当地 −5～40 ℃', en: 'Local range −5 to 40 °C' },
    big: { v: '−20～55 ℃', l: { zh: '整机工作温度', en: 'operating temperature' } },
    specs: [
      { zh: '覆盖当地全年气温', en: 'Covers your local climate year-round' }
    ],
    plan: { zh: '全年户外运行，充电在室内充电间进行。', en: 'Outdoor operation year-round; charging in an indoor charging room.' },
    src: ['site_a2w']
  },
  {
    id: 'nav', no: '5',
    title: { zh: '自研导航与调度', en: 'Your navigation and dispatch' },
    need: { zh: '运行自研算法，4G 远程监控', en: 'Run your own algorithms, 4G remote monitoring' },
    big: { v: 'SDK2', l: { zh: 'C++ / Python 开放接口', en: 'open C++ / Python APIs' } },
    specs: [
      { zh: '运动控制、激光雷达、里程计、状态接口', en: 'Motion control, LiDAR, odometry and status APIs' },
      { zh: 'Intel Core i7 用户开发单元', en: 'Intel Core i7 user development unit' },
      { zh: '官方 URDF 与 3D 模型', en: 'Official URDF and 3D models' }
    ],
    plan: { zh: '贵方导航、RTK、4G 运行在自有计算板上，通过千兆网口接入机器狗。', en: 'Your navigation, RTK and 4G run on your compute board, connected over Gigabit Ethernet.' },
    src: ['doc_sport', 'doc_lidar', 'doc_odom', 'doc_dev', 'doc_dev2']
  },
  {
    id: 'power', no: '6',
    title: { zh: '供电与接口', en: 'Power and interfaces' },
    need: { zh: '2 个摄像头和计算板由机器狗供电', en: 'Two cameras and a compute board powered by the robot' },
    big: { v: '12V / 24V / BAT', l: { zh: '背部供电输出', en: 'back power outputs' } },
    specs: [
      { zh: '千兆以太网 ×2', en: 'Gigabit Ethernet ×2' },
      { zh: 'USB Type-C、CAN ×2、RS485 ×2', en: 'USB Type-C, CAN ×2, RS485 ×2' }
    ],
    plan: { zh: '摄像头和计算板从背部直接取电、接网。', en: 'Cameras and compute board take power and network from the back ports.' },
    src: ['site_a2w', 'doc_about']
  }
];

/* 送餐全过程：8 步。target 是示意路线上的点位序号 */
window.STEPS = [
  { target: 0, roles: ['cust'], wave: true,
    t: { zh: '派单', en: 'Dispatch' },
    d: { zh: '贵方调度系统通过 4G 把订单发给机器狗。', en: 'Your dispatch system sends the order to the robot over 4G.' },
    how: { zh: '千兆网口接入 4G', en: '4G via Gigabit Ethernet' } },
  { target: 2, roles: ['cust', 'dog'],
    t: { zh: '前往取餐点', en: 'Head to pick-up' },
    d: { zh: '贵方导航下发速度指令，A2-W 自主行走、保持平衡。', en: 'Your navigation sends velocity commands; A2-W walks and balances on its own.' },
    how: { zh: '运动控制 · 激光雷达 · 里程计 50 Hz', en: 'Motion control · LiDAR · 50 Hz odometry' } },
  { target: 2, roles: ['people'],
    t: { zh: '装餐', en: 'Load the order' },
    d: { zh: '商家把餐放进机器狗背上的保温箱。', en: 'Restaurant staff place the food in the box on the robot\'s back.' },
    how: { zh: '持续行走负载 25 kg', en: '25 kg continuous walking load' } },
  { target: 6, roles: ['dog'],
    t: { zh: '穿过校园', en: 'Cross the campus' },
    d: { zh: '人行道上轮式行驶，路沿和台阶抬腿跨越。', en: 'Drives along sidewalks on wheels and steps over kerbs and stairs.' },
    how: { zh: '台阶 30 cm · 斜坡 45°', en: '30 cm steps · 45° slopes' } },
  { target: 8, roles: ['dog'], rain: true,
    t: { zh: '草地抄近路，雨天照常', en: 'Across the lawn, rain or shine' },
    d: { zh: '轮足全地形，直接穿过草地；下雨也照常送餐。', en: 'All-terrain wheel-legs take the lawn shortcut, and deliveries carry on in the rain.' },
    how: { zh: '全地形轮足 · IP56 防尘防水', en: 'All-terrain wheel-legs · IP56 dust and water protection' } },
  { target: 8, roles: ['cust'], wave: true,
    t: { zh: '远程监控', en: 'Remote monitoring' },
    d: { zh: '4G 实时回传位置、视频和电量。', en: 'Position, video and battery level stream back over 4G.' },
    how: { zh: '状态接口 · 720P 视频流', en: 'Status API · 720p video stream' } },
  { target: 9, roles: ['people'],
    t: { zh: '送达', en: 'Hand-over' },
    d: { zh: '到达宿舍楼下，学生凭取餐码取餐。', en: 'At the dormitory, the student collects the order with a pick-up code.' },
    how: { zh: '贵方 App', en: 'Your app' } },
  { target: 13, roles: ['dog'],
    t: { zh: '补能，接下一单', en: 'Recharge, next order' },
    d: { zh: '回到充电板自助充电，或热插拔换电。', en: 'Returns to the charging pad, or swaps a battery on the spot.' },
    how: { zh: '充电板 · 双电池热插拔', en: 'Charging pad · hot-swap batteries' } }
];

/* 页脚：主要参数 */
window.APPENDIX = [
  { g: { zh: '机械参数', en: 'Mechanical' }, rows: [
    [{ zh: '站立尺寸', en: 'Size (standing)' }, { zh: '900 × 440 × 625 mm', en: '900 × 440 × 625 mm' }],
    [{ zh: '折叠尺寸', en: 'Size (lying prone)' }, { zh: '930 × 685 × 210 mm', en: '930 × 685 × 210 mm' }],
    [{ zh: '轮胎尺寸', en: 'Tyre size' }, { zh: '直径 190 mm，宽 51 mm', en: 'Diameter 190 mm, width 51 mm' }],
    [{ zh: '材质', en: 'Material' }, { zh: '铝合金 + 高强度工程塑料', en: 'Aluminium alloy + high-strength engineering plastic' }],
    [{ zh: '重量（不含电池）', en: 'Weight (without battery)' }, { zh: '约 45 kg', en: 'About 45 kg' }],
    [{ zh: '重量（含电池）', en: 'Weight (with battery)' }, { zh: '约 52 kg', en: 'About 52 kg' }],
    [{ zh: '总自由度（关节电机）', en: 'Degrees of freedom (joint motors)' }, { zh: '16 个', en: '16' }],
    [{ zh: '关节输出轴承', en: 'Joint bearings' }, { zh: '工业级交叉滚子轴承（高精度，高承载力）', en: 'Industrial-grade crossed roller bearings (high precision, high load capacity)' }],
    [{ zh: '关节电机', en: 'Joint motors' }, { zh: '低惯量高速内转子永磁同步电机（更好的响应速度和散热）', en: 'Low-inertia, high-speed inner-rotor PMSM (better response and heat dissipation)' }],
    [{ zh: '关节最大扭矩', en: 'Max joint torque' }, { zh: '约 180 N·m', en: 'About 180 N·m' }],
    [{ zh: '关节运动空间', en: 'Range of motion' }, { zh: '机身 −58～58°；大腿 −134～180° / −89～225°；小腿 −158～−30°', en: 'Body −58 to 58°; thigh −134 to 180° / −89 to 225°; shank −158 to −30°' }]
  ] },
  { g: { zh: '电气特性', en: 'Electrical' }, rows: [
    [{ zh: '供电电压', en: 'Supply voltage' }, { zh: '50.4 V', en: '50.4 V' }],
    [{ zh: '关节编码器', en: 'Joint encoders' }, { zh: '双编码器', en: 'Dual encoders' }],
    [{ zh: '散热系统', en: 'Cooling' }, { zh: '局部风冷散热', en: 'Local air cooling' }],
    [{ zh: '供电方式', en: 'Power supply' }, { zh: '双仓位，双电池', en: 'Dual slots, dual batteries' }],
    [{ zh: '电池容量', en: 'Battery capacity' }, { zh: '单节 9000 mAh（453.6 Wh）；双节 18000 mAh（907.2 Wh）', en: 'Single 9000 mAh (453.6 Wh); dual 18000 mAh (907.2 Wh)' }],
    [{ zh: 'Wi-Fi 6、蓝牙 5.2', en: 'Wi-Fi 6, Bluetooth 5.2' }, { zh: '有', en: 'Yes' }],
    [{ zh: '扬声器', en: 'Speaker' }, { zh: '有', en: 'Yes' }],
    [{ zh: '麦克风', en: 'Microphone' }, { zh: '阵列麦克风', en: 'Microphone array' }],
    [{ zh: '照明灯', en: 'Front light' }, { zh: '有', en: 'Yes' }],
    [{ zh: '无线矢量定位伴随模组、GPS、4G', en: 'Wireless vector follow module, GPS, 4G' }, { zh: '可选购', en: 'Optional' }],
    [{ zh: '感知传感器', en: 'Sensors' }, { zh: '激光雷达 × 1 + 高清相机 × 1', en: 'LiDAR × 1 + HD camera × 1' }],
    [{ zh: '控制和算力', en: 'Control & compute' }, { zh: '8 核高性能 CPU（平台功能）+ Intel Core i7（用户开发）', en: '8-core high-performance CPU (platform) + Intel Core i7 (user development)' }],
    [{ zh: '外置接口', en: 'External interfaces' }, { zh: 'RS485 × 2、CAN × 2、千兆以太网 × 2、USB 3.0 Type-C（8 核 CPU）× 2、USB 3.0 Type-C（Intel Core i7）× 2', en: 'RS485 × 2, CAN × 2, Gigabit Ethernet × 2, USB 3.0 Type-C (8-core CPU) × 2, USB 3.0 Type-C (Intel Core i7) × 2' }],
    [{ zh: '电源输出', en: 'Power output' }, { zh: '12V / 24V / BAT', en: '12V / 24V / BAT' }]
  ] },
  { g: { zh: '性能参数', en: 'Performance' }, rows: [
    [{ zh: '工作温度', en: 'Operating temperature' }, { zh: '−20～55 ℃', en: '−20 to 55 °C' }],
    [{ zh: '续航（空载）', en: 'Battery life (no load)' }, { zh: '持续行走 3.5 小时以上，约 35 km', en: 'Over 3.5 h continuous walking, about 35 km' }],
    [{ zh: '续航（负载 25 kg）', en: 'Battery life (25 kg load)' }, { zh: '持续行走 1.5 小时以上，约 15 km', en: 'Over 1.5 h continuous walking, about 15 km' }],
    [{ zh: '极限站立负载', en: 'Max standing load' }, { zh: '约 100 kg', en: 'About 100 kg' }],
    [{ zh: '持续行走负载', en: 'Continuous walking load' }, { zh: '约 25 kg（理想情况下可达约 35 kg）', en: 'About 25 kg (ideally up to about 35 kg)' }],
    [{ zh: '斜坡行走能力', en: 'Slope' }, { zh: '约 45°', en: 'About 45°' }],
    [{ zh: '楼梯行走能力', en: 'Stairs' }, { zh: '最大台阶高度 30 cm', en: 'Max step height 30 cm' }],
    [{ zh: '最大攀爬高度', en: 'Max climb height' }, { zh: '约 0.5～1 m', en: 'About 0.5–1 m' }],
    [{ zh: '运动速度', en: 'Speed' }, { zh: '0～3 m/s（极限约 6 m/s）', en: '0–3 m/s (up to about 6 m/s)' }],
    [{ zh: '防护等级', en: 'Ingress protection' }, { zh: 'IP56', en: 'IP56' }]
  ] },
  { g: { zh: '其他', en: 'Other' }, rows: [
    [{ zh: '智能 OTA 升级', en: 'Smart OTA upgrades' }, { zh: '持续升级', en: 'Continuous upgrades' }],
    [{ zh: '二次开发', en: 'Secondary development' }, { zh: '支持', en: 'Supported' }],
    [{ zh: '保修期', en: 'Warranty' }, { zh: '1 年', en: '12 months' }]
  ] }
];
