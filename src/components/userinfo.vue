<script setup>
import { supabase } from '@/lib/supabase'
import { useRouter } from 'vue-router';
import { ref } from 'vue';

const props = defineProps([ 'username' ])
const router =useRouter()
const loading = ref(false)

async function handleSignout() {
    try {
        loading.value = true
        const { error } = await supabase.auth.signOut()
        if (error) throw error
        router.push('/login')
    } catch (error) {
        console.log('Error signing out', error.message)
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="container">
        <p class="msg">Hello, {{ username }}</p>
        <button class="signout-btn"@click="handleSignout">Sign out</button>
    </div>
</template>

<style>
    .msg {
        text-align: center;
        margin-top: 2rem; 
    }
    .signout-btn {
        border-color: red;
        color: red;
        font: bold;
        margin: 1rem auto 0 auto;
    }
    .container {
        display: flex;
        flex-direction: column;
     }
</style>