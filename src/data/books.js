// Add new books here. Each entry creates its own page at /books/<slug>.
export const author = {
  name: 'Dipl.-Ing. Davut Poyraz',
  short: 'Davut Poyraz',
  initials: 'DP',
}

export const books = [
  {
    slug: 'fundamentals-electrical-engineering',
    title: 'Fundamentals of Electrical Engineering',
    subtitle: 'Circuits, components and calculations explained step by step, with over 150 worked examples and exercises.',
    cover: '/books/fundamentals-electrical-engineering/cover.jpg',
    coverAlt: 'Cover of Fundamentals of Electrical Engineering: a glowing circuit on a dark blue background.',
    amazon: 'https://www.amazon.com/dp/B0HQY2BCF8',
    formulas: ['V = I · R', 'τ = R · C', 'XC = 1 / (2πfC)', 'P = V · I'],
    intro: 'Electrical engineering becomes easy when every formula comes with a real example. This book takes you from the very first concepts to practical circuits, one clear step at a time. Every chapter ends with exercises and complete answers.',
    topics: [
      'Charge, current, voltage, power and energy, with clear units and prefixes',
      "Ohm's law, series and parallel circuits, voltage and current dividers",
      "Kirchhoff's laws, mesh and nodal analysis, Thevenin and Norton",
      'Capacitors, inductors, RC and RL transients',
      'AC circuits: phasors, impedance, power factor and resonance',
      'Filters and Bode plots, transformers and three-phase power',
      'Diodes, LEDs, transistors and op-amps with component calculations',
      'Power supplies, batteries, wire sizing, measurement and troubleshooting',
    ],
    audience: 'Written for students, apprentices, makers and technicians. Only basic algebra is required.',
    fundamentals: [
      { label: 'Current (I):', text: 'the flow of charge, measured in amperes (A).' },
      { label: 'Voltage (V):', text: 'the driving force, energy per unit of charge, measured in volts (V).' },
      { label: 'Resistance (R):', text: 'how strongly a component opposes current, measured in ohms (Ω).' },
      { label: "Ohm's law:", text: 'V = I · R ties the three together. Rearranged: I = V / R and R = V / I.' },
      { label: 'Power (P):', text: 'P = V · I, measured in watts (W): the energy a part converts into heat or work each second.' },
      { label: 'Series circuits:', text: 'the same current flows through every part, and the voltages add up to the supply voltage.' },
    ],
    example: {
      title: 'Example circuit calculation: two resistors in series',
      question: 'A 12 V supply drives a 330 Ω and a 470 Ω resistor connected in series. Find the current, the voltage across each resistor and the power dissipated.',
      steps: [
        { heading: 'Step 1: Total resistance', formula: 'R = R1 + R2 = 330 Ω + 470 Ω = 800 Ω' },
        { heading: 'Step 2: Current (the same through both)', formula: 'I = V / R = 12 V / 800 Ω = 15 mA' },
        { heading: 'Step 3: Voltage across each resistor', formula: 'V1 = I · R1 = 15 mA × 330 Ω = 4.95 V' },
        { heading: '', formula: 'V2 = I · R2 = 15 mA × 470 Ω = 7.05 V' },
        { heading: 'Step 4: Check with the voltage law', formula: 'V1 + V2 = 4.95 V + 7.05 V = 12 V ✓' },
        { heading: 'Step 5: Power', formula: 'P = V · I = 12 V × 15 mA = 0.18 W' },
      ],
      result: 'Result: 15 mA flows, the resistors drop 4.95 V and 7.05 V, and the circuit dissipates 0.18 W in total.',
    },
  },
  {
    slug: 'electrical-engineering-in-practice',
    title: 'Electrical Engineering in Practice',
    subtitle: 'Power systems, electrical planning and high-power loads explained. From the fuse box to the EV charger.',
    cover: '/books/electrical-engineering-in-practice/cover.jpg',
    coverAlt: 'Cover of Electrical Engineering in Practice: a house with solar panels and an electric car charging at night.',
    amazon: 'https://www.amazon.com/dp/B0HLXFRYP9',
    formulas: ['V = I · R', 'P = V · I'],
    intro: 'Between textbooks for electricians and simplified DIY guides there is a gap. This book closes it for homeowners, builders, event technicians and EV owners: clearly explained, fully calculated and shown in 57 specially created diagrams. Based on IEC standards, with the differences for the UK, North America and Australia/New Zealand.',
    topics: [
      "Ohm's law and power, calculated step by step at 230 V and 120 V",
      'Plugs worldwide: Type F, Type G, NEMA, Type I and IEC 60309',
      'Room and circuit planning, cable sizes in mm² and AWG, voltage drop',
      'Event power: distribution, load balancing, inrush, harmonics',
      'EV charging: Type 1, Type 2, CCS, NACS, Level 1 and Level 2',
      'The home as an energy system: solar, storage, heat pump, V2H',
      'Standards and safety: IEC 60364, BS 7671, NEC, RCD, GFCI, AFDD',
    ],
    audience: 'Homeowners and builders, current and future EV owners, event and club technicians, students and apprentices, and anyone who wants to understand their electrical installation.',
    disclaimer: 'For information and technical understanding only. Not a guide to carrying out electrical work. Work on electrical installations must be carried out by a qualified electrician in accordance with local regulations.',
  },
]

export const teaserFacts = [
  { label: 'Charge and current:', text: 'current is the flow of charge, measured in amperes (A).' },
  { label: 'Voltage:', text: 'energy per unit of charge, measured in volts (V).' },
  { label: 'Resistance:', text: 'how strongly a component opposes current, measured in ohms (Ω).' },
  { label: "Ohm's law:", text: 'V = I · R ties voltage, current and resistance together.' },
  { label: 'Power:', text: 'P = V · I, measured in watts (W), tells you how much energy a part turns into heat or work each second.' },
]

// One worked example, shown on the home page as a teaser.
export const teaserExample = {
  title: 'Worked example: LED resistor',
  question: 'A 12 V supply drives a 470 Ω resistor. How much current flows, and how much power does the resistor dissipate?',
  steps: [
    { heading: 'Step 1: Current', formula: 'I = V / R = 12 V / 470 Ω ≈ 0.0255 A = 25.5 mA' },
    { heading: 'Step 2: Power', formula: 'P = V · I = 12 V × 0.0255 A ≈ 0.31 W' },
  ],
  result: 'Result: 25.5 mA flows, and the resistor dissipates about 0.31 W, so a 0.5 W resistor is a safe choice.',
  bookSlug: 'fundamentals-electrical-engineering',
}
