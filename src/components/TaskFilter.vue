[file name]: TaskFilter.vue
[file content begin]
<!-- TaskFilter.vue -->
<template>
  <div class="task-filter">
    <div class="filter-controls">
      <div class="filter-group">
        <label class="filter-label">
          <span class="filter-icon">🎯</span>
          优先级筛选
        </label>
        <div class="filter-buttons">
          <button
            v-for="option in priorityOptions"
            :key="option.value"
            :class="['filter-btn', { active: filterPriority === option.value }]"
            @click="setPriorityFilter(option.value)"
          >
            <PriorityBadge :priority="option.value" />
            {{ option.label }}
          </button>
          <button
            :class="['filter-btn', { active: !filterPriority }]"
            @click="setPriorityFilter('')"
          >
            全部
          </button>
        </div>
      </div>

      <div class="filter-group">
        <label class="filter-label">
          <span class="filter-icon">📊</span>
          状态筛选
        </label>
        <div class="filter-buttons">
          <button
            v-for="option in statusOptions"
            :key="option.value"
            :class="['filter-btn', { active: filterStatus === option.value }]"
            @click="setStatusFilter(option.value)"
          >
            <StatusBadge :status="option.value" size="small" />
            {{ option.label }}
          </button>
          <button
            :class="['filter-btn', { active: !filterStatus }]"
            @click="setStatusFilter('')"
          >
            全部
          </button>
        </div>
      </div>

      <div class="filter-actions">
        <button 
          @click="clearFilters" 
          class="clear-btn"
          :disabled="!hasActiveFilters"
        >
          <span class="clear-icon">🔄</span>
          清除筛选
        </button>
        
        <div class="active-filters" v-if="hasActiveFilters">
          <span class="filter-hint">当前筛选:</span>
          <span v-if="filterPriority" class="active-filter">
            {{ getPriorityLabel(filterPriority) }}
            <button @click="setPriorityFilter('')" class="remove-filter">×</button>
          </span>
          <span v-if="filterStatus" class="active-filter">
            {{ getStatusLabel(filterStatus) }}
            <button @click="setStatusFilter('')" class="remove-filter">×</button>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PriorityBadge from './PriorityBadge.vue'
import StatusBadge from './StatusBadge.vue'

const emit = defineEmits(['filter-change'])

const filterPriority = ref('')
const filterStatus = ref('')

const priorityOptions = [
  { value: 'high', label: '高优先级' },
  { value: 'medium', label: '中优先级' },
  { value: 'low', label: '低优先级' }
]

const statusOptions = [
  { value: 'todo', label: '待办' },
  { value: 'doing', label: '进行中' },
  { value: 'done', label: '已完成' }
]

const hasActiveFilters = computed(() => {
  return filterPriority.value || filterStatus.value
})

const getPriorityLabel = (priority) => {
  const map = { high: '高优先级', medium: '中优先级', low: '低优先级' }
  return map[priority] || priority
}

const getStatusLabel = (status) => {
  const map = { todo: '待办', doing: '进行中', done: '已完成' }
  return map[status] || status
}

const setPriorityFilter = (priority) => {
  filterPriority.value = priority
  emit('filter-change', { priority: filterPriority.value, status: filterStatus.value })
}

const setStatusFilter = (status) => {
  filterStatus.value = status
  emit('filter-change', { priority: filterPriority.value, status: filterStatus.value })
}

const clearFilters = () => {
  filterPriority.value = ''
  filterStatus.value = ''
  emit('filter-change', { priority: '', status: '' })
}
</script>

<style scoped>
.task-filter {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
}

.filter-controls {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.filter-group {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.filter-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-icon {
  font-size: 1rem;
}

.filter-buttons {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  padding: 0.5rem 1rem;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.filter-btn:hover {
  border-color: var(--primary-color);
  color: var(--text-primary);
}

.filter-btn.active {
  background: rgba(59, 130, 246, 0.1);
  border-color: var(--primary-color);
  color: var(--primary-color);
  font-weight: 500;
}

.filter-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.clear-btn {
  padding: 0.5rem 1rem;
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
}

.clear-btn:hover:not(:disabled) {
  background: var(--border-color);
  color: var(--text-primary);
}

.clear-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.clear-icon {
  font-size: 0.875rem;
}

.active-filters {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-hint {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.active-filter {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-color);
  border-radius: var(--radius-md);
  font-size: 0.75rem;
  font-weight: 500;
}

.remove-filter {
  width: 16px;
  height: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: none;
  border: none;
  color: inherit;
  font-size: 1rem;
  cursor: pointer;
  padding: 0;
  border-radius: 50%;
  transition: background-color 0.2s ease;
}

.remove-filter:hover {
  background-color: rgba(0, 0, 0, 0.1);
}

@media (max-width: 640px) {
  .filter-buttons {
    flex-direction: column;
  }
  
  .filter-actions {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .active-filters {
    justify-content: center;
  }
}
</style>
[file content end]