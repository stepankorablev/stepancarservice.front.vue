<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <router-link class="navbar-brand" to="/">ZhigudiGarazh</router-link>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarContent">
        <!-- Левая часть -->
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item" v-if="isAuthed">
            <router-link class="nav-link" to="/panel">Панель пользователя</router-link>
          </li>
        </ul>

        <!-- Правая часть -->
        <div class="d-flex align-items-center">
          <ul class="navbar-nav">
            <li class="nav-item" v-if="!isAuthed">
              <router-link class="nav-link" to="/auth">Вход</router-link>
            </li>
            <template v-else>
              <li class="nav-item">
                <span class="nav-link text-muted">Привет, {{ userName }}!</span>
              </li>
              <li class="nav-item">
                <a class="nav-link" href="" @click.prevent="logout">Выход</a>
              </li>
            </template>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { useRouter } from 'vue-router'
import { useStore } from 'vuex'
import { computed } from 'vue'

export default {
  setup () {
    const store = useStore()
    const router = useRouter()
    const isAuthed = computed(() => store.getters['auth/isAuthed'])
    const userName = computed(() => store.getters['auth/name'])
    return {
      isAuthed,
      logout: () => {
        store.commit('auth/removeToken')
        store.commit('auth/removeName')
        store.commit('auth/removeRole')
        router.push('/auth')
        store.dispatch('alert/setAlert', {
          value: 'Вы вышли из системы!',
          type: 'warning'
        }, { root: true })
      },
      userName
    }
  }
}
</script>

<style>

</style>
