import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import './asset/main.css'
import vue3GoogleLogin from 'vue3-google-login'


// Flowbite
import 'flowbite'

// AOS
import AOS from 'aos'
import 'aos/dist/aos.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)

createApp(App)
  .use(router)
  .use(vue3GoogleLogin, {
    clientId: '732436639580-3h9sfoa02mlgkr7gaos9r6b3vpopoot2.apps.googleusercontent.com'
  })
  
app.mount('#app')

// ✅ Inisialisasi AOS
AOS.init({
  duration: 900,       // durasi animasi
  easing: 'ease-in-out',
  once: false,          // animasikan berulang kali saat scroll
  mirror: true,      // jangan animasikan saat scroll ke atas
  offset: 80,
})
