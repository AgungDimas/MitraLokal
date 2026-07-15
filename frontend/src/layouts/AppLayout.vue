<script setup>
import Navbar from '@/components/Navbar.vue'
import Footer from '@/components/footer.vue'
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import AOS from 'aos'

onMounted(() => {
  // Safe import Flowbite (cek dulu apakah function-nya ada)
  import('flowbite').then((fb) => {
    if (fb.initDropdowns) fb.initDropdowns()
  })
})

const route = useRoute()

watch(
  () => route.path,
  () => {
    setTimeout(() => {
      AOS.refresh()
    }, 200)
  }
)

watch(route, () => {
  import('flowbite').then((fb) => {
    if (fb.initDropdowns) fb.initDropdowns()
  })
})
</script>

<template>
  <div>
    <Navbar />

    <!-- Tempat render halaman -->
    <main class="min-h-screen">
      <router-view />
    </main>

    <Footer />
  </div>
</template>

<style scoped>
main {
  padding-top: 4rem;
}

@media (min-width: 768px) {
  main {
    padding-top: 5rem;
  }
}
</style>
