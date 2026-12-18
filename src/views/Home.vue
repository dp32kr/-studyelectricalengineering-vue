<script setup>
import { books, teaserFacts, teaserExample } from '../data/books'
</script>

<template>
  <nav class="sitenav" aria-label="Page sections">
    <RouterLink :to="{ hash: '#books' }">Books</RouterLink>
    <RouterLink :to="{ hash: '#teaser' }">Preview</RouterLink>
    <RouterLink to="/impressum">Impressum</RouterLink>
  </nav>

  <main class="wrap">
    <h1 class="display">Books on <span>electrical engineering</span></h1>
    <p class="lead">Step-by-step explanations and worked examples for students, apprentices, makers and technicians.</p>

    <div class="books" id="books">
      <RouterLink v-for="book in books" :key="book.slug" class="book" :to="`/books/${book.slug}`">
        <img :src="book.cover" :alt="book.coverAlt" />
        <h2>{{ book.title }}</h2>
        <p>{{ book.subtitle }}</p>
        <span class="more">View book &rarr;</span>
      </RouterLink>
    </div>

    <section class="teaser" id="teaser">
      <p class="eyebrow">A taste of the book</p>
      <h2 class="display">The basics, <span>then the math</span></h2>
      <p class="lead">Every formula comes with a real example. Here are the core ideas, and one calculation from the book.</p>

      <div class="teaser-grid">
        <div class="card">
          <h3>Fundamentals you'll use everywhere</h3>
          <ul>
            <li v-for="fact in teaserFacts" :key="fact.label"><strong>{{ fact.label }}</strong> {{ fact.text }}</li>
          </ul>
        </div>

        <div class="card example">
          <h3>{{ teaserExample.title }}</h3>
          <p>{{ teaserExample.question }}</p>
          <template v-for="step in teaserExample.steps" :key="step.heading">
            <p><strong>{{ step.heading }}</strong></p>
            <div class="formula">{{ step.formula }}</div>
          </template>
          <p class="result">{{ teaserExample.result }}</p>
          <RouterLink class="more-link" :to="`/books/${teaserExample.bookSlug}#inside`">See more examples in the book &rarr;</RouterLink>
        </div>
      </div>
    </section>
  </main>
</template>
