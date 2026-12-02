<script setup>
import { ref } from 'vue'
import { supabase } from '../lib/supabase' // Path to your Supabase initialization file
import { useRouter } from 'vue-router'

// Form state
const email = ref('')
const password = ref('')
const passwordValidate = ref('')
const loading = ref(false)
const errorMessage = ref('')
const hasError = ref(false)

async function signUpNewUser() {
  await supabase.auth.signUp({
    email: email.value,
    password: password.value,
    // options: {
    //   emailRedirectTo: 'https://example.com/welcome',
   // },
  }).then((response)=>{
    if (response.error) {
      hasError.value = true
      errorMessage.value = response.error.message
    } else {
      hasError.value = false
    }
    console.log(response)
  })
}

async function handleSubmit() {
  let msg = ''
  hasError.value = false
    if (password.value !== passwordValidate.value) {
      hasError.value = true
      msg = 'Passwords do not match. Try again.'
    }
    if (hasError.value) {
      errorMessage.value = msg
    } else {
    signUpNewUser()
    }
}

const router=useRouter()
</script>

<template>
  <img src="../assets/elite-verity-knowledge.png" />
  <form @submit.prevent="handleSubmit"> 
    <!-- <div class="imgcontainer">
      <img src="img_avatar2.png" alt="Avatar" class="avatar">
    </div> -->

    <div class="container">
      <label for="uname"><b>Username</b></label>
      <input v-model="email" type="text" placeholder="Enter Username" name="uname" required>

      <label for="psw"><b>Password</b></label>
      <input v-model="password" type="password" placeholder="Enter Password" name="psw" required>

      <label for="validate"><b>Password</b></label>
      <input v-model="passwordValidate" type="password" placeholder="Enter Password" name="validate" required>
      
      <span v-if="hasError" style="color: red">{{ errorMessage }} </span>
      
      <button type="submit">Create Account</button>
    </div>

    <div class="container" style="background-color:#f1f1f1">
      <button @click="router.push('/login')"type="button" class="login">Already have an account? Log in here!</button>
    </div>
  </form>
</template>
<style scoped>
input {
  background-color: white;
  margin-right:20px;
}

.container {
  display: flex;
  flex-direction: column;
}

.signup {

}
</style>