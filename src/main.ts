import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { setupElementPlus } from './plugins/element-plus'

const app = createApp(App)

setupElementPlus(app)
app.use(router)

app.mount('#app')
