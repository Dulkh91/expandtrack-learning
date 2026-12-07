<script setup lang="ts">
    import { ref } from 'vue';

    const emit = defineEmits(["add"])

    const note = ref("")
    const amount = ref("")
    const category = ref("")
    const message = ref("")

    const handleSubmit = ()=>{
        
        const amountCents = Math.round(Number(amount.value)*100)
        if(note.value.trim() === ""){
           
            message.value = "Please write a note"
            return
        }
         
        if(Number.isNaN(amountCents) || amountCents <= 0){
            message.value = "Amount must be more than 0 "
            return
        }
        
        if(category.value === ""){
            message.value = "Please choose category"
            return
        }

       
        message.value =""
        emit("add", {
            note: note.value.trim(),
            category: category.value,
            type: "expense",
            amountCents: amountCents,

        })
        
        note.value = ""
        amount.value = ""
        category.value = ""


    }

</script>


<template>
    <section class=" space-y-2">
        <h2>Add new transaction</h2>
        <form class=" space-y-2" @submit.prevent="handleSubmit()">
            <section>
                <label for="note" class=" w-full">Note: <input type="text" name="note" v-model="note" class=" w-full border rounded-2xl p-3" placeholder="note..."></label>
                <label for="amount">Amount: <input type="text" name="amount" v-model="amount" class=" w-full border rounded-2xl p-3" placeholder="1500"></label>
                <label for="category" class="mt-2">Category:
                    <select class="border p-2" name="category" v-model="category">
                        <option disabled value="">Select Category</option>
                        <option value="food">Food</option>
                        <option value="transport">Transport</option>
                        <option value="study">Study</option>
                        <option value="other">Other</option>
                    </select>
                </label>
            </section>
            <p v-if="message" class="text-red-500">{{ message }}</p>
            <section>
                <button type="submit" class=" bg-blue-600 rounded-2xl p-3 text-white px-10"> Save</button>
            </section>
        </form>
    </section>
</template>


