<script setup>
// Static, trusted SVG markup: each symbol is drawn in a 120 x 60 box.
const wire = 'stroke="#cfe3f2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"'
const part = 'stroke="#ffb030" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"'

const symbols = [
  {
    name: 'Resistor',
    unit: 'ohm (Ω)',
    meaning: 'Limits the current. The larger the resistance, the less current flows: V = I · R.',
    svg: `<path ${wire} d="M4 30 H30 M90 30 H116"/><rect ${part} x="30" y="18" width="60" height="24" rx="2"/>`,
  },
  {
    name: 'Capacitor',
    unit: 'farad (F)',
    meaning: 'Stores charge in an electric field. Blocks steady DC, passes changing AC.',
    svg: `<path ${wire} d="M4 30 H52 M68 30 H116"/><path ${part} d="M52 10 V50 M68 10 V50"/>`,
  },
  {
    name: 'Inductor (coil)',
    unit: 'henry (H)',
    meaning: 'Stores energy in a magnetic field and resists sudden changes of current.',
    svg: `<path ${wire} d="M4 30 H20 M100 30 H116"/><path ${part} d="M20 30 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0 a10 10 0 0 1 20 0"/>`,
  },
  {
    name: 'Diode',
    unit: 'forward voltage ≈ 0.7 V',
    meaning: 'Lets current flow in one direction only, from anode (triangle) to cathode (bar).',
    svg: `<path ${wire} d="M4 30 H40 M78 30 H116"/><path ${part} d="M40 12 V48 L76 30 Z M78 12 V48"/>`,
  },
  {
    name: 'LED',
    unit: 'forward voltage ≈ 2 V',
    meaning: 'A diode that gives off light. Always needs a series resistor to limit the current.',
    svg: `<path ${wire} d="M4 34 H36 M74 34 H116"/><path ${part} d="M36 16 V52 L72 34 Z M74 16 V52"/><path ${part} d="M62 14 L74 3 M72 20 L84 9"/>`,
  },
  {
    name: 'Battery / DC source',
    unit: 'volt (V)',
    meaning: 'Supplies energy to the circuit. The long plate is the positive terminal (+).',
    svg: `<path ${wire} d="M4 30 H50 M68 30 H116"/><path ${part} d="M50 10 V50"/><path stroke="#ffb030" stroke-width="7" stroke-linecap="round" d="M66 20 V40"/>`,
  },
  {
    name: 'Switch',
    unit: 'open / closed',
    meaning: 'Opens or closes the circuit. Current only flows when the switch is closed.',
    svg: `<path ${wire} d="M4 40 H30 M90 40 H116"/><circle cx="32" cy="40" r="3" fill="#ffb030"/><circle cx="88" cy="40" r="3" fill="#ffb030"/><path ${part} d="M32 40 L82 14"/>`,
  },
  {
    name: 'Ground',
    unit: '0 V reference',
    meaning: 'The common reference point of a circuit. All voltages are measured against it.',
    svg: `<path ${wire} d="M60 2 V28"/><path ${part} d="M32 28 H88 M42 38 H78 M52 48 H68"/>`,
  },
  {
    name: 'Transistor (NPN)',
    unit: 'current gain β',
    meaning: 'A small base current controls a much larger collector current: a switch or an amplifier.',
    svg: `<path ${wire} d="M4 30 H54"/><circle ${wire} cx="68" cy="30" r="26" stroke-opacity=".5"/><path ${part} d="M54 14 V46 M54 25 L84 8 V2 M54 35 L84 52 V58"/><path d="M76 44 L84 52 L74 52 Z" fill="#ffb030" stroke="#ffb030" stroke-width="1.5"/>`,
    label: ['B', 'C', 'E'],
  },
]
</script>

<template>
  <div class="symbols">
    <article v-for="s in symbols" :key="s.name" class="symbol">
      <svg viewBox="0 0 120 60" role="img" :aria-label="`${s.name} circuit symbol`" v-html="s.svg"></svg>
      <h3>{{ s.name }}</h3>
      <p class="unit">{{ s.unit }}</p>
      <p>{{ s.meaning }}</p>
    </article>
  </div>
</template>
