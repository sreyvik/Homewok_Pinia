<script setup>

import {useUserStore} from '@/stores/userStore'

const user = useUserStore()


</script>



<template>


<h2>User Form</h2>


<input 
placeholder="Name"
@input="user.updateName($event.target.value)"
>


<input 
placeholder="Age"
type="number"
@input="user.updateAge($event.target.value)"
>


<input 
placeholder="Email"
@input="user.updateEmail($event.target.value)"
>



<h3>
{{user.name}}
{{user.age}}
{{user.email}}
</h3>


</template>
<style scoped>


input{


width:100%;

padding:12px;

margin:8px 0;


border-radius:12px;

border:1px solid #ddd;


font-size:15px;


}


h2{

color:#0ea5e9;

}



</style>    