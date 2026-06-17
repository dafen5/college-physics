const modules = [
  {
    id: "kinematics",
    title: "运动学",
    icon: "v",
    accent: "#59e2dd",
    tag: "Motion",
    examLevel: "高频基础题",
    summary: "研究物体位置、速度、加速度随时间变化的规律，是力学建模的入口，也是期末考试计算题的常见起点。",
    tree: ["参考系与坐标系", "位移、速度、加速度", "匀变速直线运动", "抛体运动", "圆周运动"],
    concepts: [
      ["参考系与坐标系", "运动的描述必须先选参考系。题目没有特殊说明时，通常选地面为参考系，并建立统一正方向，后续位移、速度、加速度的正负都要服从这个约定。"],
      ["位移与路程", "位移是初末位置的矢量差，路程是轨迹长度。平均速度使用位移，平均速率使用路程，这是运动学最常见的概念分界。"],
      ["加速度", "加速度描述速度变化率，方向由速度变化量决定。物体减速时，加速度方向与速度方向相反，但不一定永远取负号，负号只来自坐标轴约定。"],
      ["运动合成与分解", "二维运动可分解到互相垂直的方向独立处理。抛体运动中水平方向匀速、竖直方向匀变速，是期末题最常用的分解模型。"]
    ],
    formulas: [
      ["平均速度", "\\(\\bar v=\\frac{\\Delta x}{\\Delta t}\\)", "位移与时间间隔之比，注意不是路程除以时间。"],
      ["瞬时速度", "\\(v=\\frac{dx}{dt}\\)", "位置时间函数的导数，速度方向沿轨迹切线。"],
      ["瞬时加速度", "\\(a=\\frac{dv}{dt}=\\frac{d^2x}{dt^2}\\)", "速度对时间的导数，决定速度变化快慢。"],
      ["匀变速速度", "\\(v=v_0+at\\)", "加速度恒定时使用，先统一正方向。"],
      ["匀变速位移", "\\(x=x_0+v_0t+\\frac{1}{2}at^2\\)", "由初位置、初速度和加速度确定位置。"],
      ["无时间公式", "\\(v^2-v_0^2=2a\\Delta x\\)", "适合已知位移、不显含时间的题。"],
      ["平均速度公式", "\\(\\bar v=\\frac{v_0+v}{2}\\)", "仅适用于匀变速直线运动。"],
      ["抛体水平位移", "\\(x=v_0\\cos\\theta\\,t\\)", "忽略空气阻力时水平方向速度不变。"],
      ["抛体竖直位移", "\\(y=v_0\\sin\\theta\\,t-\\frac{1}{2}gt^2\\)", "竖直方向按匀变速运动处理。"],
      ["向心加速度", "\\(a_n=\\frac{v^2}{r}=\\omega^2r\\)", "方向指向圆心，只改变速度方向。"]
    ],
    questions: [
      "追及与相遇问题：统一坐标轴，列出两物体位移时间方程。",
      "抛体运动：水平方向匀速，竖直方向匀变速，分解处理。",
      "圆周运动：区分线速度、角速度、周期与向心加速度。"
    ],
    examples: [
      ["追及相遇", "甲从静止以 \\(2\\,m/s^2\\) 加速，乙在前方 25 m 处以 \\(5\\,m/s\\) 匀速前进，求追上时间。", "列 \\(x_甲=t^2\\)，\\(x_乙=25+5t\\)，解 \\(t^2=25+5t\\)，取正根 \\(t\\approx8.09\\,s\\)。"],
      ["竖直上抛", "物体以 \\(20\\,m/s\\) 竖直上抛，取 \\(g=10\\,m/s^2\\)，最高点时间和高度是多少？", "\\(t=v_0/g=2\\,s\\)，\\(h=v_0^2/(2g)=20\\,m\\)。最高点速度为零，但加速度仍为 \\(g\\)。"],
      ["水平抛体", "小球从 20 m 高处水平抛出，初速度 \\(10\\,m/s\\)，求落地水平距离。", "落地时间 \\(t=\\sqrt{2h/g}=2\\,s\\)，水平距离 \\(x=v_0t=20\\,m\\)。"],
      ["圆周运动", "半径 0.5 m 的圆周运动，线速度 4 m/s，求向心加速度。", "\\(a_n=v^2/r=16/0.5=32\\,m/s^2\\)，方向指向圆心。"],
      ["图像题", "速度时间图像中，0 到 4 s 速度由 2 m/s 线性增至 10 m/s，求位移。", "位移等于图像面积：\\(s=\\frac{2+10}{2}\\times4=24\\,m\\)。"]
    ],
    mistakes: [
      "把路程当成位移，导致平均速度方向和大小都出错。",
      "忘记加速度是矢量，减速运动不等于加速度一定为负。",
      "抛体最高点速度不为零，只是竖直分速度为零。",
      "匀变速公式只能在加速度恒定时直接套用。",
      "圆周运动中向心加速度不是新的力，而是合加速度的法向分量。"
    ],
    quiz: [
      ["平均速度的定义是？", ["路程除以时间", "位移除以时间", "速度大小平均值", "末速度除以时间"], 1],
      ["抛体运动最高点，下列正确的是？", ["速度为零", "加速度为零", "竖直分速度为零", "水平分速度为零"], 2],
      ["匀变速直线运动中不含时间的公式是？", ["\\(v=v_0+at\\)", "\\(x=x_0+v_0t\\)", "\\(v^2-v_0^2=2a\\Delta x\\)", "\\(a=v^2/r\\)"], 2],
      ["向心加速度方向总是？", ["沿速度方向", "背离圆心", "指向圆心", "竖直向下"], 2],
      ["速度时间图像下的面积表示？", ["加速度", "位移", "速度", "力"], 1]
    ]
  },
  {
    id: "rigid-rotation",
    title: "刚体转动",
    icon: "I",
    accent: "#9af07a",
    tag: "Rotation",
    examLevel: "计算题核心",
    summary: "把平动规律迁移到角量体系，理解转动惯量、力矩和角动量守恒，是力学综合题的重点。",
    tree: ["角量描述", "转动惯量", "力矩与转动定律", "滚动", "角动量守恒"],
    concepts: [
      ["角量与线量", "刚体上各点角速度相同，但线速度随半径变化。解题时要判断题目问的是角量还是线量，再用 \\(v=\\omega r\\) 转换。"],
      ["转动惯量", "转动惯量描述质量相对转轴分布的影响。同一物体换转轴后 \\(I\\) 会变，不能只凭质量大小判断转动难易。"],
      ["力矩", "力矩取决于力、力臂和转动方向。列方程前要先指定正转向，再把所有力矩带符号相加。"],
      ["角动量守恒", "当系统所受合外力矩为零时，角动量守恒。它常用于碰撞、收缩半径、人与转台等题型。"]
    ],
    formulas: [
      ["角速度", "\\(\\omega=\\frac{d\\theta}{dt}\\)", "角位置变化率。"],
      ["角加速度", "\\(\\alpha=\\frac{d\\omega}{dt}\\)", "角速度变化率。"],
      ["线速度角速度关系", "\\(v=\\omega r\\)", "半径越大，同一角速度下线速度越大。"],
      ["切向加速度", "\\(a_t=\\alpha r\\)", "改变速度大小。"],
      ["法向加速度", "\\(a_n=\\omega^2r\\)", "改变速度方向。"],
      ["转动定律", "\\(\\sum M=I\\alpha\\)", "定轴转动的核心动力学方程。"],
      ["转动动能", "\\(E_k=\\frac{1}{2}I\\omega^2\\)", "与 \\(\\frac12 mv^2\\) 对应。"],
      ["角动量", "\\(L=I\\omega\\)", "定轴刚体常用形式。"],
      ["角动量定理", "\\(\\sum M=\\frac{dL}{dt}\\)", "外力矩导致角动量改变。"],
      ["纯滚动条件", "\\(v_C=\\omega R\\)", "质心速度与角速度的约束。"]
    ],
    questions: [
      "定轴转动动力学：先找转轴，再计算各力对转轴的力矩。",
      "滚动问题：用 \\(v=\\omega R\\) 连接平动和转动。",
      "角动量守恒：常见于人收臂转速变快、碰撞后共同转动。"
    ],
    examples: [
      ["转动定律", "半径 0.2 m 的轮受 10 N 切向力，\\(I=0.5\\,kg\\cdot m^2\\)，求角加速度。", "\\(M=Fr=2\\,N\\cdot m\\)，\\(\\alpha=M/I=4\\,rad/s^2\\)。"],
      ["转动动能", "飞轮 \\(I=2\\,kg\\cdot m^2\\)，\\(\\omega=6\\,rad/s\\)，求转动动能。", "\\(E_k=\\frac12I\\omega^2=36\\,J\\)。"],
      ["纯滚动", "车轮半径 0.4 m，质心速度 8 m/s，求角速度。", "\\(\\omega=v/R=20\\,rad/s\\)。"],
      ["角动量守恒", "转台上人收臂使转动惯量从 4 降到 2，初角速度 3，求末角速度。", "\\(I_1\\omega_1=I_2\\omega_2\\)，\\(\\omega_2=6\\,rad/s\\)。"],
      ["力矩方向", "水平杆绕左端转动，右端向下力 \\(F\\) 作用，判断力矩方向。", "按右手定则，若逆时针为正，则右端向下力产生顺时针力矩，取负。"]
    ],
    mistakes: [
      "转动惯量与转轴有关，不能只看物体质量。",
      "力矩正负号取决于约定转向，混乱会直接导致 \\(\\alpha\\) 方向错误。",
      "纯滚动条件是接触点瞬时速度为零，不是物体没有平动。",
      "角动量守恒要求合外力矩为零，不是合外力为零。",
      "滚动动能应包含平动动能和转动动能。"
    ],
    quiz: [
      ["定轴转动定律是？", ["\\(F=ma\\)", "\\(\\sum M=I\\alpha\\)", "\\(p=mv\\)", "\\(W=Fs\\)"], 1],
      ["纯滚动条件是？", ["\\(v=\\omega R\\)", "\\(v=\\alpha R\\)", "\\(a=\\omega R\\)", "\\(I=mR\\)"], 0],
      ["转动惯量反映的是？", ["速度大小", "质量分布对转动的影响", "力的大小", "位移大小"], 1],
      ["角动量守恒条件是？", ["合外力为零", "速度为零", "合外力矩为零", "动能为零"], 2],
      ["转动动能公式是？", ["\\(I\\omega\\)", "\\(\\frac12I\\omega^2\\)", "\\(M\\theta\\)", "\\(\\alpha r\\)"], 1]
    ]
  },
  {
    id: "oscillation",
    title: "机械振动",
    icon: "A",
    accent: "#ffd166",
    tag: "Oscillation",
    examLevel: "公式辨析高频",
    summary: "从回复力出发理解简谐运动，掌握相位、能量和周期关系，是选择题和小计算题常考内容。",
    tree: ["简谐运动判据", "振动方程", "相位", "能量", "单摆与弹簧振子"],
    concepts: [
      ["回复力", "若物体所受合力满足 \\(F=-kx\\)，并指向平衡位置，就会产生简谐运动。负号体现回复力方向与位移方向相反。"],
      ["相位", "相位 \\(\\omega t+\\varphi\\) 决定振动状态。相同振幅和周期的两个振动，如果初相不同，任一时刻的位置和速度可能完全不同。"],
      ["能量转化", "无阻尼简谐振动中机械能守恒。平衡位置速度最大、动能最大；最大位移处速度为零、势能最大。"],
      ["小角度近似", "单摆周期公式依赖 \\(\\sin\\theta\\approx\\theta\\)，只适合小角度摆动，期末题常用它判断公式适用范围。"]
    ],
    formulas: [
      ["振动方程", "\\(x=A\\cos(\\omega t+\\varphi)\\)", "描述任意时刻位移。"],
      ["速度", "\\(v=-A\\omega\\sin(\\omega t+\\varphi)\\)", "速度比位移相位超前或滞后 \\(\\pi/2\\)。"],
      ["加速度", "\\(a=-\\omega^2x\\)", "始终指向平衡位置。"],
      ["角频率", "\\(\\omega=\\frac{2\\pi}{T}=2\\pi f\\)", "连接周期和频率。"],
      ["弹簧振子角频率", "\\(\\omega=\\sqrt{\\frac{k}{m}}\\)", "劲度越大频率越高，质量越大频率越低。"],
      ["弹簧振子周期", "\\(T=2\\pi\\sqrt{\\frac{m}{k}}\\)", "与振幅无关。"],
      ["单摆周期", "\\(T=2\\pi\\sqrt{\\frac{l}{g}}\\)", "小角度条件下成立。"],
      ["总能量", "\\(E=\\frac{1}{2}kA^2\\)", "振幅越大，总能量越大。"],
      ["动能", "\\(E_k=\\frac{1}{2}mv^2\\)", "平衡位置最大。"],
      ["势能", "\\(E_p=\\frac{1}{2}kx^2\\)", "端点最大。"]
    ],
    questions: [
      "由初始条件求振动方程：先求 \\(A\\) 和 \\(\\varphi\\)，再写完整表达式。",
      "能量转化问题：平衡位置动能最大，端点势能最大。",
      "受迫振动与共振：驱动力频率接近固有频率时振幅显著增大。"
    ],
    examples: [
      ["弹簧振子周期", "质量 0.25 kg，劲度系数 100 N/m，求周期。", "\\(T=2\\pi\\sqrt{m/k}=2\\pi\\sqrt{0.0025}=0.1\\pi\\,s\\)。"],
      ["最大速度", "振幅 0.05 m，角频率 20 rad/s，求最大速度。", "\\(v_{max}=A\\omega=1.0\\,m/s\\)。"],
      ["最大加速度", "振幅 0.04 m，\\(\\omega=10\\,rad/s\\)，求最大加速度。", "\\(a_{max}=\\omega^2A=4\\,m/s^2\\)。"],
      ["单摆周期", "摆长 1 m，取 \\(g=9.8\\,m/s^2\\)，估算周期。", "\\(T=2\\pi\\sqrt{1/9.8}\\approx2.0\\,s\\)。"],
      ["能量", "弹簧 \\(k=200\\,N/m\\)，振幅 0.1 m，求总能量。", "\\(E=\\frac12kA^2=1\\,J\\)。"]
    ],
    mistakes: [
      "把位移最大处当成速度最大处，实际端点速度为零。",
      "忽略初相位，导致同一振幅和周期下运动状态不唯一。",
      "单摆周期公式不能用于大角度摆动。",
      "振幅不是任意时刻位移，而是最大位移。",
      "阻尼存在时机械能不再守恒，不能直接套无阻尼能量关系。"
    ],
    quiz: [
      ["简谐运动加速度与位移关系是？", ["\\(a=\\omega x\\)", "\\(a=-\\omega^2x\\)", "\\(a=v/t\\)", "\\(a=g\\)"], 1],
      ["弹簧振子周期与什么无关？", ["质量", "劲度系数", "振幅", "角频率"], 2],
      ["端点处哪项最大？", ["速度", "动能", "弹性势能", "加速度为零"], 2],
      ["单摆周期公式适用条件是？", ["大角度", "小角度", "强阻尼", "任意振幅"], 1],
      ["\\(\\omega\\) 与周期关系是？", ["\\(\\omega=T/2\\pi\\)", "\\(\\omega=2\\pi/T\\)", "\\(\\omega=T^2\\)", "\\(\\omega=f/2\\pi\\)"], 1]
    ]
  },
  {
    id: "mechanical-wave",
    title: "机械波",
    icon: "λ",
    accent: "#ff7f8a",
    tag: "Wave",
    examLevel: "图像题高频",
    summary: "把振动在空间中的传播组织起来，重点掌握波速、波长、频率、相位和干涉条件。",
    tree: ["波的形成", "波长频率波速", "波动方程", "相位差", "干涉与驻波"],
    concepts: [
      ["波的传播", "机械波需要介质，传播的是振动状态、能量和信息，介质质点只在平衡位置附近振动，并不随波整体迁移。"],
      ["波速", "波速通常由介质性质决定。频率由波源决定，进入新介质时频率不变，波速和波长可能改变。"],
      ["相位差", "同一时刻不同位置，或同一位置不同时刻，都可以用相位差判断振动状态是否相同。"],
      ["干涉", "稳定干涉要求相干波源。波程差为整数倍波长时加强，半整数倍波长时减弱。"]
    ],
    formulas: [
      ["波速关系", "\\(v=\\lambda f=\\frac{\\lambda}{T}\\)", "三者换算最常用。"],
      ["角频率", "\\(\\omega=2\\pi f\\)", "时间相位变化率。"],
      ["波数", "\\(k=\\frac{2\\pi}{\\lambda}\\)", "空间相位变化率。"],
      ["正向简谐波", "\\(y=A\\cos(\\omega t-kx+\\varphi)\\)", "沿 \\(x\\) 正方向传播。"],
      ["反向简谐波", "\\(y=A\\cos(\\omega t+kx+\\varphi)\\)", "沿 \\(x\\) 负方向传播。"],
      ["相位差", "\\(\\Delta\\phi=\\frac{2\\pi}{\\lambda}\\Delta x\\)", "同一时刻两点相位差。"],
      ["加强条件", "\\(\\Delta r=m\\lambda\\)", "相干波同相时干涉加强。"],
      ["减弱条件", "\\(\\Delta r=(m+\\frac{1}{2})\\lambda\\)", "相干波同相源的减弱条件。"],
      ["驻波节点", "\\(x=n\\frac{\\lambda}{2}\\)", "节点处振幅为零。"],
      ["驻波腹点", "\\(x=(2n+1)\\frac{\\lambda}{4}\\)", "腹点处振幅最大。"]
    ],
    questions: [
      "读波形图：从图中提取振幅、波长、传播方向和质点运动方向。",
      "波动方程判断：根据 \\(\\omega\\)、\\(k\\) 求周期、频率、波长和波速。",
      "干涉与驻波：找波程差、节点、腹点位置。"
    ],
    examples: [
      ["波速计算", "波长 0.8 m，频率 50 Hz，求波速。", "\\(v=\\lambda f=40\\,m/s\\)。"],
      ["由方程读量", "波 \\(y=0.02\\cos(100\\pi t-4\\pi x)\\)，求 \\(f\\)、\\(\\lambda\\)、\\(v\\)。", "\\(\\omega=100\\pi\\)，\\(f=50\\,Hz\\)；\\(k=4\\pi\\)，\\(\\lambda=0.5\\,m\\)；\\(v=25\\,m/s\\)。"],
      ["相位差", "同一波上两点相距 \\(\\lambda/3\\)，求相位差。", "\\(\\Delta\\phi=2\\pi/3\\)。"],
      ["干涉加强", "两相干波源同相，某点波程差 3\\(\\lambda\\)，判断干涉。", "整数倍波长，干涉加强。"],
      ["驻波节点", "弦上形成驻波，\\(\\lambda=0.4\\,m\\)，相邻节点距离是多少？", "相邻节点间距为 \\(\\lambda/2=0.2\\,m\\)。"]
    ],
    mistakes: [
      "混淆波速和质点振动速度，它们不是同一个量。",
      "传播方向改变时，波动方程中 \\(kx\\) 前的符号也要变。",
      "波传递能量和信息，但介质质点不随波整体迁移。",
      "进入新介质时频率由波源决定，不随介质改变。",
      "干涉条件要先确认波源是否相干。"
    ],
    quiz: [
      ["波速关系是？", ["\\(v=\\lambda f\\)", "\\(v=f/\\lambda\\)", "\\(v=\\omega\\lambda\\)", "\\(v=kf\\)"], 0],
      ["沿 \\(x\\) 正方向传播的常见形式是？", ["\\(\\omega t+kx\\)", "\\(\\omega t-kx\\)", "\\(kx-\\varphi\\)", "\\(\\omega/k\\)"], 1],
      ["相邻驻波节点距离为？", ["\\(\\lambda\\)", "\\(\\lambda/2\\)", "\\(\\lambda/4\\)", "\\(2\\lambda\\)"], 1],
      ["机械波传播需要？", ["真空", "介质", "电荷", "磁场"], 1],
      ["同相源加强条件是？", ["\\(\\Delta r=m\\lambda\\)", "\\(\\Delta r=\\lambda/3\\)", "\\(\\Delta r=f\\lambda\\)", "\\(\\Delta r=T\\)"], 0]
    ]
  },
  {
    id: "electric-field",
    title: "电场",
    icon: "E",
    accent: "#8bd3ff",
    tag: "Electric Field",
    examLevel: "期末压轴常见",
    summary: "用场的观点描述电荷相互作用，建立电场强度、电势和高斯定理的联系，是电磁学计算题核心。",
    tree: ["库仑定律", "电场强度", "场强叠加", "电势与电势能", "高斯定理"],
    concepts: [
      ["电场强度", "电场强度定义为单位正试探电荷所受电场力。方向规定为正电荷受力方向，所以负电荷受力方向与场强相反。"],
      ["场强叠加", "电场强度是矢量，多个点电荷产生的电场要按矢量合成。对称性常用于判断某些分量相互抵消。"],
      ["电势", "电势是标量，可以直接代数相加。电势差与电场力做功有关，常用于能量方法处理电荷运动。"],
      ["高斯定理", "高斯定理总成立，但只有球对称、柱对称、面对称等高对称问题，才能方便地从通量求场强。"]
    ],
    formulas: [
      ["库仑定律", "\\(F=k\\frac{|q_1q_2|}{r^2}\\)", "点电荷间作用力沿连线方向。"],
      ["场强定义", "\\(E=\\frac{F}{q}\\)", "试探电荷取正且足够小。"],
      ["点电荷场强", "\\(E=k\\frac{Q}{r^2}\\)", "方向由源电荷正负决定。"],
      ["场强叠加", "\\(\\vec E=\\sum_i\\vec E_i\\)", "矢量相加，不能只加大小。"],
      ["电势定义", "\\(V=\\frac{E_p}{q}\\)", "单位电荷的电势能。"],
      ["点电荷电势", "\\(V=k\\frac{Q}{r}\\)", "标量，带符号相加。"],
      ["电势差", "\\(U_{AB}=V_A-V_B=\\frac{W_{AB}}{q}\\)", "与电场力做功相关。"],
      ["匀强电场", "\\(E=\\frac{U}{d}\\)", "适用于平行板间近似匀强电场。"],
      ["高斯定理", "\\(\\oint \\vec E\\cdot d\\vec S=\\frac{Q_{in}}{\\varepsilon_0}\\)", "闭合曲面通量由包围电荷决定。"],
      ["电场力做功", "\\(W_{AB}=qU_{AB}\\)", "常与动能定理结合。"]
    ],
    questions: [
      "点电荷场强叠加：先求各电荷贡献，再做矢量合成。",
      "带电球面、无限长直线、无限大平面：用高斯面简化计算。",
      "电势与电场关系：从电势高低判断电场方向和做功正负。"
    ],
    examples: [
      ["点电荷场强", "点电荷 \\(Q=2\\times10^{-6}C\\)，距 0.3 m 处场强大小是多少？", "\\(E=kQ/r^2=9\\times10^9\\times2\\times10^{-6}/0.09=2\\times10^5\\,N/C\\)。"],
      ["电场力", "电荷 \\(q=3\\times10^{-6}C\\) 处在 \\(E=4\\times10^5N/C\\) 的电场中，受力多大？", "\\(F=qE=1.2\\,N\\)。若是负电荷，方向与 \\(\\vec E\\) 相反。"],
      ["电势差做功", "电荷 \\(2\\mu C\\) 通过 100 V 电势差，电场力做功多少？", "\\(W=qU=2\\times10^{-6}\\times100=2\\times10^{-4}J\\)。"],
      ["平行板电场", "两板电压 300 V，板距 0.02 m，求场强。", "\\(E=U/d=1.5\\times10^4\\,V/m\\)。"],
      ["高斯定理", "半径 r 的球面包围点电荷 Q，求通过球面的通量。", "\\(\\Phi_E=Q/\\varepsilon_0\\)，与球面半径无关。"]
    ],
    mistakes: [
      "电场强度方向定义为正试探电荷受力方向。",
      "电势是标量，可以代数相加；电场强度是矢量，必须按方向合成。",
      "高斯定理总成立，但只有高对称问题才容易直接求 \\(E\\)。",
      "电场线方向由高电势指向低电势，但场强大小不由电势大小单独决定。",
      "高斯面上的 \\(Q_{in}\\) 只包括面内电荷，面外电荷不贡献净通量。"
    ],
    quiz: [
      ["电场强度方向规定为？", ["负电荷受力方向", "正电荷受力方向", "电势升高方向", "速度方向"], 1],
      ["电势属于？", ["矢量", "标量", "张量", "无方向但不能相加"], 1],
      ["高斯定理中 \\(Q_{in}\\) 指？", ["所有电荷", "高斯面内净电荷", "面外电荷", "试探电荷"], 1],
      ["匀强电场中 \\(E\\) 与 \\(U,d\\) 的关系是？", ["\\(E=Ud\\)", "\\(E=d/U\\)", "\\(E=U/d\\)", "\\(E=U^2d\\)"], 2],
      ["点电荷电势与距离关系是？", ["\\(1/r\\)", "\\(1/r^2\\)", "\\(r^2\\)", "\\(r\\)"], 0]
    ]
  }
];

