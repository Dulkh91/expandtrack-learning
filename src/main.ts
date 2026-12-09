import { createApp } from 'vue'
import '@/assets/main.css'
import App from './App.vue'
import router from '@/route/index.ts'
import { createPinia } from 'pinia'

const app =  createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')
