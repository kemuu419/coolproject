<script setup>
import { ref } from 'vue'
import { supabase } from '../lib/supabase' // Path to your Supabase initialization file
import { useRouter } from 'vue-router'

// Form state
const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')
const hasError = ref(false)

const router = useRouter()

// Handle form submission
const handleLogin = async () => {
  loading.value = true
  errorMessage.value = ''
  hasError.value = false
  
  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })

    if (error) throw error

    // Success! Redirect user or update application state here
    alert('Logged in successfully!')
    console.log('User Data:', data.user)
    
  } catch (error) {
    // Capture and display error messages (e.g., "Invalid login credentials")
    errorMessage.value = error.message
    hasError.value = true
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <img src="../assets/elite-verity-knowledge.png" />
    <form @submit.prevent="handleLogin"> 
    <!-- <div class="imgcontainer">
      <img src="img_avatar2.png" alt="Avatar" class="avatar">
    </div> -->

    <div class="container">
      <label for="uname"><b>Username</b></label>
      <input v-model="email" type="text" placeholder="Enter Username" name="uname" required>

      <label for="psw"><b>Password</b></label>
      <input v-model="password" type="password" placeholder="Enter Password" name="psw" required>

      <button type="submit">Login</button>
      <label>
        <input type="checkbox" checked name="remember"> Remember me
      </label>
    </div> 
    <span v-if="hasError" style="color: red">{{ errorMessage }} </span>

    <div class="container" style="background-color:#f1f1f1">
      <button @click = "router.push('/signup')" type="button" class="signup">Don't have an account? Sign up here!</button>
      <span class="psw">Forgot <a href="#">password?</a></span>
    </div>
  </form>
</template>

<style scoped>
input {
  background-color: white;
  margin-right:20px;
}

.container {

}

.signup {

}
</style>