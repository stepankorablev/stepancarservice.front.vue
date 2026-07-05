<template>
  <div>
    <h3>Создание визита</h3>
    <div :class="[{invalid: tError}, 'mb-3']">
      <label class="form-label" for="phone">Номер телефона посетителя</label>
      <input class="form-control"
      type="tel"
      pattern="\+7\s?[\(]{0,1}9[0-9]{2}[\)]{0,1}\s?\d{3}[-]{0,1}\d{2}[-]{0,1}\d{2}"
      id="phone"
      v-model="phone"
      @blur="tBlur">
      <small class="text-danger" v-if="tError">{{ tError }}</small>
    </div>
  </div>
</template>

<script>
import { useField } from 'vee-validate'
import * as yup from 'yup'

export default {
  setup () {
    const { value: phone, errorMessage: tError, handleBlur: tBlur } = useField(
      'phone',
      yup
        .string()
        .trim()
        .required('Это поле обязательно для заполнения')
    )
    return {
      phone,
      tError,
      tBlur
    }
  }
}
</script>

<style lang="scss" scoped>

</style>
