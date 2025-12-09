//init useGroup
import { defineStore } from 'pinia'
import { useAxios } from '~/composables/useAxios'
import {urlGroups} from '~/api/apiUrl'
export const useGroup = defineStore('group', {
    state: () => {
        return {
            data: [],
        }
    },
    actions: {
        //get all group
        async getGroups() {
            let returnData = await useAxios().value.get(`${urlGroups}`)
            return returnData.data
        },
        async Update(data:any) {
            let returnData = await useAxios().value.put(`${urlGroups}`,data)
            return returnData.data
        },
        //create group
        

    }

})