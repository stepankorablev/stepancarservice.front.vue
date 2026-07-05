<template>
  <div>
    <ul class="nav nav-tabs">
      <li class="nav-item" v-for="tab in tabs" :key="tab.id">
        <a
          :class="['nav-link', { active: activeTab === tab.id }]"
          href="#"
          @click.prevent="setActiveTab(tab.id)"
        >
          {{ tab.title }}
        </a>
      </li>
    </ul>
    <div class="tab-content mt-3">
      <the-create-visit-tab v-if="activeTab === 'create'">
      </the-create-visit-tab>
      <the-visits-history-tab v-else-if="activeTab === 'visits'">
      </the-visits-history-tab>
      <the-storage-tab v-else-if="activeTab === 'storage'">
      </the-storage-tab>
      <the-administration-tab v-else-if="activeTab === 'admin'">
      </the-administration-tab>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import TheCreateVisitTab from './AdminPanelComponents/TheCreateVisitTab.vue'
import TheVisitsHistoryTab from './AdminPanelComponents/TheVisitsHistoryTab.vue'
import TheStorageTab from './AdminPanelComponents/TheStorageTab.vue'
import TheAdministrationTab from './AdminPanelComponents/TheAdministrationTab.vue'

export default {
  setup () {
    const activeTab = ref('create')
    const tabs = [
      { id: 'create', title: 'Создать визит' },
      { id: 'visits', title: 'Просмотр визитов' },
      { id: 'storage', title: 'Склад' },
      { id: 'admin', title: 'Администрирование' }
    ]
    function setActiveTab (tabId) {
      activeTab.value = tabId
    }
    return {
      activeTab,
      tabs,
      setActiveTab
    }
  },
  components: { TheCreateVisitTab, TheVisitsHistoryTab, TheStorageTab, TheAdministrationTab }
}
</script>
