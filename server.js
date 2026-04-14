const express = require("express");
const serverConfig = require("./serverConfig");
const indexRouter = require("./src/routes/index.router");

const app = express();
const PORT = process.env.PORT || 6001;

serverConfig(app);

app.use("/", indexRouter);

app.listen(PORT, () => {
    console.log("server started on port: ", PORT)
}); 