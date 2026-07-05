import { useField, useForm } from 'vee-validate'
import * as yup from 'yup'
import { computed, watch } from 'vue'
import { useStore } from 'vuex'
import { useRouter } from 'vue-router'

export function useAuthForm () {
  const store = useStore()
  const router = useRouter()
  const { handleSubmit, isSubmitting, submitCount } = useForm()
  const { value: phone, errorMessage: tError, handleBlur: tBlur } = useField(
    'phone',
    yup
      .string()
      .trim()
      .required('Это поле обязательно для заполнения')
  )
  const MIN_LENGHT = 8
  const { value: password, errorMessage: pError, handleBlur: pBlur } = useField(
    'password',
    yup
      .string()
      .trim()
      .required('Это поле обязательно для заполнения')
      .min(MIN_LENGHT, `Пароль дожен быть больше ${MIN_LENGHT} символов`)
  )
  const isBlocked = computed(() => submitCount.value >= 3)
  const onSubmit = handleSubmit(async values => {
    try {
      await store.dispatch('auth/login', values)
      router.push('/')
    } catch (e) {}
  })
  watch(isBlocked, val => {
    if (val) {
      setTimeout(() => { submitCount.value = 0 }, 10000)
    }
  })
  return {
    phone,
    password,
    tError,
    pError,
    tBlur,
    pBlur,
    onSubmit,
    isSubmitting,
    isBlocked
  }
}
