<template>
  <form @submit.prevent="onSubmit">
  <div>
    <h1>Войти</h1>
    <div :class="[{invalid: tError}, 'mb-3']">
      <label class="form-label" for="phone">Номер телефона</label>
      <input class="form-control"
      type="tel"
      pattern="\+7\s?[\(]{0,1}9[0-9]{2}[\)]{0,1}\s?\d{3}[-]{0,1}\d{2}[-]{0,1}\d{2}"
      id="phone"
      v-model="phone"
      @blur="tBlur">
      <small class="text-danger" v-if="tError">{{ tError }}</small>
    </div>
    <div :class="[{invalid: pError}, 'mb-3']">
      <label class="form-label" for="password">Пароль</label>
      <input class="form-control" type="password" id="password" v-model="password" @blur="pBlur">
      <small class="text-danger" v-if="pError">{{ pError }}</small>
    </div>
  </div>
  <button class="btn btn-primary" type="submit" :disabled="isSubmitting || isBlocked">Войти</button>
  <span class="text-danger" v-if="isBlocked">Слишком много попыток входа</span>
  </form>
</template>

<script>
import { useAuthForm } from '@/use/auth-form'

export default {
  setup () {
    return { ...useAuthForm() }
  }
}
</script>

<style scoped>

</style>
