const todosRouter = require("express").Router();
const todosController = require('../controllers/todos.conroller')

todosRouter.get("/", todosController.getAllTodos);

todosRouter.get("/:id", todosController.getExactTodo);

todosRouter.post("/", todosController.addTodo);

todosRouter.put("/:id", todosController.updateTodo);

todosRouter.delete("/:id", todosController.deleteTodo);

module.exports = todosRouter;