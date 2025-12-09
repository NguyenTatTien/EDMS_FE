//init useUser
import { defineStore } from 'pinia'
import { useAxios } from '~/composables/useAxios'
import {urlLoginApi,urlLogOut,urlUsers} from '~/api/apiUrl'
export const useUser = defineStore('user', {
  state: () => {
    return {
      data: [],
      user:{
        id:"",
        username:"",
        fullName:"",
        token:"",
        refreshToken:"",
      }
    }
  },
  actions: {
    //get users
    async getUsers() {
      let returnData = await useAxios().value.get(`${urlUsers}`)
      return returnData.data
    },
    //login
    async login(usersLoginHistory:any,UserName: string, Password: string) {
      let returnData = await useAxios().value.post(`${urlLoginApi}?UserName=${UserName}&Password=${Password}`,usersLoginHistory)
      this.setUser(returnData.data);
      return returnData.data
    },
      setUser(user: any) {
        console.log(user);
        this.user = user;
    },
    getUser() {
     
        return this.user;
    },
    clearUser() {
        this.user = {
            id:"",
            username:"",
            fullName:"",
            token:"",
            refreshToken:"",
        }
    },
    //logout
    async logOut() {
      let returnData = await useAxios().value.get(`${urlLogOut}`)
      return returnData.data
    },
  },
  persist: {
    storage:persistedState.localStorage,
},
})