<script setup lang="ts">

import { useThemeStore } from '@/stores/themeStore'


const theme = useThemeStore()


</script>


<template>


<div class="theme-box">


<button @click="theme.toggleTheme">

🌙 Toggle Theme

</button>


<h3 v-if="theme.darkMode">

Dark Mode

</h3>


<h3 v-else>

Light Mode

</h3>


</div>


</template>



<style scoped>


button{


width:100%;


padding:15px;


border:none;


border-radius:15px;


background:#8b5cf6;


color:white;


font-size:18px;


font-weight:bold;


cursor:pointer;


}



button:hover{


opacity:.8;


}


h2{

color:#8b5cf6;


}


</style>