<template>
    <h2> Recent transactions</h2>
    <ul class=" space-y-3">
        <ListsCardItem v-for="tx in transactions"  :transaction="tx"/>
    </ul>
</template>

<script setup lang="ts">
    import ListsCardItem from './ListsCardItem.vue';
    defineProps<{ transactions: { 
        id: string | number; 
        note: string; 
        category: string; 
        type: string; 
        amountCents: number }[] }>()
</script>