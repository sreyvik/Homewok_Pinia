<script setup>

import {useCounterStore} from '@/stores/counterStore'

const counter = useCounterStore()


</script>


<template>

<h2>Counter</h2>


<p>
Count: {{counter.count}}
</p>


<p>
Double: {{counter.doubleCount}}
</p>


<button @click="counter.increment">
+
</button>


<button @click="counter.decrement">
-
</button>


<button @click="counter.reset">
Reset
</button>


</template>
<style scoped>

button{


padding:12px 18px;

border:none;

border-radius:12px;

margin:5px;

cursor:pointer;

font-weight:bold;

background:#6366f1;

color:white;


}


button:hover{

transform:scale(1.05);

}


h2{

color:#6366f1;

}


</style>