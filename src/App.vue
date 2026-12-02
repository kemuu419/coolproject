<script setup>
import { RouterLink, RouterView } from 'vue-router'
import { supabase } from './lib/supabase.js';
import HelloWorld from './components/HelloWorld.vue'
import Login from './components/login.vue';
import signup from './components/signup.vue';
import { onMounted, onUnmounted, ref } from 'vue';
import Signup from './components/signup.vue';
import { useAuth } from './lib/useAuth.js';
import Userinfo from './components/userinfo.vue';




const { user, loading, initAuth } = useAuth()
let authSubsription = null

onMounted(async () => {
  authSubsription = await initAuth()
})

onUnmounted(() => {
  authSubsription?.unsubscribe()
})
</script>

<template>
  <header>
    <img alt="Vue logo" class="logo" src="@/assets/logo.svg" width="125" height="125" />

    <div class="wrapper">
      <HelloWorld msg="You did it!" />

      <nav v-if="!user">
        <RouterLink to="/login">Login</RouterLink>
        <RouterLink to="/signup">Signup</RouterLink>
      </nav>
    </div>
  </header>

<div v-if="loading">
  Loading...
</div>
<div v-else>
    <Userinfo v-if="user" :username="user.email" />
    <RouterView v-else />
</div>
</template>

<style scoped>
header {
  line-height: 1.5;
  max-height: 100vh;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

nav {
  width: 100%;
  font-size: 12px;
  text-align: center;
  margin-top: 2rem;
}

nav a.router-link-exact-active {
  color: var(--color-text);
}

nav a.router-link-exact-active:hover {
  background-color: transparent;
}


nav a {
  display: inline-block;
  padding: 0 1rem;
  border-left: 1px solid var(--color-border);
}

nav a:first-of-type {
  border: 0;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  nav {
    text-align: left;
    margin-left: -1rem;
    font-size: 1rem;

    padding: 1rem 0;
    margin-top: 1rem;
  }
}
</style>
