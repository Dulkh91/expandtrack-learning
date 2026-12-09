<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useTransactionsStore } from '@/stores/transactions'
import type { TransactionType } from '@/types/dataProp'

const store = useTransactionsStore()
const router = useRouter()

const {load, add } = store

const note = ref('')
const amount = ref('')
const type = ref<TransactionType>('expense')
const category = ref('')
const message = ref('')

const handleSubmit = async () => {

  const trimmedNote = note.value.trim()
  const amountCents = Math.round(Number(amount.value) * 100)

  if (!trimmedNote) {
    message.value = 'Please write a note'
    return
  }

  if (!Number.isFinite(amountCents) || amountCents <= 0) {
    message.value = 'Amount must be more than 0'
    return
  }

  if (!category.value) {
    message.value = 'Please choose a category'
    return
  }

  message.value = ''

  try {
    await load()
    add({
      note: trimmedNote,
      category: category.value,
      type: type.value,
      amountCents,
    })
    await router.push({ name: 'transactions' })
  } catch (error) {
    message.value = error instanceof Error ? error.message : String(error)
  }
}

</script>


<template>


  <section>
    <div class="mb-4 flex items-center justify-between gap-3">
      <h2 class="text-2xl font-bold">Add a transaction</h2>
      <RouterLink to="/transactions" class="border-2 border-black bg-white px-3 py-1 text-sm hover:bg-neutral-100">
        Back to list
      </RouterLink>
    </div>

    <form class="flex max-w-sm flex-col gap-2 border-2 border-black bg-white p-5 shadow-[4px_4px_0_#000]"
        @submit.prevent="handleSubmit"
    >
      <label for="note" class="font-semibold">Note</label>
      <input id="note" v-model="note" type="text" placeholder="Lunch" class="border-2 border-black bg-white p-2" />

      <label for="amount" class="font-semibold">Amount</label>
      <input id="amount" v-model="amount" type="number" min="0.01" step="0.01" placeholder="4.50" class="border-2 border-black bg-white p-2" />

      <label for="type" class="font-semibold">Type</label>
      <select id="type" v-model="type" class="border-2 border-black bg-white p-2">
        <option value="expense">Expense</option>
        <option value="income">Income</option>
      </select>

      <label for="category" class="font-semibold">Category</label>
      <select id="category" v-model="category" class="border-2 border-black bg-white p-2">
        <option disabled value="">Choose category</option>
        <option value="food">Food</option>
        <option value="transport">Transport</option>
        <option value="study">Study</option>
        <option value="other">Other</option>
      </select>

      <div class="mt-2 flex gap-2">
        <button type="submit" class="flex-1 bg-neutral-900 p-2 font-semibold text-white">Add</button>
        <RouterLink to="/transactions" class="border-2 border-black px-4 py-2 text-center font-semibold hover:bg-neutral-100">
          Cancel
        </RouterLink>
      </div>
      <p v-if="message" class="min-h-5 text-red-700">{{ message }}</p>
    </form>
  </section>
</template>



