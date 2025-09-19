<script setup lang="ts">
import { RouterLink } from 'vue-router';
import type { ButtonProps } from './UIButton.types';

const { as = 'button', variant = 'filled', color = 'blue' } = defineProps<ButtonProps>();

const component = as === 'button' ? 'button' : RouterLink;
</script>

<template>
  <component :is="component" :class="['button', `button_${variant}_${color}`]" v-bind="$attrs">
    <slot />
  </component>
</template>

<style scoped>
.button {
  font: inherit;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 12px;
  border-radius: 8px;
  border: 1px solid transparent;
  font-size: 1rem;
  cursor: pointer;
  text-decoration: none;
  transition: all 0.2s ease-in-out;
}

.button_filled_blue {
  background-color: var(--color-blue-1);
  color: white;

  &:hover {
    background-color: var(--color-blue-2);
  }
}

.button_filled_red {
  background-color: #ff4d4d;
  color: white;

  &:hover {
    background-color: #d14040;
  }
}

.button:disabled {
  background-color: #cccccc;
  cursor: not-allowed;
}
</style>
