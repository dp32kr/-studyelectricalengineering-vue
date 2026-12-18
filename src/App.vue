<script setup>
import { author } from './data/books'
</script>

<template>
  <header class="top">
    <div class="wrap">
      <RouterLink class="brand" to="/"></RouterLink>
    </div>
  </header>

  <RouterView />

  <footer class="foot">
    <div class="wrap">
      <p>&copy; 2026 {{ author.name }}. All rights reserved.</p>
      <p><RouterLink to="/impressum">Impressum</RouterLink></p>
    </div>
  </footer>
</template>
