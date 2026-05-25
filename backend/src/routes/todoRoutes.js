import { Router } from "express";
import { addTodo, delTodo, getTodo } from "../controller/todoController.js";


const router = Router();

router.get("/todo", getTodo);
router.post("/todo", addTodo);
router.delete("/todo/:id", delTodo);

export default router;