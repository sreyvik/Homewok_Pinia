import { defineStore } from 'pinia'


interface Product {

    id:number

    name:string

    price:number

}



export const useCartStore = defineStore('cart', {


    state:()=>({


        products: [

            {
                id:1,
                name:'Laptop',
                price:800
            },


            {
                id:2,
                name:'Phone',
                price:500
            }


        ] as Product[],



        cart: [] as Product[]


    }),



    actions:{


        addToCart(product: Product){


            this.cart.push(product)


        },



        removeFromCart(id:number){


            this.cart =
            this.cart.filter(
                product => product.id !== id
            )


        },



        clearCart(){


            this.cart = []


        }



    },



    getters:{



        totalItems(state){


            return state.cart.length


        },



        totalPrice(state){


            return state.cart.reduce(

                (total, product)=> total + product.price,

                0

            )


        }



    }



})