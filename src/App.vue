[file name]: App.vue
[file content begin]
<!-- App.vue -->
<template>
  <div id="app" class="container">
    <!-- 头部 -->
    <header class="header">
      <h1>Vue 3 任务管理器</h1>
      <p class="subtitle">高效管理你的日常任务，提升工作效率</p>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 统计卡片 -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-content">
            <span class="stat-label">总任务</span>
            <span class="stat-value">{{ totalTasks }}</span>
          </div>
          <div class="stat-icon">📋</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-content">
            <span class="stat-label">高优先级</span>
            <span class="stat-value">{{ highPriorityTasks.length }}</span>
          </div>
          <div class="stat-icon">🔥</div>
        </div>
        
        <div class="stat-card">
          <div class="stat-content">
            <span class="stat-label">待办任务</span>
            <span class="stat-value">{{ pendingTasks }}</span>
          </div>
          <div class="stat-icon">⏳</div>
        </div>
      </div>

      <!-- 创建任务卡片 -->
      <div class="section-card">
        <div class="section-header">
          <h2>创建新任务</h2>
          <span class="section-badge">添加模块</span>
        </div>
        <TaskForm @add-task="handleAddTask" />
      </div>

      <!-- 筛选卡片 -->
      <div class="section-card">
        <div class="section-header">
          <h2>筛选任务</h2>
          <span class="section-badge">查询模块</span>
        </div>
        <TaskFilter @filter-change="handleFilterChange" />
      </div>

      <!-- 任务列表 -->
      <div class="section-card">
        <div class="section-header">
          <h2>任务列表</h2>
          <span class="section-badge">显示模块</span>
        </div>
        
        <div class="task-list-info">
          <p class="task-count">找到 {{ filteredTasks.length }} 个任务</p>
          <div class="active-filters">
            <span v-if="filters.priority" class="filter-tag">
              优先级: {{ getPriorityText(filters.priority) }}
            </span>
            <span v-if="filters.status" class="filter-tag">
              状态: {{ getStatusText(filters.status) }}
            </span>
          </div>
        </div>
        
        <TaskList 
          :tasks="filteredTasks" 
          @update-status="handleUpdateStatus"
          @delete-task="handleDeleteTask"
        />
        
        <div v-if="filteredTasks.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <h3>暂无任务</h3>
          <p>当前筛选条件下没有找到任务，请尝试调整筛选条件</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue'
import TaskForm from './components/TaskForm.vue'
import TaskList from './components/TaskList.vue'
import TaskFilter from './components/TaskFilter.vue'
import { useTaskStorage } from '../useTaskStorage.js'

// 使用自定义组合式函数管理存储
const { data: storedTasks } = useTaskStorage()

// 响应式任务列表
const tasks = reactive(storedTasks.value || [])

// 筛选条件
const filters = ref({
  priority: '',
  status: ''
})

// 计算属性
const totalTasks = computed(() => tasks.length)
const highPriorityTasks = computed(() => tasks.filter(task => task.priority === 'high'))
const pendingTasks = computed(() => tasks.filter(task => task.status !== 'done').length)

const filteredTasks = computed(() => {
  return tasks.filter(task => {
    const matchesPriority = !filters.value.priority || task.priority === filters.value.priority
    const matchesStatus = !filters.value.status || task.status === filters.value.status
    return matchesPriority && matchesStatus
  })
})

// 辅助函数
const getPriorityText = (priority) => {
  const map = { high: '高', medium: '中', low: '低' }
  return map[priority] || priority
}

const getStatusText = (status) => {
  const map = { todo: '待办', doing: '进行中', done: '已完成' }
  return map[status] || status
}

// 方法
const handleAddTask = (newTask) => {
  tasks.push(newTask)
}

const handleUpdateStatus = (taskId, newStatus) => {
  const task = tasks.find(t => t.id === taskId)
  if (task) {
    task.status = newStatus
    task.updatedAt = new Date().toISOString()
  }
}

const handleDeleteTask = (taskId) => {
  const index = tasks.findIndex(t => t.id === taskId)
  if (index !== -1) {
    tasks.splice(index, 1)
  }
}

const handleFilterChange = (newFilters) => {
  if (typeof newFilters === 'string') {
    filters.value.priority = newFilters
  } else {
    filters.value = { ...filters.value, ...newFilters }
  }
}

// 通知逻辑
const checkDueDates = () => {
  const now = new Date()
  const oneDayMs = 24 * 60 * 60 * 1000
  
  tasks.forEach(task => {
    if (task.dueDate && task.status !== 'done') {
      const dueDate = new Date(task.dueDate)
      const timeDiff = dueDate - now
      
      if (timeDiff > 0 && timeDiff <= oneDayMs) {
        if (Notification.permission === 'granted') {
          new Notification('任务即将到期', {
            body: `任务"${task.title}"将在24小时内截止`,
            icon: '/favicon.ico'
          })
        }
      }
    }
  })
}

// 请求通知权限并设置检查
onMounted(() => {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission()
  }
  
  // 每小时检查一次截止日期
  setInterval(checkDueDates, 60 * 60 * 1000)
  checkDueDates() // 立即检查一次
})

// 监听任务变化，深度监听确保捕捉所有更新
watch(() => [...tasks], (newTasks) => {
  // 同步到存储函数管理的响应式数据
  storedTasks.value = newTasks
}, { deep: true })
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem;
}

.header {
  text-align: center;
  margin-bottom: 3rem;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 1.125rem;
  margin-top: 0.5rem;
}

.main-content {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1rem;
}

.stat-card {
  background: linear-gradient(135deg, var(--bg-primary), var(--bg-secondary));
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: all 0.3s ease;
}

.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-lg);
}

.stat-content {
  display: flex;
  flex-direction: column;
}

.stat-label {
  font-size: 0.875rem;
  color: var(--text-secondary);
  margin-bottom: 0.5rem;
}

.stat-value {
  font-size: 2rem;
  font-weight: 700;
  color: var(--text-primary);
}

.stat-icon {
  font-size: 2rem;
  opacity: 0.7;
}

.section-card {
  background: var(--bg-primary);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  padding: 1.5rem;
  box-shadow: var(--shadow-md);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border-color);
}

.section-badge {
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-md);
  font-size: 0.75rem;
  font-weight: 500;
}

.task-list-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.task-count {
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.active-filters {
  display: flex;
  gap: 0.5rem;
}

.filter-tag {
  background: var(--bg-tertiary);
  color: var(--text-secondary);
  padding: 0.25rem 0.75rem;
  border-radius: var(--radius-md);
  font-size: 0.75rem;
}

.empty-state {
  text-align: center;
  padding: 3rem 2rem;
}

.empty-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
  opacity: 0.5;
}

.empty-state h3 {
  margin-bottom: 0.5rem;
  color: var(--text-primary);
}

.empty-state p {
  color: var(--text-secondary);
  margin: 0;
}
</style>
[file content end]