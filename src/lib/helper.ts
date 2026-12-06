
import type { DataProp } from "@/types/dataProp"

export const totalAmountCents = (list: DataProp[])=>{
   return list.reduce((total, num)=> total + num.amountCents, 0)
}

export const filterByCategory = (data: DataProp[], category: string) => {
  return data.filter(d => d.category === category)
}

export const filterByType = (data: DataProp[], type: string)=>{
    return data.filter(d=> d.type === type)
}



export const summarize = (data: DataProp[]) =>{
    const incomeType = totalAmountCents(filterByType(data, "income")) 
    const expenseType = totalAmountCents(filterByType(data, "expense")) 

      return{
        incomeType: incomeType,
        expenseType: expenseType,
        balance: incomeType - expenseType
      }
}

export const money  = (cents: number): string=>{
    const sign = cents < 0? "-": "";
    return sign + "$" + (Math.abs(cents)/100).toFixed(2)
}