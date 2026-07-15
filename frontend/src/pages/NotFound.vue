<template>
  <div class="min-h-screen flex flex-col">

    <!-- CONTENT -->
    <main class="flex-1 flex flex-col items-center justify-center text-center px-4">
      <h1 class="text-9xl font-extrabold text-gray-900">404</h1>
      <h2 class="text-4xl font-semibold mt-4">Not Found</h2>
      <p class="text-1xl text-gray-500 mt-2">
        Your visited page not found. You may go home page.
      </p>

      <router-link
        to="/"
        class="mt-6 px-6 py-3 bg-blue-900 text-white text-base font-semibold rounded-md hover:bg-indigo-900 transition hover:text-white"
      >
        Back to home page
      </router-link>
    </main>

  </div>
</template>
