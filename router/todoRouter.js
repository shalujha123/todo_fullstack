import express from "express";
import {
  createTodo,
  getTodos,
  getTodo,
  updateTodo,
  deleteTodo,
} from "../controller/todoController.js";

const router = express.Router();

router.post("/create-todo", createTodo);
router.get("/get-todos", getTodos);
router.get("/get-todo/:id", getTodo);
router.patch("/update-todo/:id", updateTodo);
router.delete("/delete-todo/:id", deleteTodo);

export default router;
