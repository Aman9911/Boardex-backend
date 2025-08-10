import express from "express";
import Board from "../models/Board";
import { Task } from "../models/Task";
import mongoose from "mongoose";

const router = express.Router();

// CREATE board
router.post("/", async (req, res) => {
  try {
    const { name, description } = req.body;
    const newBoard = await Board.create({ name, description });
    res.status(201).json(newBoard);
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined, 
  });
  }
});

// GET all boards
router.get("/", async (req, res) => {
  try {
    const boards = await Board.find();
    res.json(boards);
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined, 
  });
  }
});

// GET single board by ID
router.get("/:id", async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    if (!board) return res.status(404).json({ message: "Board not found" });
    res.json(board);
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined, // send stack trace only in dev
  });
  }
});

// UPDATE board
router.put("/:id", async (req, res) => {
  try {
    const { name, description } = req.body;
    const updatedBoard = await Board.findByIdAndUpdate(
      req.params.id,
      { name, description },
      { new: true }
    );
    if (!updatedBoard)
      return res.status(404).json({ message: "Board not found" });
    res.json(updatedBoard);
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined, // send stack trace only in dev
  });
  }
});

// DELETE board
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // Delete the board
    const board = await Board.findByIdAndDelete(id);
    if (!board) {
      return res.status(404).json({ message: "Board not found" });
    }

    // Delete all tasks with the same boardId
    await Task.deleteMany({ boardId: new mongoose.Types.ObjectId(id) });

    res.json({ message: "Board and related tasks deleted successfully" });
  } catch (err) {
    res.status(500).json({
    success: false,
    message: err instanceof Error ? err.message : 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err : undefined, // send stack trace only in dev
  });
  }
});

export default router;
