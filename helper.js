СЕРВЕР

// npm init --y
// npm i express nodemon sequelize sequelize-cli pg pg-hstore cors cookie-parser dotenv

//создаем файл server.js
//подключаем библиотеку экспресса, создаем экземпляр приложения, определяем порт
//обработчик гет запроса на ручку /статус с аптайм для отображения времени работы сервера с момента последнего перезапуска 
//включаем слушатель
// const express = require("express");
// const app = express();
// const PORT = process.env.PORT || 5001;
// app.get("/status", (_, res) => {
//     res.json({ message: "ok", uptime: process.uptime() })
// });
// app.listen(PORT, () => {
//     console.log("server started on port: ", PORT)
// }); 

//создание файла serverConfig.js
//подключаем библиотеки експресса, куки-парсера,  корса, экспортируем функцию для настройки мидлваров
//в функции обрабатываем тело запроса в формате JSON, форматы x-www-form-urlencoded, обрабатываем входящие куки
//настраиваем корс для взаимодействия с фронтом: разрешаем только 3000 хост и включаем передачу куки
// const express = require("express");
// const cookieParser = require("cookie-parser");
// const cors = require("cors");
// module.exports = (app) => {
//     app.use(express.json());
//     app.use(express.urlencoded({ extended: true }));
//     app.use(cookieParser());
//     app.use(cors({
//         origin: ["http://localhost:3000"], 
//         credentials: true
//     }));
// };

//чтобы файл serverConfig работал, в server.js подтягиваем его (после основных библиотек)
// const serverConfig = require("./serverConfig");
//следом за подключением библиотек и порта вызываем эту функцию, которая принимает в себя app
// serverConfig(app);

//создаются .env, .env.example, .gitignore с внесением необходимых данных










БАЗА ДАННЫХ
//создаем .sequelizerc для размещения новой БД в одной папке
// const path = require('path');
// module.exports = {
// config: path.resolve('db', 'config', 'database.js'),
// 'models-path': path.resolve('db', 'models'),
// 'seeders-path': path.resolve('db', 'seeders'),
// 'migrations-path': path.resolve('db', 'migrations')
// };

//инициализируем секвалайз, создается каталог папок и файлов db
// npx sequelize init

//в папке db -> config изменяем настройки database.json/database.js
// require('dotenv').config();
// module.exports = {
// development: {
//   use_env_variable: 'DATABASE_URL',
//   dialect: 'postgres'
// },
// test: {
//   use_env_variable: 'DATABASE_URL',
//   dialect: 'postgres'
// },
// production: {
//   use_env_variable: 'DATABASE_URL',
//   dialect: 'postgres'
// },
// };

//файл из папки models с именем index.js не изменять, он типовой










СЕРВЕР
//создаем папку src, в нем папки routes, controllers, services
//в папке routes создаем index.router.js
// const indexRouter = require("express").Router();
// module.exports = indexRouter;

//в server.js подтягиваем роутер и подключаем его использование
// const indexRouter = require("./src/routes/index.router");
// app.use("/", indexRouter);

//основную статусную ручку с server.js переносим в index.router.js, не много изменив её
// indexRouter.get("/", (_, res) => {
//     res.json({ message: "ok", uptime: process.uptime() })
// });










БАЗА ДАННЫХ
//создаем базу данных (имя будет такое же, как указано в файле .evn) 
// npx sequelize db:create;

// npx sequelize model:create --name Todos --attributes title:string,contetn:string,isDone:boolean,author_id:integer

//в файле миграции ставим unique: true для тех значений, которые должны быть уникальными
//прописываем дефолтные значения при необходимости: defaultValue: false
//прописываем в зависимых миграциях для связи с главной таблицей references: { model: "Users", key: "id"}
//исправляем имя миграции (убираем цифры для удобства)
// npx sequelize db:migrate

//прописываем связи в моделях
//hasOne и hasMany - прописывается к первичной моделе (хозяину)
//belongsTo - прописывается у модели вторичной (которую нам надо привязать к основной
//при связи многие ко многим пишем в обоих belongsToMany и прописываем, через какю таблицу связываем (through: "Name")

//если нужно создать seed-файлы (скрипт для начального заполнения базы данных тестовыми или демо-данными)
// npx sequelize seed:generate --name first 
//пример одного сида
// 'use strict';
// /** @type {import('sequelize-cli').Migration} */
// module.exports = {
//   async up (queryInterface, Sequelize) {
//    await queryInterface.bulkInsert('Profiles', [{
//         firstName: 'Боб',
//         lastName: 'Строительный',
//         profilePhotoUrl: 'https://example.com/bob-the-beaver.jpg',
//         city: 'Дуплянск',
//         interests: 'строительство плотин, экология, лесоводство',
//         seeking: 'товарищей по строительству плотин',
//         isAdmin: false,
//         user_id: 1,
//         createdAt: new Date(),
//         updatedAt: new Date()
//     }],{});},
//   async down (queryInterface, Sequelize) {
//     /**
//      * Add commands to revert seed here.
//      *
//      * Example:
//      * await queryInterface.bulkDelete('People', null, {});
//      */
//   }
// };

