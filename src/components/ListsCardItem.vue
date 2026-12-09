<script setup lang="ts">
    import { money } from '@/lib/helper';
    const emit = defineEmits(['remove'])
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

<template>
    <div class=" flex justify-between border border-gray-300 rounded-xl p-2">
        <h1>{{transaction.note}}</h1>
        <p>{{transaction.type}}</p>
        <p>{{ transaction.category }}</p>
        <p :class="{'text-amber-800': transaction.type === 'expense', 'text-blue-700': transaction.type ==='income'}">
            {{transaction.type === 'income'? "+":"-" }} {{ money(transaction.amountCents)}}
        </p>
        <!-- <button type="button" class=" bg-amber-600 border rounded-2xl px-7 text-gray-200" 
        @click="emit('remove',transaction.id)" >Delete</button> -->
    </div>
</template>

