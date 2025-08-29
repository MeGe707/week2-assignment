import express from "express";
import usersRouter from "./router/usersRouter.js";
import todosRouter from "./router/todosRouter.js";

const app = express();
app.use(express.json());

app.use("/api/users", usersRouter);
app.use("/api/todos", todosRouter);

app.listen(3000, () => console.log("Server running on 3000"));
