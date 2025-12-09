<template>
	<div class="layout-menu-container">
    <img src="../../assets/Images/XTPPL-removebg.png" style="height: 100px; border:unset !important; padding-top: 0px !important;"/>
    <div class="text-center w-full font-bold text-xl">DM/DC</div>
    <hr/>
		<LayoutsMenu :items="menus" class="layout-menu" :root="true"/>
	</div>
</template>

<script setup>
import { computed, getCurrentInstance,watch,onMounted } from 'vue'
const emit = defineEmits(['model']);
const props = defineProps(['model']);
const menus = ref([]);

onMounted(() => {
   menus.value = props.model;
   
})
watch(
  () => props.model, 
  (newVal) => {
    menus.value = newVal
    
  },
  
)
// Access global $appState (same as this.$appState in Options API)
const { proxy } = getCurrentInstance()
function onMenuItemClick(event) {
  emit('menuitem-click', event)
}
function onKeyDown(event) {
  const nodeElement = event.target
  if (event.code === 'Enter' || event.code === 'Space') {
    nodeElement.click()
    event.preventDefault()
  }
}
function bannerImage() {
  return 
     'images/banner-primeblocks-dark.png'
}
</script>