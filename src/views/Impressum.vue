<script setup>
const address = 'Dipl.-Ing. Davut Poyraz<br>Oststr. 78<br>40210 Düsseldorf<br>Deutschland'
</script>

<template>
  <main class="wrap prose">
    <h1 class="display">Impressum</h1>
    <p>Angaben gemäß § 5 DDG</p>
    <p v-html="address"></p>
    <p>E-Mail: <a href="mailto:davutpoyraz@gmail.com">davutpoyraz@gmail.com</a></p>

    <h2>Verantwortlich für den Inhalt</h2>
    <p v-html="address"></p>

    <h2>Haftungsausschluss</h2>
    <p>Die Inhalte dieser Seite wurden mit Sorgfalt erstellt. Für deren Richtigkeit, Vollständigkeit und Aktualität übernehmen wir keine Gewähr.</p>

    <p><RouterLink to="/">Zurück zur Startseite</RouterLink></p>
  </main>
</template>
