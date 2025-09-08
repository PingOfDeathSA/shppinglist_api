import { Router } from "express";
import type { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import type { Item } from "../models/items.js";


const router = Router();

// In-memory storage
let items: Item[] = [];

/**
 * GET /items
 * Get all items
 */
router.get("/", (req: Request, res: Response) => {
  res.json({ success: true, data: items });
});

/**
 * GET /items/:id
 * Get a single item by ID
 */
router.get("/:id", (req: Request, res: Response, next: NextFunction) => {
  const item = items.find((i) => i.id === req.params.id);
  if (!item) return next({ status: 404, message: "Item not found" });
  res.json({ success: true, data: item });
});

/**
 * POST /items
 * Add a new item
 */
router.post("/", (req: Request, res: Response, next: NextFunction) => {
  const { name, quantity } = req.body;

  if (!name || quantity === undefined) {
    return next({ status: 400, message: "Name and quantity are required" });
  }

  const newItem: Item = {
    id: uuidv4(),
    name,
    quantity,
    purchased: false,
  };

  items.push(newItem);
  res.status(201).json({ success: true, data: newItem });
});

/**
 * PUT /items/:id
 * Update an item
 */
router.put("/:id", (req: Request, res: Response, next: NextFunction) => {
  const item = items.find((i) => i.id === req.params.id);
  if (!item) return next({ status: 404, message: "Item not found" });

  const { name, quantity, purchased } = req.body;

  if (name !== undefined) item.name = name;
  if (quantity !== undefined) item.quantity = quantity;
  if (purchased !== undefined) item.purchased = purchased;

  res.json({ success: true, data: item });
});

/**
 * DELETE /items/:id
 * Delete an item
 */
router.delete("/:id", (req: Request, res: Response, next: NextFunction) => {
  const index = items.findIndex((i) => i.id === req.params.id);
  if (index === -1) return next({ status: 404, message: "Item not found" });

  items.splice(index, 1);
  res.status(204).send();
});

export default router;
