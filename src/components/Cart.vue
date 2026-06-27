<script setup>


import {useCartStore} from '@/stores/cartStore'


const cart = useCartStore()


</script>



<template>


<h2>Products</h2>


<div 
v-for="p in cart.products"
:key="p.id"
>


{{p.name}}

{{p.price}}


<button
@click="cart.addToCart(p)"
>
Add
</button>


</div>



<h2>
Cart
</h2>


<div
v-for="item in cart.cart"
:key="item.id"
>


{{item.name}}


<button
@click="cart.removeFromCart(item.id)"
>
Remove
</button>


</div>



<h3>
Items: {{cart.totalItems}}
</h3>


<h3>
Price: {{cart.totalPrice}}
</h3>


</template>
<style scoped>


button{


background:#f97316;


color:white;


border:none;


padding:10px 15px;


border-radius:12px;


cursor:pointer;


}


h2{

color:#f97316;

}


</style>