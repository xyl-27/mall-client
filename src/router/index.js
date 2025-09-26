import Vue from 'vue'
import Router from 'vue-router'
import User from '@/components/User'
import Dept from '@/components/Dept'
import Category from '@/components/Category'
import Brand from '@/components/Brand'
import GoodsAttr from '@/components/GoodsAttr'
import AttrGroup from '@/components/AttrGroup'
import SaleAttr from '@/components/SaleAttr'
import Login from '@/components/login.vue'
/*
import PublishPage from '@/components/PublishPage'
*/

Vue.use(Router)

const router = new Router({
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: Login,
      meta: {
        requiresAuth: false
      }
    },
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/User',
      name: 'User',
      component: User,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/dept',
      name: 'dept',
      component: Dept,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/Brand',
      name: 'Brand',
      component: Brand,
      meta: {
        requiresAuth: true
      }
    },  
    {
      path: '/category',
      name: 'category',
      component: Category,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/GoodsAttr',
      name: 'GoodsAttr',
      component: GoodsAttr,
      meta: {
        requiresAuth: true
      }
    },
    {
      path: '/saleAttr',
      name: 'saleAttr',
      component: SaleAttr,
      meta: {
        requiresAuth: true
      }
    },  
    {
      path: '/attrGroup',
      name: 'attrGroup',
      component: AttrGroup,
      meta: {
        requiresAuth: true
      }
    },  
    /*
    {
      path: '/publishPage',
      name: 'PublishPage',
      component: PublishPage,
      meta: {
        requiresAuth: true
      }
    }, 
    */
    // 404页面
    {
      path: '*',
      redirect: '/login'
    }
  ]
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 检查路由是否需要认证
  if (to.meta.requiresAuth) {
    // 检查用户是否已登录
    const userInfo = sessionStorage.getItem('userInfo')
    if (userInfo) {
      next()
    } else {
      // 用户未登录，跳转到登录页面
      next('/login')
    }
  } else {
    // 不需要认证的路由直接放行
    next()
  }
})

export default router
