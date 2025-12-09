<template>
	<div class="layout-topbar">
		
		<button class="p-link layout-menu-button layout-topbar-button text-xl" @click="onMenuToggle">
			<i class="pi pi-bars text-xl"></i>
		</button>
		<button class="p-link layout-topbar-menu-button layout-topbar-button"
			v-styleclass="{ selector: '@next', enterClass: 'hidden', enterActiveClass: 'scalein', 
			leaveToClass: 'hidden', leaveActiveClass: 'fadeout', hideOnOutsideClick: true}">
			<i class="pi pi-ellipsis-v"></i>
		</button>
		<ul class="layout-topbar-menu hidden lg:flex origin-top">
			<!-- <li>
				<button class="p-link layout-topbar-button">
					<i class="pi pi-calendar"></i>
					<span>Events</span>
				</button>
			</li>
			<li>
				<button class="p-link layout-topbar-button">
					<i class="pi pi-cog"></i>
					<span>Settings</span>
				</button>
			</li> -->
			<li>
				<button class="p-link layout-topbar-button">
					<i class="pi pi-user"></i>
					<span>{{myUser.fullName}}</span>
				</button>
			</li>
		</ul>
	</div>
</template>
<script setup>
import { computed, getCurrentInstance } from 'vue'
import { useUser } from '~/stores/user';
var myUser = useUser().getUser();
const emit = defineEmits(['menu-toggle', 'topbar-menu-toggle'])
// Thay thế this.$appState bằng proxy.$appState trong Composition API
const { proxy } = getCurrentInstance()

function onMenuToggle(event) {
  emit('menu-toggle', event)
}

function onTopbarMenuToggle(event) {
  emit('topbar-menu-toggle', event)
}

function topbarImage() {
  return  'images/logo-white.svg'
}
</script>