//команда используется для массового применения всех имеющихся seed-файлов в базе данных
// npx sequelize db:seed:all

//цепочка команд производит полный цикл сброса и восстановления базы данных с применением миграций и заливкой начальных данных.
// npx sequelize db:drop && npx sequelize db:create && npx sequelize db:migrate && npx sequelize db:seed:all










СЕРВЕР
//проверь, что сервер работает
//в pacage.json в скрипт добавим "dev": "nodemon server.js"
// nom run dev

//в папке routes добавляем роутер todos.router.js
// const todosRouter = require("express").Router();
// todosRouter.get("/", (_, res) => {
//     res.json({ message: "ok", uptime: process.uptime() })
// });
// module.exports = todosRouter;

//в index.router.js 
// const todosRouter = require("./todos.router");
// indexRouter.use("/todos", todosRouter);

//далее описываем todos.router, создаем CRUD операции
//для запроса используем http://localhost:6001/todos/1, например.
//полный вариант роутера
// const todosRouter = require("express").Router();
// todosRouter.get("/", async (req, res) => {
//     try {
//         const todos = await Todos.findAll({ attributes: [ "id", "title", "contetn", "author_id", "isDone"] })
//         res.json({ todos, uptime: process.uptime() })
//     } catch (error) {
//         res.status(410).end()
//         return;
//     }
// });
// todosRouter.get("/:id", async (req, res) => {
//     const { id } = req.params
//     try {
//         const rawTodo = await Todos.findByPk(Number(id))
//         const todo = rawTodo.get()
//         delete todo.createdAt
//         delete todo.updatedAt
//         res.json({ todo, uptime: process.uptime() })
//     } catch (error) {
//         res.status(410).end()
//         return;
//     }
// });
// todosRouter.post("/", async (req, res) => {
//     const { title, contetn, author_id } = req.body
//     if (!title && !contetn) {
//         res.status(400).end
//         return;
//     }
//     try {
//         const rawTodo = await Todos.create( {title, contetn, author_id, isDone: false })
//         const todo = rawTodo.get()
//         delete todo.createdAt
//         delete todo.updatedAt
//         res.json({ todo, uptime: process.uptime() })
//     } catch (error) {
//         res.status(410).end()
//         return;
//     }
// });
// todosRouter.put("/:id", async (req, res) => {
//     const { title, contetn, isDone, author_id } = req.body
//     const { id } = req.params
//     try {
//         await Todos.update({ title, contetn, isDone, author_id }, { where: { id: Number(id) } })
//         res.json({ message: "okay", uptime: process.uptime() })
//     } catch (error) {
//         res.status(410).end()
//         return
//     }
// });
// todosRouter.delete("/:id", async (req, res) => {
//     const { id } = req.params
//     try {
//         await Todos.destroy( { where: { id: Number(id) } })
//         res.json({ message: "okay", uptime: process.uptime() })
//     } catch (error) {
//         res.status(410).end()
//         return
//     }
// });
// module.exports = todosRouter;










КОНТРОЛЛЕР - функция, занимается обслуживанием эндпоинта
//в папке контроллета создаем todos.conroller.js
//переносим из todos.router все функции в контроллер.
//в результате роутер будет выглядеть так
// const todosRouter = require("express").Router();
// const { Todos } = require("../../db/models");
// const todosController = require('../controllers/todos.conroller')
// todosRouter.get("/", todosController.getAllTodos);
// todosRouter.get("/:id", todosController.getExactTodo);
// todosRouter.post("/", todosController.addTodo);
// todosRouter.put("/:id", todosController.updateTodo);
// todosRouter.delete("/:id", todosController.deleteTodo);
// module.exports = todosRouter;

