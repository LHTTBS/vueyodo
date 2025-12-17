<!-- PriorityBadge.vue -->
<template>
  <span class="priority-badge" :class="`priority-${priority}`">
    <slot>
      {{ priorityText }}
    </slot>
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  priority: {
    type: String,
    required: true,
    validator: value => ['high', 'medium', 'low'].includes(value)
  }
})

const priorityText = computed(() => {
  const map = { high: '高', medium: '中', low: '低' }
  return map[props.priority]
})
</script>

<style scoped>
.priority-badge {
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.85em;
  color: white;
}
.priority-high { background-color: #f44336; }
.priority-medium { background-color: #ff9800; }
.priority-low { background-color: #4caf50; }
</style>