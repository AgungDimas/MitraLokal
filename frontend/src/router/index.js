import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authStore'

// ================= LAYOUTS =================
import AppLayout from '@/layouts/AppLayout.vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import AdminLayout from '@/layouts/AdminLayout.vue'

// ================= PAGES =================
import Login from '@/pages/login.vue'
import Register from '@/pages/register.vue'
import ProductPage from '@/pages/Product.vue'
import AdminDashboard from '@/pages/admin/DashboardAdmin.vue'
import AboutPage from '@/pages/About.vue'
import Contact from '@/pages/Contact.vue'
import CartPage from '@/pages/cart.vue'
import Profile from '@/pages/Profile.vue'
import CheckoutPage from '@/pages/Checkout.vue'


const routes = [
  // 2. RUTE USER (Home, Product, dll)
  {
  path: '/',
  component: AppLayout,
  children: [
    {
      path: '',
      name: 'Home',
      component: () => import('@/pages/Home.vue')

    },
    {
      path: 'product',
      name: 'ProductPage',
      component: ProductPage
    },
    {
      path: 'product/:id',
      name: 'ProductDetail',
      component: () => import('@/pages/ProductDetail.vue')
    },
    {
      path: 'about',
      name: 'AboutPage',
      component: AboutPage
    },
    {
      path: 'contact',
      name: 'Contact',
      component: Contact
    },
    {
      path: 'cart',
      name: 'Cart',
      component: CartPage
    },
    {
      path: 'checkout',
      name: 'Checkout',
      component: CheckoutPage
    },
    {
      path: 'profile',
      component: Profile,
      children: [
        {
          path: 'wishlist',
          name: 'Wishlist',
          component: () => import('@/pages/profile/Wishlist.vue')
        }
      ]
    }
  ]},

  // 1. RUTE AUTH (Login/Register)
  {
    path: '/',
    component: AuthLayout,
    children: [
      { path: 'login', name: 'Login', component: Login },
      { path: 'register', name: 'Register', component: Register }
    ]
  },



  // 3. RUTE ADMIN (Hanya bisa diakses role admin)
  {
    path: '/admin',
    component: AdminLayout,
    meta: { requiresAuth: true, role: 'admin' },
    children: [
      { path: '', name: 'AdminDashboard', component: AdminDashboard },
      {
        path: 'products',
        name: 'AdminProducts',
        component: () => import('@/pages/admin/AdminProducts.vue')
      },
      {
        path: 'users',
        name: 'AdminUsers',
        component: () => import('@/pages/admin/Users.vue')
      },
      {
        path: 'reports',
        name: 'AdminReports',
        component: () => import('@/pages/admin/Reports.vue')
      },
      {
        path: 'settings',
        name: 'AdminSettings',
        component: () => import('@/pages/admin/Settings.vue')
      }
    ]
  },

  // 4. NOT FOUND (404)
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

// ================= LOGIKA KEAMANAN (GUARD) =================
router.beforeEach(async (to, from, next) => {
  const auth = useAuthStore()

  // Pastikan data user sudah dimuat dari localStorage/Database
  if (!auth.user && localStorage.getItem('user')) {
    await auth.loadUser()
  }

  const isLoggedIn = auth.isLoggedIn
  const userRole = auth.user?.role

  // Proteksi Login
  if (to.matched.some(record => record.meta.requiresAuth)) {
    if (!isLoggedIn) {
      return next('/login')
    }

    // Proteksi Role Admin
    if (to.matched.some(record => record.meta.role === 'admin')) {
      if (userRole !== 'admin') {
        alert("Akses Ditolak! Anda bukan Admin.")
        return next('/home')
      }
    }
  }

  // Jika sudah login tapi mau ke Login page, tendang ke Home
  if (isLoggedIn && (to.name === 'Login' || to.name === 'Register')) {
    return next('/home')
  }

  next()
})

export default router
