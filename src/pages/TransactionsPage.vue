
<script setup lang="ts">
import { useTransactionsStore } from '@/stores/transactions';
import { storeToRefs } from 'pinia';
import { computed, onMounted, ref } from 'vue';
const store = useTransactionsStore()
const {items: transactions} = storeToRefs(store)
const {load ,remove} = store

onMounted( async()=> await load())

const handleRemove = (id: number | string)=>{
    remove(id)
}

const search = ref('')
const selectedType = ref('all')
const selectedCategory = ref('all')

// Set category from DB to put Category UI
const categories = computed(() =>
  [...new Set(transactions.value.map(tx => tx.category.trim().toLowerCase()))]
)

const filteredTransactions = computed(() => {
  const query = search.value.trim().toLowerCase()

  return transactions.value.filter(tx =>
    (selectedType.value === 'all' || tx.type === selectedType.value) &&
    (selectedCategory.value === 'all' || tx.category.trim().toLowerCase() === selectedCategory.value) &&
    (!query || tx.note.toLowerCase().includes(query))
  )
})


</script>


<template>
  <section>
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 class="text-2xl font-bold">All transactions</h2>
      <RouterLink to="/transactions/new" class="bg-neutral-900 px-3 py-2 text-sm font-semibold text-white">
        + Add transaction
      </RouterLink>
    </div>

    <div class="mb-4 flex flex-col gap-3 sm:flex-row">
      <div class="flex flex-1 flex-col gap-1">
        <label for="search" class="font-semibold">Search</label>
        <input id="search" v-model="search" type="search" placeholder="Search by note"
          class="border-2 border-black bg-white p-2" />
      </div>

      <div class="flex flex-col gap-1">
        <label for="type" class="font-semibold">Type</label>
        <select id="type" v-model="selectedType" class="border-2 border-black bg-white p-2">
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div class="flex flex-col gap-1">
        <label for="category" class="font-semibold">Category</label>
        <select id="category" v-model="selectedCategory" class="border-2 border-black bg-white p-2">
          <option value="all">All</option>
          <option v-for="category in categories" :key="category" :value="category">
            {{ category.charAt(0).toUpperCase() + category.slice(1) }}
          </option>
        </select>
      </div>
    </div>

    <ul v-if="filteredTransactions.length">
      <li v-for="tx in filteredTransactions" :key="tx.id" class="mb-2 flex items-center justify-between gap-3 border-2 border-black bg-white px-4 py-3">
        <span class="flex-1 font-semibold">{{ tx.note }}</span>
        <span class="text-sm text-neutral-600">{{ tx.category }}</span>
        <span class="text-sm text-neutral-600">{{ tx.type }}</span>
        <span class="font-bold text-green-700">{{ tx.type ==='expense'? '-':'' }}{{tx.amountCents }}</span>
        <button class="border-2 border-black px-2 py-1 text-sm hover:bg-neutral-100" type="button" @click="handleRemove(tx.id)">Delete</button>
      </li>
    </ul>

    <p v-else class="border-2 border-dashed border-black p-6 text-center text-neutral-600">
      No transactions found.
    </p>
  </section>
</template>
