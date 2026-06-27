import { defineStore } from 'pinia'


export const useUserStore = defineStore('user', {


    state: () => ({

        name: '' as string,

        age: 0 as number,

        email: '' as string

    }),



    actions: {


        updateName(value: string) {

            this.name = value

        },


        updateAge(value: number) {

            this.age = value

        },


        updateEmail(value: string) {

            this.email = value

        }


    }



})