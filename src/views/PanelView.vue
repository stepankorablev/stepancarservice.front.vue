<template>
  <div>
    <TheAdminPanel v-if="isAdmin">Это панель админа</TheAdminPanel>
    <TheUserPanel v-else>Это панель пользователя</TheUserPanel>
  </div>
</template>

<script>
import { useStore } from 'vuex'
import TheAdminPanel from '@/components/TheAdminPanel.vue'
import TheUserPanel from '@/components/TheUserPanel.vue'

export default {
  setup () {
    const store = useStore()
    const isAdmin = store.getters['auth/isAdmin']
    return {
      isAdmin
    }
  },
  components: { TheAdminPanel, TheUserPanel }
}
</script>

<style lang="scss" scoped>

</style>
