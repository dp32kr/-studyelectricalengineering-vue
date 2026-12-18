import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import BookPage from './views/BookPage.vue'
import Impressum from './views/Impressum.vue'

export default createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: Home },
    { path: '/books/:slug', name: 'book', component: BookPage, props: true },
    { path: '/impressum', name: 'impressum', component: Impressum },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: (to) => (to.hash ? { el: to.hash, behavior: 'smooth' } : { top: 0 }),
})
