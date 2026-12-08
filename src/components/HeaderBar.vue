<script setup lang="ts">

  const menuItem = [
    {name: "Dashboard", url: "/"},
    {name: "Transaction", url: "/transactions"},
    {name: "New Transactions", url: '/new-transactions'},
    {name: "login", url: '/login'}
  ]
</script>

<template>
    <header class=" flex items-center bg-neutral-900 p-5 text-white">
      <section>
          <h1 class="mb-1 text-2xl font-bold">Expense Tracker</h1>
          <p>Track where your money goes</p>
      </section>
      <section class=" flex items-center ml-auto space-x-2">
          <RouterLink v-for="menu in menuItem" :key="menu.name" :to="menu.url">{{ menu.name }}</RouterLink>
      </section>
  </header>
</template>