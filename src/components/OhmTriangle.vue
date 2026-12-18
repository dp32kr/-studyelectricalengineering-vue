<template>
  <figure class="figure">
    <svg viewBox="0 0 520 240" role="img" aria-labelledby="ot-title" class="diagram">
      <title id="ot-title">Ohm's law triangle with V on top and I and R at the bottom</title>

      <!-- triangle -->
      <g fill="rgba(63,208,240,0.06)" stroke="#3fd0f0" stroke-width="3" stroke-linejoin="round">
        <path d="M130 20 L230 210 H30 Z" />
      </g>
      <g stroke="#3fd0f0" stroke-width="2.5">
        <line x1="80" y1="115" x2="180" y2="115" />
        <line x1="130" y1="115" x2="130" y2="210" />
      </g>
      <g font-size="38" font-weight="700" text-anchor="middle" fill="#ffffff">
        <text x="130" y="95" fill="#ffb030">V</text>
        <text x="80" y="175">R</text>
        <text x="180" y="175">I</text>
      </g>

      <!-- formulas -->
      <g font-family="Cambria Math, Times New Roman, serif" font-style="italic" font-size="26" fill="#ffffff">
        <text x="290" y="70">V = I · R</text>
        <text x="290" y="120">I = V / R</text>
        <text x="290" y="170">R = V / I</text>
      </g>
      <g font-size="13" fill="#a9bccf">
        <text x="290" y="88">volts = amperes × ohms</text>
        <text x="290" y="138">amperes = volts ÷ ohms</text>
        <text x="290" y="188">ohms = volts ÷ amperes</text>
      </g>
    </svg>
    <figcaption>Fig. 2: Ohm's law triangle. Cover the quantity you want to find: what is left shows whether to multiply or divide.</figcaption>
  </figure>
</template>
