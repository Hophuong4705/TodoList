import express from "express";
import Category from "../models/categories.js";
import generic from "../controllers/generic.js";

const router = express.Router();

// Sử dụng hàm generic để tạo nhanh CRUD
router.post("/", generic.create(Category));
router.get("/", generic.getAll(Category));
router.put("/:id", generic.update(Category));
router.delete("/:id", generic.delete(Category));

export default router;