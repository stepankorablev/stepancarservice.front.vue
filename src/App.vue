<template>
  <TheNavBar></TheNavBar>
  <app-alert></app-alert>
  <router-view></router-view>
  <the-footer />
</template>

<script>
import TheFooter from './components/TheFooter.vue'
import TheNavBar from './components/TheNavBar.vue'
import AppAlert from './components/UIComponents/AppAlert.vue'

export default {
  setup () {
    return {}
  },
  components: { TheNavBar, AppAlert, TheFooter }
}
</script>

<style lang="scss" scoped>

</style>
