[file name]: TaskForm.vue
[file content begin]
<!-- TaskForm.vue -->
<template>
  <form @submit.prevent="onSubmit" class="task-form">
    <div class="form-grid">
      <div class="form-group full-width">
        <label for="title" class="form-label">
          任务标题 <span class="required">*</span>
        </label>
        <input
          v-model="task.title"
          id="title"
          type="text"
          placeholder="请输入任务标题"
          required
          class="form-input"
          maxlength="100"
        />
        <div class="char-count">{{ task.title.length }}/100</div>
      </div>

      <div class="form-group full-width">
        <label for="description" class="form-label">任务描述</label>
        <textarea
          v-model="task.description"
          id="description"
          placeholder="请输入任务详细描述（可选）"
          class="form-textarea"
          rows="3"
          maxlength="500"
        ></textarea>
        <div class="char-count">{{ task.description.length }}/500</div>
      </div>

      <div class="form-group">
        <label for="priority" class="form-label">优先级</label>
        <div class="priority-options">
          <button
            type="button"
            v-for="option in priorityOptions"
            :key="option.value"
            :class="['priority-option', { active: task.priority === option.value }]"
            @click="task.priority = option.value"
          >
            <span :class="['priority-dot', `priority-${option.value}`]"></span>
            {{ option.label }}
          </button>
        </div>
      </div>

      <div class="form-group">
        <label for="dueDate" class="form-label">截止时间</label>
        <input
          v-model="task.dueDate"
          id="dueDate"
          type="datetime-local"
          class="form-input datetime-input"
        />
        <div v-if="task.dueDate" class="date-preview">
          {{ formatDatePreview(task.dueDate) }}
        </div>
      </div>
    </div>

    <button type="submit" class="submit-btn" :disabled="!task.title.trim()">
      <span class="btn-icon">➕</span>
      添加任务
    </button>
  </form>
</template>

<script setup>
import { ref, computed } from 'vue'

const emit = defineEmits(['add-task'])

const task = ref({
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  dueDate: ''
})

const priorityOptions = [
  { value: 'high', label: '高优先级' },
  { value: 'medium', label: '中优先级' },
  { value: 'low', label: '低优先级' }
]

const formatDatePreview = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const now = new Date()
  const diffTime = date - now
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) return '已过期的时间'
  if (diffDays === 0) return '今天'
  if (diffDays === 1) return '明天'
  if (diffDays <= 7) return `${diffDays}天后`
  
  return date.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const onSubmit = () => {
  if (!task.value.title.trim()) return
  
  emit('add-task', {
    ...task.value,
    id: Date.now().toString(36) + Math.random().toString(36).substr(2),
    createdAt: new Date().toISOString(),
    status: 'todo'
  })
  
  // 重置表单
  task.value = { 
    title: '', 
    description: '', 
    priority: 'medium', 
    dueDate: '' 
  }
}
</script>

<style scoped>
.task-form {
  background: var(--bg-secondary);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-group.full-width {
  grid-column: 1 / -1;
}

.form-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
}

.required {
  color: var(--danger-color);
  margin-left: 0.25rem;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 0.625rem 0.875rem;
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  background: var(--bg-primary);
  color: var(--text-primary);
  font-size: 0.875rem;
  transition: all 0.2s ease;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-textarea {
  resize: vertical;
  min-height: 80px;
  line-height: 1.5;
}

.char-count {
  text-align: right;
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 0.25rem;
}

.priority-options {
  display: flex;
  gap: 0.5rem;
}

.priority-option {
  flex: 1;
  padding: 0.5rem 0.75rem;
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s ease;
}

.priority-option:hover {
  border-color: var(--primary-color);
}

.priority-option.active {
  background: var(--bg-primary);
  border-color: var(--primary-color);
  color: var(--text-primary);
  font-weight: 500;
}

.priority-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.priority-high { background-color: #ef4444; }
.priority-medium { background-color: #f59e0b; }
.priority-low { background-color: #10b981; }

.datetime-input {
  font-family: inherit;
}

.date-preview {
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: 0.25rem;
  padding: 0.25rem 0.5rem;
  background: var(--bg-tertiary);
  border-radius: var(--radius-sm);
}

.submit-btn {
  width: 100%;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
  color: white;
  border: none;
  border-radius: var(--radius-md);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.submit-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}

.submit-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn-icon {
  font-size: 1rem;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .priority-options {
    flex-direction: column;
  }
}
</style>
[file content end]