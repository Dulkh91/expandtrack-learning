<script setup lang="ts">
import { ref, onMounted, computed } from 'vue';

import SummaryCard from '@/components/SummaryCard.vue';
import Card from '@/components/Card.vue';


import { useTransactionsStore } from '@/stores/transactions';
import { storeToRefs } from 'pinia';
const store = useTransactionsStore()

const {items: transactions, summary} = storeToRefs(store)
const {load} = store // call Acction at here 
const recent = computed(()=> transactions.value.slice(-3).reverse())

// const summary = computed(() => summarizeTransactions(transactions.value))
onMounted(async ()=>  await load())

</script>

<template>
    
    <section class="mb-6 flex flex-col gap-4 sm:flex-row">
      <SummaryCard :summary="summary" />
    </section>
    <Card :transactions="recent"/>
</template>
