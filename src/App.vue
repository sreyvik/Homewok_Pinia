<script setup lang="ts">

import Counter from './components/Counter.vue'
import UserForm from './components/UserForm.vue'
import Todo from './components/Todo.vue'
import Cart from './components/Cart.vue'
import Theme from './components/Theme.vue'

import {useThemeStore} from './stores/themeStore'
import {computed} from 'vue'


const theme = useThemeStore()


const mode = computed(()=>{

return theme.darkMode ? 'dark' : 'light'

})


</script>



<template>


<div :class="mode" class="app">


<header>

<h1>
🚀 Pinia Vue Practice
</h1>

<p>
State Management with Pinia ✨
</p>

</header>



<div class="dashboard">


<section class="card purple">

<Counter/>

</section>



<section class="card blue">

<UserForm/>

</section>



<section class="card green">

<Todo/>

</section>



<section class="card orange">

<Cart/>

</section>



<section class="card theme">

<Theme/>

</section>



</div>



<footer>

Made with ❤️ using Vue 3 + Pinia

</footer>


</div>


</template>





<style scoped>


*{

box-sizing:border-box;

}



.app{


min-height:100vh;

padding:40px;

font-family:

Inter, Arial, sans-serif;


transition:.4s;


}



.light{


background:

linear-gradient(
135deg,
#eef2ff,
#ffffff
);


color:#111;


}



.dark{


background:#111827;

color:white;


}



header{

text-align:center;

margin-bottom:40px;

}



header h1{


font-size:45px;

font-weight:800;


}



header p{

color:#64748b;

font-size:18px;


}



.dashboard{


display:grid;


grid-template-columns:

repeat(auto-fit,minmax(320px,1fr));


gap:30px;


}



.card{


background:white;


border-radius:25px;


padding:30px;


box-shadow:

0 20px 40px rgba(0,0,0,.08);


transition:.3s;


}



.card:hover{


transform:translateY(-8px);


}



.dark .card{


background:#1f2937;

color:white;


}



.purple{


border-top:8px solid #6366f1;


}


.blue{


border-top:8px solid #0ea5e9;


}


.green{


border-top:8px solid #10b981;


}


.orange{


border-top:8px solid #f97316;


}



.theme{


border-top:8px solid #8b5cf6;


}



footer{


margin-top:50px;


background:white;


padding:25px;


border-radius:20px;


text-align:center;


box-shadow:
0 10px 30px rgba(0,0,0,.08);


}



.dark footer{


background:#1f2937;


}



</style>