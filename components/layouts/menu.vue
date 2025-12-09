<template>
	<ul v-if="items">
		<template v-for="(item,i) in items">
			<li v-if="visible(item) && !item.separator" :key="item.label || i" :class="[{'layout-menuitem-category': root, 'active-menuitem': activeIndex === i && !item.to && !item.disabled}]" role="none">
				<template v-if="root">
					<div class="layout-menuitem-root-text" :aria-label="item.label"><a v-if="item.to" href="javascript:void(0)" @click="goToPage(item)">{{item.label}}</a><span v-else>{{item.label}}</span></div>
					<LayoutsMenu :items="visible(item) && item.items" @menuitem-click="$emit('menuitem-click', $event)" ></LayoutsMenu>
				</template>
				<template v-else>
					<router-link v-if="item.to" :to="item.to" :class="[item.class, 'p-ripple item-menu', {'p-disabled': item.disabled}]" :style="item.style" @click="onMenuItemClick($event,item,i)" :target="item.target" :aria-label="item.label" exact role="menuitem" v-ripple>
						<i :class="item.icon"></i>
						<span>{{item.label}}</span>
						<i v-if="item.items && item.items.length > 0" class="pi pi-fw pi-angle-down menuitem-toggle-icon"></i>
						<Badge v-if="item.badge" :value="item.badge"></Badge>
					</router-link>
					<a v-if="!item.to" :href="item.url||'#'" :style="item.style" :class="[item.class, 'p-ripple item-menu', {'p-disabled': item.disabled}]" @click="onMenuItemClick($event,item,i)" :target="item.target" :aria-label="item.label" role="menuitem" v-ripple>
						<i :class="item.icon"></i>
						<span>{{item.label}}</span>
						<i v-if="item.items && item.items.length > 0" class="pi pi-fw pi-angle-down menuitem-toggle-icon"></i>
						<Badge v-if="item.badge" :value="item.badge"></Badge>
					</a>
					<transition name="layout-submenu-wrapper">
						<LayoutsMenu v-show="activeIndex === i" :items="visible(item) && item.items" @menuitem-click="$emit('menuitem-click', $event)"></LayoutsMenu>
					</transition>
				</template>
			</li>
			<li class="p-menu-separator" :style="item.style" v-if="visible(item) && item.separator" :key="'separator' + i" role="separator"></li>
		</template>
	</ul>
</template>
<script setup>
import { ref, computed,watch } from 'vue'

const emit = defineEmits(['menuitem-click','items']);
const props = defineProps(['items','root']);
defineOptions({ name: 'LayoutsMenu' });
const items = ref(props.items || []);
const root = computed(() => !!props.root);
watch(
  () => props.items, 
  (newVal) => {
    items.value = newVal
   
  },
)
const activeIndex = ref(null)

function onMenuItemClick(event, item, index) {
  if (item.disabled) {
    event.preventDefault()
    return
  }

  if (!item.to && !item.url) {
    event.preventDefault()
  }
  // execute command
  if (item.command) {
    item.command({ originalEvent: event, item })
  }
  activeIndex.value = index === activeIndex.value ? null : index
  emit('menuitem-click', {
    originalEvent: event,
    item
  })
}
function goToPage(item) {
	console.log(item.to)
  navigateTo(item.to)
}
function visible(item) {
  return (typeof item.visible === 'function' ? item.visible() : item.visible !== false)
}
</script>
<style scoped>
/* .layout-menuitem-root-text span{
	padding-top: 10px;
	padding-bottom: 10px;
} */
</style>

 