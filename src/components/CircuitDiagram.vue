<template>
  <figure class="figure">
    <svg viewBox="0 0 640 300" role="img" aria-labelledby="cd-title cd-desc" class="diagram">
      <title id="cd-title">Series circuit with a 12 V source and two resistors</title>
      <desc id="cd-desc">A 12 V battery drives 15 mA through a 330 ohm and a 470 ohm resistor in series. The resistors drop 4.95 V and 7.05 V.</desc>
      <defs>
        <marker id="cd-arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0 0 L8 4 L0 8 Z" fill="#ffb030" />
        </marker>
        <marker id="cd-dim" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto-start-reverse">
          <path d="M0 0 L8 4 L0 8 Z" fill="#3fd0f0" />
        </marker>
      </defs>

      <!-- wires -->
      <g fill="none" stroke="#cfe3f2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M110 120 V60 H230" />
        <path d="M310 60 H400" />
        <path d="M480 60 H560 V240 H110 V140" />
      </g>

      <!-- battery -->
      <g stroke="#ffb030" stroke-width="3" stroke-linecap="round">
        <line x1="88" y1="120" x2="132" y2="120" />
        <line x1="98" y1="140" x2="122" y2="140" stroke-width="6" />
      </g>
      <text x="146" y="118" fill="#ffb030" font-size="18" font-weight="700">+</text>
      <text x="146" y="150" fill="#ffb030" font-size="18" font-weight="700">−</text>
      <text x="76" y="136" fill="#ffffff" font-size="20" font-weight="700" text-anchor="end">12 V</text>

      <!-- resistors -->
      <g fill="rgba(255,176,48,0.12)" stroke="#ffb030" stroke-width="3">
        <rect x="230" y="44" width="80" height="32" rx="3" />
        <rect x="400" y="44" width="80" height="32" rx="3" />
      </g>
      <g fill="#ffffff" font-size="18" font-weight="700" text-anchor="middle">
        <text x="270" y="30">R1 = 330 Ω</text>
        <text x="440" y="30">R2 = 470 Ω</text>
      </g>

      <!-- current arrow -->
      <line x1="320" y1="60" x2="388" y2="60" stroke="#ffb030" stroke-width="3" marker-end="url(#cd-arrow)" />
      <text x="354" y="100" fill="#ffb030" font-size="18" font-weight="700" text-anchor="middle">I = 15 mA</text>
      <text x="354" y="120" fill="#a9bccf" font-size="13" text-anchor="middle">same everywhere</text>

      <!-- voltage drops -->
      <g stroke="#3fd0f0" stroke-width="2" fill="none">
        <line x1="236" y1="160" x2="304" y2="160" marker-start="url(#cd-dim)" marker-end="url(#cd-dim)" />
        <line x1="406" y1="160" x2="474" y2="160" marker-start="url(#cd-dim)" marker-end="url(#cd-dim)" />
        <path d="M236 82 V160 M304 82 V160 M406 82 V160 M474 82 V160" stroke-dasharray="3 5" stroke-width="1.5" opacity=".6" />
      </g>
      <g fill="#3fd0f0" font-size="18" font-weight="700" text-anchor="middle">
        <text x="270" y="186">V1 = 4.95 V</text>
        <text x="440" y="186">V2 = 7.05 V</text>
      </g>
      <text x="355" y="222" fill="#a9bccf" font-size="14" text-anchor="middle">4.95 V + 7.05 V = 12 V</text>
    </svg>
    <figcaption>Fig. 1: The example circuit. The same current flows through both resistors, and the voltage drops add up to the supply voltage.</figcaption>
  </figure>
</template>
