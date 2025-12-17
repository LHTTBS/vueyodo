<!-- StatusBadge.vue -->
<template>
  <span class="status-badge" :class="[`status-${status}`, size]">
    <span class="status-dot"></span>
    {{ statusText }}
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: {
    type: String,
    required: true,
    validator: value => ['todo', 'doing', 'done'].includes(value)
  },
  size: {
    type: String,
    default: 'medium',
    validator: value => ['small', 'medium', 'large'].includes(value)
  }
})

const statusText = computed(() => {
  const map = { 
    todo: '待办', 
    doing: '进行中', 
    done: '已完成' 
  }
  return map[props.status]
})
</script>

<style scoped>
.status-badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: 20px;
  font-weight: 500;
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  gap: 6px;
  transition: all 0.2s;
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

/* 尺寸变体 */
.status-badge.small {
  padding: 2px 8px;
  font-size: 11px;
}

.status-badge.medium {
  padding: 4px 12px;
  font-size: 12px;
}

.status-badge.large {
  padding: 6px 16px;
  font-size: 14px;
}

/* 状态颜色 */
.status-todo {
  background-color: rgba(100, 116, 139, 0.1);
  color: #64748b;
  border: 1px solid rgba(100, 116, 139, 0.2);
}

.status-todo .status-dot {
  background-color: #64748b;
}

.status-doing {
  background-color: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.status-doing .status-dot {
  background-color: #3b82f6;
}

.status-done {
  background-color: rgba(16, 185, 129, 0.1);
  color: #10b981;
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.status-done .status-dot {
  background-color: #10b981;
}
</style>