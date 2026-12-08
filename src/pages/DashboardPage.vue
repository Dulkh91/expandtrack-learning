<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';
import type { DataProp } from '@/types/dataProp';
import SummaryCard from '@/components/SummaryCard.vue';
import Card from '@/components/Card.vue';
import { summarize as summarizeTransactions } from '@/lib/helper';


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

const handleRemove = (id: number | string)=>{
    transactions.value = transactions.value.filter((tx)=> tx.id !== id)
}

const summary = computed(() => summarizeTransactions(transactions.value))

</script>

<template>
    
    <section class="mb-6 flex flex-col gap-4 sm:flex-row">
      <SummaryCard :summary="summary" />
    </section>
    <Card :transactions="transactions" @remove="handleRemove"/>
</template>
