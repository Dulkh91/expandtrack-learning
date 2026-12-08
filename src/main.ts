import { createApp } from 'vue'
import '@/assets/main.css'
import App from './App.vue'
import router from '@/route/index.ts'

const app =  createApp(App)
app.use(router)
app.mount('#app')
