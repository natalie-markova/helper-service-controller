const indexRouter = require("express").Router();
const todosRouter = require("./todos.router");

indexRouter.get("/", (_, res) => {
    res.json({ message: "ok", uptime: process.uptime() })
});

indexRouter.use("/todos", todosRouter);

module.exports = indexRouter;