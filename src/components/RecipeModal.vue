<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal">
      <button class="close" @click="$emit('close')">
        <img
          src="https://assets.24g.com/public/2022-frontend-test-project/exit_icon.svg"
          alt="Close"
        />
      </button>

      <h2 class="subheaders">{{ drink.name }}</h2>
      <p class="subline">Glassware: {{ drink.glassware }}</p>

      <h3 class="subheaders">Ingredients</h3>
      <ul>
        <li v-for="(item, index) in drink.ingredients" :key="index">
          {{ item }}
        </li>
      </ul>

      <h3 class="subheaders">Steps</h3>
      <ol>
        <li v-for="(step, index) in drink.steps" :key="index">{{ step }}</li>
      </ol>

      <p class="body-copy-small">
        <strong>Mocktail:</strong> {{ drink.mocktail }}
      </p>
    </div>
  </div>
</template>

<script setup>
defineProps({ drink: Object })
</script>