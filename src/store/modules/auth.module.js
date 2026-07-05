import { error } from '@/utils/errors'
import axios from 'axios'

const TOKEN_HEADER = 'token'
const ROLE_HEADER = 'role'
const NAME_HEADER = 'name'

export default {
  namespaced: true,
  state () {
    return {
      token: localStorage.getItem(TOKEN_HEADER),
      role: localStorage.getItem(ROLE_HEADER),
      name: localStorage.getItem(NAME_HEADER)
    }
  },
  mutations: {
    setToken (state, token, role, name) {
      state.token = token
      localStorage.setItem(TOKEN_HEADER, token)
    },
    setName (state, name) {
      state.name = name
      localStorage.setItem(NAME_HEADER, name)
    },
    setRole (state, role) {
      state.role = role
      localStorage.setItem(ROLE_HEADER, role)
    },
    removeToken (state) {
      state.token = null
      localStorage.removeItem(TOKEN_HEADER)
    },
    removeName (state) {
      state.name = null
      localStorage.removeItem(NAME_HEADER)
    },
    removeRole (state) {
      state.role = null
      localStorage.removeItem(ROLE_HEADER)
    }
  },
  actions: {
    async login ({ commit, dispatch }, payload) {
      try {
        const { data } = await axios.post('https://localhost:7077/login', payload)
        commit('setToken', data.access_token)
        commit('setName', data.name)
        commit('setRole', data.role)
        dispatch('alert/setAlert', {
          value: 'Вы успешно вошли в систему!',
          type: 'primary'
        }, { root: true })
      } catch (e) {
        dispatch('alert/setAlert', {
          value: error(e.response.data.errorText),
          type: 'danger'
        }, { root: true })
        throw new Error(e)
      }
    }
  },
  getters: {
    token (state) {
      return state.token
    },
    name (state) {
      return state.name
    },
    role (state) {
      return state.role
    },
    isAuthed (_, getters) {
      return !!getters.token
    },
    isAdmin (_, getters) {
      return getters.role === 'admin'
    }
  }
}
