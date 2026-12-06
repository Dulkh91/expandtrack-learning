<template>
    <div class="flex-1 border-2 border-black bg-white p-4 shadow-[4px_4px_0_#000]">
        <p class="mb-2 text-neutral-600">{{ title }}</p>
        <p id="balance-amount" class="text-2xl font-bold" :class="{'text-sky-300': type ==='income', 
            'text-red-400': type==='expand'}">
            {{ amount }}
        </p>
      </div>
</template>

<script setup lang="ts">
    import { defineProps } from 'vue';
    defineProps({
        title: String,
        amount:String,
        type: String
    })

</script>

<!-- :class="{ 'text-sky-400': type === 'income', 'text-red-400': type === 'expand' }" -->