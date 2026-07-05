import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
// Импорт Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css'
// Импорт Bootstrap JS (опционально)
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

document.title = 'ZhigudiGarazh - Автосервис'
createApp(App).use(store).use(router).mount('#app')
