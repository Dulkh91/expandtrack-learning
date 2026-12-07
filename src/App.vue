<script setup lang="ts">
import { ref, onMounted } from 'vue';
import MiniCard from './components/MiniCard.vue';
import Card from './components/Card.vue';
import { money, summarize } from '@/lib/helper.ts';
import type{ DataProp } from '@/types/dataProp.ts';
import AddTransactions from '@/components/AddTransactions.vue';

const transactions = ref<DataProp[]>([])
const loadError = ref("")

async function loadTransaction() {
  const res = await fetch('/transactions.json')
  if (!res.ok) {
    throw new Error(`HTTP error status: ${res.status}`)
  }
  transactions.value = await res.json() as DataProp[]
}

onMounted(async ()=>{
    try {
      await loadTransaction()
    } catch (error) {
      loadError.value = error instanceof Error ? error.message : String(error)
    }
})


const handleAdd = (add:{note: string, category:string, amountCents: number})=>{
  transactions.value.push({
    id: Number(transactions.value.length + 1),
    note: add.note,
    category: add.category,
    type: add.category === 'Income' ? 'income' : 'expense',
    amountCents: add.amountCents,
  });
}

const handleRemove = (id: number | string)=>{
    transactions.value = transactions.value.filter((tx)=> tx.id !== id)
}


</script>


<template>
  <Header/>
  <main class="mx-auto max-w-3xl p-5">
    <section class="mb-6 flex flex-col gap-4 sm:flex-row">
      <MiniCard title="Balance" :amount="money( summarize(transactions).balance) "/>
      <MiniCard title="Income" :amount="money(summarize(transactions).incomeType)" type="income"/>
      <MiniCard title="Expand" :amount="money(summarize(transactions).expenseType)" type="expand"/>
    </section>

    <Card :transactions="transactions" @remove="handleRemove"/>
    <AddTransactions @add="handleAdd"/>

  </main>

</template>






