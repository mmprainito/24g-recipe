<template>
  <div id="app" :class="responsiveClass">
    <div class="background"></div>

    <header class="header">
      <img
        src="https://assets.24g.com/public/2022-frontend-test-project/24g_logo.svg"
        alt="24G Logo"
        class="logo"
      />
      <h1 class="headers">Welcome Holiday Text</h1>
      <p class="body-copy-large intro-text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec
        odio. Praesent libero. Sed cursus ante dapibus diam.
      </p>
    </header>

    <section class="drinks-grid">
      <DrinkCard
        v-for="drink in drinks"
        :key="drink.id"
        :drink="drink"
        @openModal="openModal"
      />
    </section>

    <transition name="fade">
      <RecipeModal
        v-if="selectedDrink"
        :drink="selectedDrink"
        @close="selectedDrink = null"
      />
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import DrinkCard from './components/DrinkCard.vue'
import RecipeModal from './components/RecipeModal.vue'

const drinks = ref([])
const selectedDrink = ref(null)

const openModal = (drink) => {
  selectedDrink.value = drink
}

const windowWidth = ref(window.innerWidth)

const updateWidth = () => {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', updateWidth)
})

onUnmounted(() => {
  window.removeEventListener('resize', updateWidth)
})

onMounted(async () => {
  try {
    const res = await fetch('http://localhost:3000/api/drinks')
    const data = await res.json()
    console.log('Fetched data:', data) // sanity check

    // Normalize drinks to ensure images.front and images.back exist
    drinks.value = data.drinks.map(drink => {
      return {
        ...drink,
        images: drink.images || { front: drink.front, back: drink.back }
      }
    })
  } catch (err) {
    console.error(err)
  }
})

const responsiveClass = computed(() => {
  if (window.innerWidth < 768) return 'mobile'
  if (window.innerWidth < 1200) return 'tablet'
  return 'desktop'
})
</script>
