import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/home',
    component: () => import('@/Layout/index.vue'),
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/components/HelloWorld.vue')
      },
      {
        path: 'user',
        name: 'User',
        component: () => import('@/views/sys/user/index.vue'),
      }
  
    ]
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/login/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  
  if (to.path === '/login') {
    next()
  }else {
    const token = localStorage.getItem('token')
    if (token){
      next()
    } else {
      next('/login')
    }
  }
  
})

export default router
