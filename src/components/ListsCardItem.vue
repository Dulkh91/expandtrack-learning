<template>
    <div class=" flex justify-between border border-gray-300 rounded-xl p-2">
        <h1>{{transaction.note}}</h1>
        <p>{{transaction.type}}</p>
        <p>{{ transaction.category }}</p>
        <p :class="{'text-amber-800': transaction.type === 'expense', 'text-blue-700': transaction.type ==='income'}">
            {{transaction.type === 'income'? "+":"-" }} {{ money(transaction.amountCents)}}
        </p>
    </div>
</template>

<script setup lang="ts">
    import { money } from '@/lib/helper';
    defineProps<{
        transaction: {
            id: number | string,
            note: string;
            category: string;
            type: string;
            amountCents: number;
        };
    }>();
</script>