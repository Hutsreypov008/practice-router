import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Points to src/router/index.js

const app = createApp(App)

app.use(router) // Tells Vue to use the Router instance

app.mount('#app')