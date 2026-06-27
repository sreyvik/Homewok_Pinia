import { defineStore } from 'pinia'


interface Todo {
    id: number
    title: string
    completed: boolean
}


export const useTodoStore = defineStore('todo', {


    state: () => ({

        todos: [] as Todo[]

    }),



    actions: {


        addTodo(title: string) {

            this.todos.push({

                id: Date.now(),

                title: title,

                completed: false

            })

        },


        deleteTodo(id: number) {


            this.todos = this.todos.filter(
                todo => todo.id !== id
            )

        },


        toggleTodo(id: number) {


            const todo = this.todos.find(
                todo => todo.id === id
            )


            if(todo){

                todo.completed = !todo.completed

            }


        }


    },



    getters: {


        completedTodos(state) {


            return state.todos.filter(
                todo => todo.completed
            )

        },


        pendingTodos(state) {


            return state.todos.filter(
                todo => !todo.completed
            )

        },


        totalTodos(state) {


            return state.todos.length

        }


    }



})