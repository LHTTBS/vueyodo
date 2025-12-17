[file name]: TaskList.vue
[file content begin]
<!-- TaskList.vue -->
<template>
  <div class="task-list">
    <div v-for="task in tasks" :key="task.id" class="task-card">
      <div class="task-card-header">
        <div class="task-title-section">
          <h3 class="task-title">{{ task.title }}</h3>
          <div class="task-meta">
            <span class="task-date">
              📅 {{ formatDate(task.dueDate) }}
            </span>
            <span class="task-status">
              <StatusBadge :status="task.status" size="small" />
            </span>
          </div>
        </div>
        <div class="task-priority">
          <PriorityBadge :priority="task.priority" />
        </div>
      </div>
      
      <div v-if="task.description" class="task-description">
        {{ task.description }}
      </div>
      
      <div class="task-card-footer">
        <div class="task-created">
          <span class="created-label">创建时间:</span>
          <span class="created-value">{{ formatDateTime(task.createdAt) }}</span>
        </div>
        
        <div class="task-actions">
          <button 
            v-if="task.status === 'todo'" 
            @click="$emit('update-status', task.id, 'doing')" 
            class="action-btn start-btn"
          >
            <span>▶️</span> 开始
          </button>
          <button 
            v-if="task.status === 'doing'" 
            @click="$emit('update-status', task.id, 'done')" 
            class="action-btn complete-btn"
          >
            <span>✅</span> 完成
          </button>
          <button 
            @click="$emit('delete-task', task.id)" 
            class="action-btn delete-btn"
          >
            <span>🗑️</span> 删除
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import PriorityBadge from './PriorityBadge.vue'
import StatusBadge from './StatusBadge.vue'

defineProps({
  tasks: {
    type: Array,
    required: true
  }
})

defineEmits(['update-status', 'delete-task'])

const formatDate = (dateString) => {
  if (!dateString) return '未设置截止日期'
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = date - now
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) return '已过期'
  if (diffDays === 0) return '今天截止'
  if (diffDays === 1) return '明天截止'
  if (diffDays <= 7) return `${diffDays}天后截止`
  
  return date.toLocaleDateString('zh-CN', {
    month: 'short',
    day: 'numeric'
  })
}

const formatDateTime = (dateString) => {
  if (!dateString) return '未知'
  return new Date(dateString).toLocaleString('zh-CN', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}
</script>

<style scoped>
.task-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.task-card {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.25rem;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;
}

.task-card:hover {
  border-color: var(--primary-color);
  box-shadow: var(--shadow-md);
}

.task-card::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 4px;
  background: linear-gradient(to bottom, transparent, transparent);
  transition: background 0.3s ease;
}

.task-card:hover::before {
  background: linear-gradient(to bottom, var(--primary-color), var(--primary-dark));
}

.task-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  gap: 1rem;
}

.task-title-section {
  flex: 1;
}

.task-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.task-meta {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.task-date {
  font-size: 0.875rem;
  color: var(--text-secondary);
  display: flex;
  align-items: center;
  gap: 0.25rem;
}

.task-status {
  display: inline-flex;
  align-items: center;
}

.task-description {
  color: var(--text-secondary);
  font-size: 0.875rem;
  line-height: 1.6;
  margin-bottom: 1rem;
  padding: 0.75rem;
  background: var(--bg-tertiary);
  border-radius: var(--radius-md);
  border-left: 3px solid var(--border-color);
}

.task-card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid var(--border-color);
}

.task-created {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.created-label {
  opacity: 0.7;
  margin-right: 0.25rem;
}

.created-value {
  font-weight: 500;
}

.task-actions {
  display: flex;
  gap: 0.5rem;
}

.action-btn {
  padding: 0.375rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 500;
  border-radius: var(--radius-md);
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  transition: all 0.2s ease;
}

.start-btn {
  background: rgba(59, 130, 246, 0.1);
  color: var(--primary-color);
  border: 1px solid rgba(59, 130, 246, 0.2);
}

.start-btn:hover {
  background: rgba(59, 130, 246, 0.2);
}

.complete-btn {
  background: rgba(16, 185, 129, 0.1);
  color: var(--success-color);
  border: 1px solid rgba(16, 185, 129, 0.2);
}

.complete-btn:hover {
  background: rgba(16, 185, 129, 0.2);
}

.delete-btn {
  background: rgba(239, 68, 68, 0.1);
  color: var(--danger-color);
  border: 1px solid rgba(239, 68, 68, 0.2);
}

.delete-btn:hover {
  background: rgba(239, 68, 68, 0.2);
}

@media (max-width: 640px) {
  .task-card-header {
    flex-direction: column;
    gap: 0.75rem;
  }
  
  .task-card-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }
  
  .task-actions {
    justify-content: flex-end;
  }
}
</style>
[file content end]