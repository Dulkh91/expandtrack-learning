<template>
    <p>{{ name }}</p>
    <p>{{ amount }}</p>
</template>

<script setup lang="ts">
    import { defineProps } from 'vue';
    defineProps({
        name: String,
        amount: Number
    })

</script>