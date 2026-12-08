<script setup lang="ts">
    import MiniCard from '@/components/MiniCard.vue';
    import { money } from '@/lib/helper';

    defineProps<{ 
        summary: {
            incomeType: number;
            expenseType: number;
        }
    }>()

    
</script>

<template>
    <MiniCard title="Balance" :amount="money(summary.incomeType - summary.expenseType)"/>
    <MiniCard title="Income" :amount="money(summary.incomeType)" type="income"/>
    <MiniCard title="Expand" :amount="money(summary.expenseType)" type="expand"/>
</template>