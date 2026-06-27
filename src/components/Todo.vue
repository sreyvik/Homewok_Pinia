<script setup>

import {ref} from 'vue'

import {useTodoStore} from '@/stores/todoStore'


const todo = useTodoStore()


const text = ref("")


</script>



<template>


<h2>Todo</h2>


<input v-model="text">


<button 
@click="todo.addTodo(text);text=''"
>
Add
</button>



<div 
v-for="item in todo.todos"
:key="item.id"
>


<input 
type="checkbox"
@click="todo.toggleTodo(item.id)"
>


{{item.title}}


<button 
@click="todo.deleteTodo(item.id)"
>
Delete
</button>


</div>



<p>
Total: {{todo.totalTodos}}
</p>


</template>

<style scoped>


input{

padding:12px;

border-radius:12px;

border:1px solid #ddd;

}



button{


background:#10b981;

color:white;


border:none;


padding:12px 18px;


border-radius:12px;


cursor:pointer;


}


h2{

color:#10b981;

}


</style>