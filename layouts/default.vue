<template>
    <div :class="containerClass">
        <div class="layout-sidebar" @click="onSidebarClick">
            <LayoutsSidebar :model="menus"/>
        </div>

        <div class="layout-main-container">
            <Toolbar @menu-toggle="onMenuToggle" />
            <div class="layout-main">
                <ClientOnly>
                    <!-- <n-config-provider :theme-overrides="getThemeOverrides" class="h-full _flex"> -->
                         <slot />
                    <!-- </n-config-provider> -->
                </ClientOnly>
            </div>
            <AppFooter />
        </div>
		
	</div>
     <!--<div id="content" class="flex flex-col flex-1 w-full">
      <LayoutSidebar/>
    </div>-->
  </template>
   <script setup>
import Toolbar from '~/components/layouts/toolbar.vue';
import { useMenu } from '~/stores/menu';
import { onMounted } from 'vue';
const menus = ref([]);
onMounted(async () => {
    
    if(useMenu().menu.length > 0){
        menus.value = useMenu().menu;
        console.log(JSON.stringify(menus.value));
       
    }else{
        menus.value = await useMenu().getMenusByRole();
        
    }
   
   
})
   const appTheme = '#3b82f6'
 const getThemeOverrides = {
   common: {
     primaryColor: appTheme,
     primaryColorHover: "#94a3b8",
     primaryColorPressed: appTheme,
     primaryColorSuppl: appTheme,
   },
   LoadingBar: {
     colorLoading: appTheme,
   },
 }

            var layoutMode = ref('static'); // static, overlay
           var overlayMenuActive = ref(false);
              var staticMenuInactive = ref(false);
            var mobileMenuActive = ref(false);
        
            const containerClass = computed(() => ([
                'layout-wrapper',
                {
                    'layout-overlay': layoutMode.value === 'overlay',
                    'layout-static': layoutMode.value === 'static',
                    'layout-static-sidebar-inactive': staticMenuInactive.value && layoutMode.value === 'static',
                    'layout-overlay-sidebar-active': overlayMenuActive.value && layoutMode.value === 'overlay',
                    'layout-mobile-sidebar-active': mobileMenuActive.value,
                }
                ]))
            const isDesktop = ()=> {
            return window.innerWidth >= 992;
        };
        const onLayoutChange = (layoutMode) =>{
			layoutMode = layoutMode;
		};
        const onMenuToggle = ()=>{
            console.log(isDesktop);
            if (isDesktop) {
                if (layoutMode.value === 'overlay') {
					if(mobileMenuActive.value === true) {
						overlayMenuActive.value = true;
					}
                    overlayMenuActive.value = !overlayMenuActive.value;
					mobileMenuActive.value = false;
                }
                else if (layoutMode.value === 'static') {
                    staticMenuInactive.value = !staticMenuInactive.value;
                }
            }
            else {
                mobileMenuActive.value = !mobileMenuActive.value;
            }
            event.preventDefault();
        }

   </script>
 <style lang="scss">
 @use '../assets/scss/_layout.scss';
 </style>
