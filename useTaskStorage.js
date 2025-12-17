// useTaskStorage.js
import { ref, watchEffect } from 'vue'

export function useTaskStorage(key = 'tasks') {
  // 尝试从本地存储读取数据，若没有则初始化为空数组
  const data = ref(JSON.parse(localStorage.getItem(key)) || [])

  // 监听 data 的变化，自动同步到 localStorage
  watchEffect(() => {
    localStorage.setItem(key, JSON.stringify(data.value))
  })

  // 返回响应式数据引用
  return { data }
}