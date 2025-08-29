import express from "express";
import { createUser, getAllUsers, findUserById } from "../services/usersService.js";
import { todos } from "../db/Todo.js";

const router = express.Router();


router.post("/", (req, res) => {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ error: "Missing fields" });
  }
  const user = createUser({ username, email, password });
  const { password: _, ...safe } = user;
  res.status(201).json(safe);
});


router.get("/", (req, res) => {
  res.json(getAllUsers());
});

router.get("/:id/todos", (req, res) => {
  const user = findUserById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });

  const userTodos = todos.filter(t => t.userId === user.id);
  res.json(userTodos);
});

export default router;
