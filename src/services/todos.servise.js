const { Todos } = require("../../db/models")
const cleanupService = require("./cleanup.servise")

const todoService = {
    createTodo: async (title, contetn, author_id) => {
        try {
            const rawTodo = await Todos.create({ title, contetn, author_id, isDone: false })
            const todo = rawTodo.get()
            delete todo.createdAt
            delete todo.updatedAt   
            return todo  
        } catch(error) {
            console.log("ERR create:", error);
            return;
        }
    },
    gitTodoById: async (id) => {
        try {
            const rawTodo = await Todos.findByPk(Number(id))
            const todo = rawTodo.get()
            const cleanTodo = cleanupService.getRidFromProperties(['createdAt', 'updatedAt', 'id'], todo)
            // delete todo.createdAt
            // delete todo.updatedAt
            return cleanTodo 
        } catch(error) {
            console.log("ERR get:", error);
            return;
        }
    },
    findAllTodos: async () => {
        try {
            const todos = await Todos.findAll({ attributes: [ "id", "title", "contetn", "author_id", "isDone"] })
            return todos  
        } catch(error) {
            console.log("ERR getAll:", error);
            return;
        }
    },
    updateTodos: async (id, data) => {
        try {
            const { title, contetn, isDone, author_id } = data
            await Todos.update({ title, contetn, isDone, author_id }, { where: { id: Number(id) } })
            return;
        } catch(error) {
            console.log("ERR update:", error);
            return;
        }
    },
    deleteTodos: async (id) => {
        try {
            await Todos.destroy( { where: { id: Number(id) } })
            return;
        } catch(error) {
            console.log("ERR delete:", error);
            return;
        }
    }
}

module.exports = todoService