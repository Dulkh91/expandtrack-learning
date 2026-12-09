import { summarize } from "@/lib/helper";
import { defineStore } from "pinia";
import { computed, ref } from "vue";
import type{ DataProp } from "@/types/dataProp";

export const useTransactionsStore = 
    defineStore('transactions', ()=>{
        const items = ref<DataProp[]>([]);
        const summary = computed(()=> summarize(items.value))
        let hasLoaded = false // CHECK លក្ខណប្រសិនជាបាន load គឺឈប់ reques  load

        async function load() {
            if(hasLoaded) return
            const res = await fetch('/transactions.json')
            
            if(!res.ok){
                throw new Error(`HTTP error status: ${res.status}`)
            }
            items.value = await res.json()
            hasLoaded = true
            
        }

        const remove = (id: number| string) => {
          return  items.value = items.value.filter ((tx)=> tx.id !== id)
        }

        const add = (transaction: Omit<DataProp, "id">) => {
            const id = Math.max(0, ...items.value.map(item => item.id)) + 1
            items.value.push({ ...transaction, id })
        }

        return {items, summary, load , remove, add}

    })