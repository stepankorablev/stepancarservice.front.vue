import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AuthView from '@/views/AuthView.vue'
import store from '../store'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {
      auth: false,
      securedFromAuthed: false
    }
  },
  {
    path: '/panel',
    name: 'panel',
    component: () => import(/* webpackChunkName: "about" */ '../views/PanelView.vue'),
    meta: {
      auth: true,
      securedFromAuthed: false
    }
  },
  {
    path: '/auth',
    name: 'auth',
    component: AuthView,
    meta: {
      auth: false,
      securedFromAuthed: true
    }
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

router.beforeEach((to, from, next) => {
  const requireAuth = to.meta.auth
  const securedFromAuthed = to.meta.securedFromAuthed
  if (requireAuth && store.getters['auth/isAuthed']) {
    next()
  } else if (requireAuth && !store.getters['auth/isAuthed']) {
    next('/auth?message=auth')
  } else if (!requireAuth && store.getters['auth/isAuthed'] && securedFromAuthed) {
    next('/')
  } else {
    next()
  }
})

export default router
