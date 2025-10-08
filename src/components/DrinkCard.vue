<template>
  <div
    class="drink-card"
    @click="$emit('openModal', drink)"
    @mouseenter="hover = true"
    @mouseleave="hover = false"
  >
    <div class="card-inner" :class="{ 'is-hovered': hover }">
      <img
        class="card-front"
        :src="drink?.images?.front"
        :alt="drink?.name || 'Drink Front'"
      />
      <img
        class="card-back"
        :src="drink?.images?.back"
        :alt="drink?.name || 'Drink Back'"
      />
    </div>
    <h2 class="subheaders">{{ drink?.name || '' }}</h2>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  drink: {
    type: Object,
    required: true,
  },
})

const hover = ref(false)
</script>