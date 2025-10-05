import { createRouter, createWebHistory, RouteRecordRaw } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const routes: Array<RouteRecordRaw> = [
  // Public
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/views/index.vue') },
      { path: 'shop', component: () => import('@/views/shop/index.vue') },
      { path: 'shop/:slug', component: () => import('@/views/shop/[slug].vue') },
      { path: 'collections/:slug', component: () => import('@/views/collections/[slug].vue') },
      { path: 'search', component: () => import('@/views/search.vue') },
      { path: 'about', component: () => import('@/views/about.vue') },
      { path: 'contact', component: () => import('@/views/contact.vue') },
      { path: 'policy/privacy', component: () => import('@/views/policy/privacy.vue') },
      { path: 'policy/terms', component: () => import('@/views/policy/terms.vue') }
    ]
  },

  // Cart + Checkout
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: 'cart', component: () => import('@/views/cart.vue') },
      { path: 'checkout', component: () => import('@/views/checkout.vue'), meta: { requiresAuth: true } },
      { path: 'order/success', component: () => import('@/views/order/success.vue') }
    ]
  },

  // Auth
  {
    path: '/auth',
    component: () => import('@/layouts/AuthLayout.vue'),
    children: [
      { path: 'login', component: () => import('@/views/auth/login.vue'), meta: { guestOnly: true } },
      { path: 'register', component: () => import('@/views/auth/register.vue'), meta: { guestOnly: true } },
      { path: 'forgot-password', component: () => import('@/views/auth/forgot-password.vue'), meta: { guestOnly: true } }
    ]
  },

  // Account
  {
    path: '/account',
    component: () => import('@/layouts/AccountLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: '', component: () => import('@/views/account/index.vue') },
      { path: 'orders', component: () => import('@/views/account/orders/index.vue') },
      { path: 'orders/:id', component: () => import('@/views/account/orders/[id].vue') },
      { path: 'profile', component: () => import('@/views/account/profile.vue') },
      { path: 'addresses', component: () => import('@/views/account/addresses.vue') },
      { path: 'wishlist', component: () => import('@/views/account/wishlist.vue') }
    ]
  },

  // Admin
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true, adminOnly: true },
    children: [
      { path: '', component: () => import('@/views/admin/index.vue') },
      { path: 'products', component: () => import('@/views/admin/products.vue') },
      { path: 'orders', component: () => import('@/views/admin/orders.vue') },
      { path: 'users', component: () => import('@/views/admin/users.vue') },
      { path: 'settings', component: () => import('@/views/admin/settings.vue') }
    ]
  },

  // 404 fallback
  {
    path: '/:pathMatch(.*)*',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('@/views/NotFound.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// --- Navigation Guards ---
router.beforeEach((to, _, next) => {
  const { isAuthenticated, user } = useAuth()

  if (to.meta.requiresAuth && !isAuthenticated()) {
    return next('/auth/login')
  }

  if (to.meta.guestOnly && isAuthenticated()) {
    return next('/')
  }

  if (to.meta.adminOnly && user.value?.role !== 'admin') {
    return next('/')
  }

  next()
})

router.afterEach((to) => {
  document.title = (to.meta.title as string) || 'Lyvra — Shop Elegant'
})

export default router
