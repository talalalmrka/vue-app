import draggable from 'vuedraggable'
import {
    InspectorItem,
    InspectorDraggable,
    Nav,
    IconText
} from '@/components'
import FadgramVue from 'fadgram-vue'
// import eruda from 'eruda'
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
const app = createApp(App)
app.use(FadgramVue)
app.component('draggable', draggable)
app.component('Nav', Nav)
app.component('InspectorItem', InspectorItem)
app.component('InspectorDraggable', InspectorDraggable)
app.component('IconText', IconText)
app.mount('#app')

