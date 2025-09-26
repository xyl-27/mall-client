import Vue from 'vue'
import App from './App'
import router from './router'

import axios from 'axios'

import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

Vue.use(ElementUI)
Vue.prototype.$http = axios

// 启用Vue的devtools调试模式
Vue.config.devtools = true
Vue.config.productionTip = false

// 添加全局错误处理
Vue.config.errorHandler = function (err, vm, info) {
  console.error('全局错误:', err)
  console.error('错误信息:', info)
}

// 添加全局警告处理
Vue.config.warnHandler = function (msg, vm, trace) {
  console.warn('全局警告:', msg)
  console.warn('警告跟踪:', trace)
}

console.log('Vue应用程序已启动，devtools已启用，请使用浏览器开发者工具进行调试')

new Vue({
  el: '#app',
  router,
  components: { App },
  template: '<App/>'
})