import { defineStore } from 'pinia'
import { useAxios } from '~/composables/useAxios'
import {urlOrganizationCodes} from '~/api/apiUrl'
export const useOrganizationCodes = defineStore('organizationCodes', {
    state: () => {
        return {
            data: [],
         
        }
    },
    actions: {
        async getOrganizationCodes(){
            let returnData = await useAxios().value.get(`${urlOrganizationCodes}`)
            
            return returnData.data
        },  
      
    },
    persist: {
        storage:persistedState.localStorage,
    }
})