//контроллер будет выглядеть так
// const { Todos } = require("../../db/models");
// const todosController = {
//     getAllTodos: async (req, res) => {
//         try {
//             const todos = await Todos.findAll({ attributes: [ "id", "title", "contetn", "author_id", "isDone"] })
//             res.json({ todos, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     getExactTodo: async (req, res) => {
//         const { id } = req.params
//         try {
//             const rawTodo = await Todos.findByPk(Number(id))
//             const todo = rawTodo.get()
//             delete todo.createdAt
//             delete todo.updatedAt
//             res.json({ todo, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     addTodo: async (req, res) => {
//         const { title, contetn, author_id } = req.body
//         if (!title && !contetn) {
//             res.status(400).end()
//             return;
//         }
//         try {
//             const rawTodo = await Todos.create( {title, contetn, author_id, isDone: false })
//             const todo = rawTodo.get()
//             delete todo.createdAt
//             delete todo.updatedAt
//             res.json({ todo, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     updateTodo: async (req, res) => {
//         const { title, contetn, isDone, author_id } = req.body
//         const { id } = req.params
//         try {
//             await Todos.update({ title, contetn, isDone, author_id }, { where: { id: Number(id) } })
//             res.json({ message: "okay", uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return
//         }
//     },
//     deleteTodo: async (req, res) => {
//         const { id } = req.params
//         try {
//             await Todos.destroy( { where: { id: Number(id) } })
//             res.json({ message: "okay", uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return
//         }
//     }
// }
// module.exports = todosController










СЕРВИС - часть работы, которую можно делегировать на одну функцию.
//в папке servises создаем todos.servise.js
//решаем, какие части кода у нас повторяются и переносим их в сервис
//в контроллере
// const { Todos } = require("../../db/models");
// const todoService = require("../services/todos.servise");
// const todosController = {
//     getAllTodos: async (req, res) => {
//         try {
//             const todos = await todoService.findAllTodos()
//             res.json({ todos, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     getExactTodo: async (req, res) => {
//         const { id } = req.params
//         try {
//             const todo = await todoService.gitTodoById(id)
//             res.json({ todo, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     addTodo: async (req, res) => {
//         const { title, contetn, author_id } = req.body
//         if (!title && !contetn) {
//             res.status(400).end
//             return;
//         }
//         try {
//             const todo = await todoService.createTodo(title, contetn, author_id)
//             res.json({ todo, uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return;
//         }
//     },
//     updateTodo: async (req, res) => {
//         const { title, contetn, isDone, author_id } = req.body
//         const { id } = req.params
//         try {
//             await todoService.updateTodos(id, { title, contetn, isDone, author_id })
//             res.json({ message: "okay", uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return
//         }
//     },
//     deleteTodo: async (req, res) => {
//         const { id } = req.params
//         try {
//             await todoService.deleteTodos(id)
//             res.json({ message: "okay", uptime: process.uptime() })
//         } catch (error) {
//             res.status(410).end()
//             return
//         }
//     }
// }
// module.exports = todosController

//в сервисе
// const { Todos } = require("../../db/models")
// const todoService = {
//     createTodo: async (title, contetn, author_id) => {
//         try {
//             const rawTodo = await Todos.create({ title, contetn, author_id, isDone: false })
//             const todo = rawTodo.get()
//             delete todo.createdAt
//             delete todo.updatedAt   
//             return todo  
//         } catch(error) {
//             console.log("ERR create:", error);
//             return;
//         }
//     },
//     gitTodoById: async (id) => {
//         try {
//             const rawTodo = await Todos.findByPk(Number(id))
//             const todo = rawTodo.get()
//             delete todo.createdAt
//             delete todo.updatedAt
//             return todo  
//         } catch(error) {
//             console.log("ERR get:", error);
//             return;
//         }
//     },
//     findAllTodos: async () => {
//         try {
//             const todos = await Todos.findAll({ attributes: [ "id", "title", "contetn", "author_id", "isDone"] })
//             return todos  
//         } catch(error) {
//             console.log("ERR getAll:", error);
//             return;
//         }
//     },
//     updateTodos: async (id, data) => {
//         try {
//             const { title, contetn, isDone, author_id } = data
//             await Todos.update({ title, contetn, isDone, author_id }, { where: { id: Number(id) } })
//             return;
//         } catch(error) {
//             console.log("ERR update:", error);
//             return;
//         }
//     },
//     deleteTodos: async (id) => {
//         try {
//             await Todos.destroy( { where: { id: Number(id) } })
//             return;
//         } catch(error) {
//             console.log("ERR delete:", error);
//             return;
//         }
//     }
// }
// module.exports = todoService

//можно создать сервис для очистки
// const cleanupService = {
//     getRidFromProperties: (props, obj) => {
//         const copy = structuredClone(obj)
        
//         props.forEach(prop => {
//             delete copy[prop]
//         })
        
//         return copy
//     }
// }
// module.exports = cleanupService

//теперь в сервисе можно использовать эту функцию
// const cleanupService = require("./cleanup.servise")
    // gitTodoById: async (id) => {
    //     try {
    //         const rawTodo = await Todos.findByPk(Number(id))
    //         const todo = rawTodo.get()
    //         const cleanTodo = cleanupService.getRidFromProperties(['createdAt', 'updatedAt', 'id'], todo)
    //         // delete todo.createdAt
    //         // delete todo.updatedAt
    //         return cleanTodo 
    //     } catch(error) {
    //         console.log("ERR get:", error);
    //         return;
    //     }
    // },