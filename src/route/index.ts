import { createRouter, createWebHistory } from "vue-router";
import LoginPage from "@/pages/LoginPage.vue";
import DashboardPage from "@/pages/DashboardPage.vue";
import NotFoundPage from "@/pages/NotFoundPage.vue";
import TransactionsPage from "@/pages/TransactionsPage.vue";
import AddTransactions from "@/components/AddTransactions.vue";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {path: '/', name: 'dashboard',component: DashboardPage },
        {path:'/login',name: 'login', component:LoginPage},
        {path: '/transactions',name: 'transactions', component:TransactionsPage},
        {path: '/transactions/new',name:'new transaction', component: AddTransactions},
        {path: '/notfoundpage',name: 'notfoundpage', component: NotFoundPage},
        {path:'/:catchAll(.*)*', redirect: { name: "notfoundpage" }}
    ]
})


export default router