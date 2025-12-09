import { defineStore } from 'pinia'
import { useAxios } from '~/composables/useAxios'
import {urlMenusByRole} from '~/api/apiUrl'
export const useMenu = defineStore('menu', {
    state: () => {
        return {
            data: [],
            menu:[]
        }
    },
    actions: {
        async getMenusByRole(){
            let returnData = await useAxios().value.get(`${urlMenusByRole}`)
            this.menu = returnData.data;
            return returnData.data
        },
        clearMenu(){
            this.menu = [];
        }
    },
    persist: {
        storage:persistedState.localStorage,
    }
})