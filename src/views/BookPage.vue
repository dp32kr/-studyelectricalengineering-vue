<script setup>
import { computed } from 'vue'
import { books, author } from '../data/books'
import NotFound from './NotFound.vue'
import CircuitDiagram from '../components/CircuitDiagram.vue'
import OhmTriangle from '../components/OhmTriangle.vue'
import ComponentSymbols from '../components/ComponentSymbols.vue'

const props = defineProps({ slug: { type: String, required: true } })
const book = computed(() => books.find((b) => b.slug === props.slug))
</script>

<template>
  <NotFound v-if="!book" />

  <main v-else>
    <nav class="sitenav" aria-label="Page sections">
      <RouterLink :to="{ hash: '#about' }">About</RouterLink>
      <RouterLink v-if="book.fundamentals" :to="{ hash: '#fundamentals' }">Fundamentals</RouterLink>
      <RouterLink v-if="book.fundamentals" :to="{ hash: '#components' }">Components</RouterLink>
      <RouterLink :to="{ hash: '#inside' }">Inside</RouterLink>
      <RouterLink :to="{ hash: '#author' }">Author</RouterLink>
      <RouterLink :to="{ hash: '#buy' }">Buy</RouterLink>
    </nav>

    <div class="wrap hero">
      <div>
        <p class="eyebrow">Circuits • Components • Calculations</p>
        <h1 class="display">{{ book.title }}</h1>
        <p class="subtitle">{{ book.subtitle }}</p>
        <p class="author">By {{ author.name }}</p>
        <a v-if="book.amazon" class="cta" :href="book.amazon" target="_blank" rel="noopener">Buy on Amazon &rarr;</a>
        <p v-if="book.amazon" class="cta-note">Available as a Kindle ebook on Amazon.</p>
      </div>
      <div class="cover">
        <img :src="book.cover" :alt="book.coverAlt" />
      </div>
    </div>

    <div class="wrap formulas" aria-hidden="true">
      <span v-for="f in book.formulas" :key="f">{{ f }}</span>
    </div>

    <section id="about" class="block">
      <div class="wrap">
        <p class="eyebrow">About the book</p>
        <p class="lead">{{ book.intro }}</p>
      </div>
    </section>

    <section v-if="book.fundamentals" id="fundamentals" class="block">
      <div class="wrap">
        <p class="eyebrow">Learn by example</p>
        <h2 class="display">The <span>fundamentals</span></h2>
        <div class="teaser-grid">
          <div class="card">
            <h3>The core ideas</h3>
            <ul>
              <li v-for="fact in book.fundamentals" :key="fact.label"><strong>{{ fact.label }}</strong> {{ fact.text }}</li>
            </ul>
            <OhmTriangle />
          </div>
          <div v-if="book.example" class="card example">
            <h3>{{ book.example.title }}</h3>
            <CircuitDiagram />
            <p>{{ book.example.question }}</p>
            <template v-for="(step, i) in book.example.steps" :key="i">
              <p v-if="step.heading"><strong>{{ step.heading }}</strong></p>
              <div class="formula">{{ step.formula }}</div>
            </template>
            <p class="result">{{ book.example.result }}</p>
          </div>
        </div>
      </div>
    </section>

    <section v-if="book.fundamentals" id="components" class="block">
      <div class="wrap">
        <p class="eyebrow">Read any schematic</p>
        <h2 class="display">Components and <span>their meaning</span></h2>
        <p class="lead">Every circuit is drawn with a handful of standard symbols. Learn these nine and you can read most schematics.</p>
        <ComponentSymbols />
      </div>
    </section>

    <section id="inside" class="block">
      <div class="wrap">
        <h2 class="display">What's <span>inside</span></h2>
        <ul class="topics">
          <li v-for="t in book.topics" :key="t">{{ t }}</li>
        </ul>
      </div>
    </section>

    <section class="block">
      <div class="wrap">
        <h2 class="display">Who it's <span>for</span></h2>
        <p class="lead">{{ book.audience }}</p>
        <p v-if="book.disclaimer" class="cta-note">{{ book.disclaimer }}</p>
      </div>
    </section>

    <section id="author" class="block">
      <div class="wrap author-box">
        <div class="avatar" aria-hidden="true">{{ author.initials }}</div>
        <div>
          <h3>{{ author.name }}</h3>
          <p>A trained engineer who writes to make electrical engineering approachable through worked, step-by-step examples.</p>
        </div>
      </div>
    </section>

    <section id="buy" class="final">
      <div class="wrap">
        <h2 class="display">Start with the <span>first circuit</span></h2>
        <p>Get the Kindle ebook and work through every example at your own pace.</p>
        <a v-if="book.amazon" class="cta" :href="book.amazon" target="_blank" rel="noopener">Buy on Amazon &rarr;</a>
      </div>
    </section>
  </main>
</template>
