import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { Quasar } from 'quasar'
import quasarLang from 'quasar/lang/ru'
// Import icon libraries
import '@quasar/extras/material-icons/material-icons.css'

// Import Quasar css
import 'quasar/src/css/index.sass'
createApp(App).use(Quasar, {
    plugins: {}, // import Quasar plugins and add here
    lang: quasarLang,
}).mount('#app')

