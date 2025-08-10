import { Router, Request, Response } from "express";
import { Task } from "../models/Task";
import Board from "../models/Board";
import mongoose from "mongoose";

const router = Router();

// GET all tasks
router.get("/", async (_req: Request, res: Response) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// GET single task by ID
router.get("/by-board/:boardId", async (req, res) => {
  const { boardId } = req.params;

  if (!mongoose.Types.ObjectId.isValid(boardId)) {
    return res.status(400).json({ message: "Invalid boardId" });
  }

  try {
    const tasks = await Task.find({ boardId: new mongoose.Types.ObjectId(boardId) });
    return res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined,
  });
  }
});

// CREATE a task
router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, status, boardId,dueDate,priority } = req.body;

    // Check if board exists before creating task
    const boardExists = await Board.findById(boardId);
    if (!boardExists) {
      return res.status(404).json({ error: "Board not found" });
    }

    const task = await Task.create({ title, status, boardId,dueDate,priority });
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

// UPDATE a task
router.put("/:id", async (req: Request, res: Response) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(400).json({ message: (err as Error).message });
  }
});

// DELETE a task
router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete task", error });
  }
});

export default router;
