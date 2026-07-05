<template>
  <div v-if="message" :class="['alert', 'alert-' + message.type]" role="alert">
    <div v-if="title">
      <h3>{{ title }}</h3>
      <div>
        {{ message.value }}
        <button class="btn-close" @click="close"></button>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { useStore } from 'vuex'

export default {
  setup () {
    const store = useStore()
    const message = computed(() => store.getters['alert/alert'])
    const MESSAGE_TYPE = {
      primary: 'Успешно!',
      danger: 'Ошибка!',
      warning: 'Внимание!'
    }
    const title = computed(() => message.value ? MESSAGE_TYPE[message.value.type] : null)
    return {
      message,
      title,
      close: () => {
        store.commit('alert/clearAlert')
      }
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
