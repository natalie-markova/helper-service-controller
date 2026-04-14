const { Todos } = require("../../db/models");
const todoService = require("../services/todos.servise");

const todosController = {
    getAllTodos: async (req, res) => {
        try {
            const todos = await todoService.findAllTodos()
            res.json({ todos, uptime: process.uptime() })
        } catch (error) {
            res.status(410).end()
            return;
        }
    },
    getExactTodo: async (req, res) => {
        const { id } = req.params
        try {
            const todo = await todoService.gitTodoById(id)
            res.json({ todo, uptime: process.uptime() })
        } catch (error) {
            res.status(410).end()
            return;
        }
    },
    addTodo: async (req, res) => {
        const { title, contetn, author_id } = req.body
        if (!title && !contetn) {
            res.status(400).end()
            return;
        }
        try {
            const todo = await todoService.createTodo(title, contetn, author_id)
            res.json({ todo, uptime: process.uptime() })
        } catch (error) {
            res.status(410).end()
            return;
        }
    },
    updateTodo: async (req, res) => {
        const { title, contetn, isDone, author_id } = req.body
        const { id } = req.params
        try {
            await todoService.updateTodos(id, { title, contetn, isDone, author_id })
            res.json({ message: "okay", uptime: process.uptime() })
        } catch (error) {
            res.status(410).end()
            return
        }
    },
    deleteTodo: async (req, res) => {
        const { id } = req.params
        try {
            await todoService.deleteTodos(id)
            res.json({ message: "okay", uptime: process.uptime() })
        } catch (error) {
            res.status(410).end()
            return
        }
    }
}

module.exports = todosController