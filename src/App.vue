<script setup lang="ts">
import { ref } from 'vue';
import Header from './components/Header.vue';
import MiniCard from './components/MiniCard.vue';
import Card from './components/Card.vue';
import { money, summarize } from '@/lib/helper.ts';
import type{ DataProp } from '@/types/dataProp.ts';
import AddTransactions from '@/components/AddTransactions.vue';

const transactions = ref<DataProp[]>([
  { id: 1, note: "Salary", category: "Income", type: "income", amountCents: 30000 },
  { id: 2, note: "Lunch", category: "Food", type: "expense", amountCents: 450 },
  { id: 3, note: "Bus", category: "Transport", type: "expense", amountCents: 150 },
  { id: 4, note: "Notebook", category: "Study", type: "expense", amountCents: 300 },
])

const handleAdd = (add:{note: string, category:string, amount: string})=>{
  
  const amountCents = Math.round(Number(add.amount.trim()) * 100);
  
  if (!Number.isFinite(amountCents) || amountCents <= 0) return;
  

  transactions.value.push({
    id: Number(transactions.value.length + 1),
    note: add.note,
    category: add.category,
    type: add.category === 'Income' ? 'income' : 'expense',
    amountCents,
  });

  console.log(transactions)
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

    <Card :transactions="transactions"/>
    <AddTransactions @add="handleAdd"/>

  </main>

</template>