const app = document.querySelector("#app");
const canvas = document.querySelector("#fieldCanvas");
const ctx = canvas.getContext("2d");

function tex() {
  if (window.MathJax?.typesetPromise) {
    window.MathJax.typesetPromise([app]).catch(() => {});
  }
}

function renderHome() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">Final Review System</p>
        <h1>大学物理期末复习知识树</h1>
        <p class="hero-text">在原有五个核心模块基础上，扩展为考前复习版：重点公式、详细解释、典型例题、易错点和章节测试一站完成。</p>
        <div class="hero-actions">
          <a class="primary-action" href="#kinematics">开始复习</a>
          <a class="secondary-action" href="#electric-field">查看考试重点</a>
        </div>
      </div>
      <div class="orbital-panel" aria-label="大学物理期末复习知识体系示意图">
        <div class="nucleus">Final</div>
        <span class="orbit orbit-one"></span>
        <span class="orbit orbit-two"></span>
        <span class="orbit orbit-three"></span>
        <span class="node node-a">力学</span>
        <span class="node node-b">波动</span>
        <span class="node node-c">电场</span>
      </div>
    </section>

    <section class="system-section" aria-labelledby="systemTitle">
      <div class="section-head">
        <p class="eyebrow">Knowledge Tree</p>
        <h2 id="systemTitle">知识树导航</h2>
        <p>点击章节进入复习页。每章标记考试重点，并配有 10 个重点公式、5 个典型例题和章节测试。</p>
      </div>
      <div class="tree-board">${modules.map(renderTreeBranch).join("")}</div>
      <div class="module-grid">${modules.map(renderModuleCard).join("")}</div>
    </section>
  `;
  tex();
}

function renderTreeBranch(item) {
  return `
    <a class="tree-branch" href="#${item.id}" style="--accent: ${item.accent}">
      <strong>${item.title}</strong>
      <span>${item.examLevel}</span>
      <ul>${item.tree.map((leaf) => `<li>${leaf}</li>`).join("")}</ul>
    </a>
  `;
}

function renderModuleCard(item) {
  return `
    <a class="module-card" href="#${item.id}" style="--accent: ${item.accent}">
      <div>
        <span class="module-icon">${item.icon}</span>
        <span class="exam-badge">考试重点：${item.examLevel}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
      </div>
      <span class="module-tag">${item.tag}</span>
    </a>
  `;
}

function renderModule(module) {
  app.innerHTML = `
    <section class="content-page">
      <div class="page-head">
        <a class="back-link" href="#home">返回知识树</a>
        <div class="page-title-row">
          <div>
            <p class="eyebrow">${module.tag}</p>
            <h1>${module.title}</h1>
          </div>
          <span class="module-icon" style="--accent: ${module.accent}">${module.icon}</span>
        </div>
        <p class="module-intro">${module.summary}</p>
        <div class="exam-focus" style="--accent: ${module.accent}">
          <strong>大学物理考试重点</strong>
          <span>${module.examLevel}。优先掌握：${module.tree.join("、")}。</span>
        </div>
      </div>

      <div class="review-layout">
        <aside class="side-tree">
          <h3>知识树导航</h3>
          ${modules.map((item) => `
            <a class="${item.id === module.id ? "active" : ""}" href="#${item.id}" style="--accent: ${item.accent}">
              ${item.title}
            </a>
          `).join("")}
        </aside>

        <div class="review-main">
          <article class="detail-card">
            <h3>知识点详细解释</h3>
            <div class="concept-grid">
              ${module.concepts.map(([name, desc]) => `
                <section class="concept-item">
                  <h4>${name}</h4>
                  <p>${desc}</p>
                </section>
              `).join("")}
            </div>
          </article>

          <article class="formula-card">
            <h3>10 个重点公式</h3>
            <div class="formula-list">
              ${module.formulas.map(([name, formula, note], index) => `
                <div class="formula-item">
                  <span class="formula-index">${String(index + 1).padStart(2, "0")}</span>
                  <strong>${name}</strong>
                  <span class="formula">${formula}</span>
                  <span class="formula-note">${note}</span>
                </div>
              `).join("")}
            </div>
          </article>

          <article class="detail-card">
            <h3>常见题型</h3>
            <ul>${module.questions.map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>

          <article class="detail-card">
            <h3>5 个典型例题</h3>
            <div class="example-list">
              ${module.examples.map(([name, problem, solution], index) => `
                <section class="example-item">
                  <span>例题 ${index + 1}</span>
                  <h4>${name}</h4>
                  <p>${problem}</p>
                  <p><strong>解析：</strong>${solution}</p>
                </section>
              `).join("")}
            </div>
          </article>

          <article class="detail-card">
            <h3>易错点总结</h3>
            <ul>${module.mistakes.map((item) => `<li>${item}</li>`).join("")}</ul>
          </article>

          <article class="quiz-card" data-quiz="${module.id}" style="--accent: ${module.accent}">
            <div class="quiz-head">
              <div>
                <p class="eyebrow">Chapter Test</p>
                <h3>章节测试</h3>
              </div>
              <button class="secondary-action" type="button" data-reset="${module.id}">重做本章</button>
            </div>
            <div class="quiz-list">
              ${module.quiz.map(([question, options], qIndex) => `
                <fieldset class="quiz-question">
                  <legend>${qIndex + 1}. ${question}</legend>
                  ${options.map((option, oIndex) => `
                    <label>
                      <input type="radio" name="${module.id}-${qIndex}" value="${oIndex}">
                      <span>${option}</span>
                    </label>
                  `).join("")}
                </fieldset>
              `).join("")}
            </div>
            <div class="quiz-actions">
              <button class="primary-action" type="button" data-submit="${module.id}">提交测试</button>
              <output id="score-${module.id}" class="score-output"></output>
            </div>
          </article>
        </div>
      </div>
    </section>
  `;
  bindQuiz(module);
  tex();
}

function bindQuiz(module) {
  const submit = app.querySelector(`[data-submit="${module.id}"]`);
  const reset = app.querySelector(`[data-reset="${module.id}"]`);
  const output = app.querySelector(`#score-${module.id}`);

  submit.addEventListener("click", () => {
    let score = 0;
    module.quiz.forEach((item, qIndex) => {
      const selected = app.querySelector(`input[name="${module.id}-${qIndex}"]:checked`);
      const fieldset = app.querySelectorAll(".quiz-question")[qIndex];
      fieldset.classList.remove("right", "wrong");
      if (selected && Number(selected.value) === item[2]) {
        score += 1;
        fieldset.classList.add("right");
      } else {
        fieldset.classList.add("wrong");
      }
    });
    output.textContent = `得分：${score}/${module.quiz.length}。${score === module.quiz.length ? "本章掌握很稳。" : "标红题目建议回看对应知识点。"}`;
    tex();
  });

  reset.addEventListener("click", () => {
    app.querySelectorAll(`[name^="${module.id}-"]`).forEach((input) => {
      input.checked = false;
    });
    app.querySelectorAll(".quiz-question").forEach((item) => {
      item.classList.remove("right", "wrong");
    });
    output.textContent = "";
  });
}

function renderNotFound() {
  app.innerHTML = `
    <section class="not-found">
      <div>
        <p class="eyebrow">404</p>
        <h1>没有找到这个章节</h1>
        <p class="hero-text">返回知识树重新选择一个大学物理复习模块。</p>
        <div class="hero-actions">
          <a class="primary-action" href="#home">返回首页</a>
        </div>
      </div>
    </section>
  `;
}

function route() {
  const key = window.location.hash.replace("#", "") || "home";
  if (key === "home") {
    renderHome();
  } else {
    const module = modules.find((item) => item.id === key);
    module ? renderModule(module) : renderNotFound();
  }
  app.focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawField(time = 0) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(89, 226, 221, 0.12)";
  ctx.lineWidth = 1;

  for (let y = 90; y < height; y += 72) {
    ctx.beginPath();
    for (let x = -40; x <= width + 40; x += 18) {
      const wave = Math.sin((x + time * 0.035) * 0.018 + y * 0.016) * 10;
      if (x === -40) {
        ctx.moveTo(x, y + wave);
      } else {
        ctx.lineTo(x, y + wave);
      }
    }
    ctx.stroke();
  }

  requestAnimationFrame(drawField);
}

window.addEventListener("hashchange", route);
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
route();
drawField();
