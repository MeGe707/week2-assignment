import express from "express";
import {
  createTodo,
  getAllTodos,
  findTodoById,
  updateTodo,
  patchTodo,
  deleteTodo,
} from "../services/todosService.js";

const router = express.Router();


router.get("/", (req, res) => {
  res.json(getAllTodos());
});


router.get("/:id", (req, res) => {
  const todo = findTodoById(req.params.id);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});


router.post("/", (req, res) => {
  const { title, description, userId } = req.body;
  if (!title || !description || !userId) {
    return res.status(400).json({ error: "Missing fields" });
  }
  const todo = createTodo({ title, description, userId });
  res.status(201).json(todo);
});


router.put("/:id", (req, res) => {
  const { title, description, completed, userId } = req.body;
  if (!title || !description || completed === undefined || !userId) {
    return res.status(400).json({ error: "Missing fields" });
  }
  const todo = updateTodo(req.params.id, { title, description, completed, userId });
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});


router.patch("/:id", (req, res) => {
  const todo = patchTodo(req.params.id, req.body);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
});


router.delete("/:id", (req, res) => {
  const success = deleteTodo(req.params.id);
  if (!success) return res.status(404).json({ error: "Todo not found" });
  res.sendStatus(204);
});

export default router;
