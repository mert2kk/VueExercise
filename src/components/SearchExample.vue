<template>
  <div class="container">
    <input v-model="searchQuery" placeholder="Kullanıcı ara..." type="text" />

    <p v-if="isLoading">Yükleniyor...</p>
    <p v-else-if="users.length === 0 && searchQuery">Kullanıcı bulunamadı.</p>

    <ul v-else>
      <li v-for="user in users" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'

export interface Geo {
  lat: string
  lng: string
}

export interface Address {
  street: string
  suite: string
  city: string
  zipcode: string
  geo: Geo
}

export interface Company {
  name: string
  catchPhrase: string
  bs: string
}

export interface User {
  id: number
  name: string
  username: string
  email: string
  address: Address
  phone: string
  website: string
  company: Company
}

// --- STATE ---
const searchQuery = ref('')
const users = ref<User[]>([])
const isLoading = ref(false)
let debounceTimer: ReturnType<typeof setTimeout>

// --- ACTION ---
const fetchUsers = async () => {
  if (!searchQuery.value) {
    users.value = []
    return
  }

  isLoading.value = true
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users?name=${searchQuery.value}`)
    users.value = await res.json()
  } catch (e) {
    console.error(e)
  } finally {
    isLoading.value = false
  }
}

// --- WATCHER (DEBOUNCE) ---
watch(searchQuery, () => {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => {
    fetchUsers()
  }, 500)
})
</script>
