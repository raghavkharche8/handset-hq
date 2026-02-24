import { pgTable, text, serial, integer, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// We define the tables for strong typing in the frontend, 
// even though we are using mock data and no real DB.

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull().unique(),
  name: text("name").notNull(),
  password: text("password").notNull(),
  role: text("role").notNull(), // 'owner' | 'employee'
  status: text("status").notNull().default("active"),
  lastActive: timestamp("last_active"),
});

export const devices = pgTable("devices", {
  id: serial("id").primaryKey(),
  imei: text("imei").notNull(),
  brand: text("brand").notNull(),
  model: text("model").notNull(),
  storage: text("storage").notNull(),
  color: text("color").notNull(),
  grade: text("grade").notNull(), // A, B, C, D
  status: text("status").notNull(), // 'In Stock', 'Under Repair', 'Sold'
  buyPrice: integer("buy_price").notNull(),
  repairCost: integer("repair_cost").notNull().default(0),
  sellPrice: integer("sell_price"),
  daysInStock: integer("days_in_stock").notNull().default(0),
  condition: jsonb("condition").notNull(),
  sellerInfo: jsonb("seller_info").notNull(),
  addedAt: timestamp("added_at").defaultNow(),
});

export const sales = pgTable("sales", {
  id: serial("id").primaryKey(),
  deviceId: integer("device_id").notNull(),
  buyerName: text("buyer_name").notNull(),
  buyerPhone: text("buyer_phone").notNull(),
  paymentMethod: text("payment_method").notNull(),
  finalPrice: integer("final_price").notNull(),
  discount: integer("discount").notNull().default(0),
  warranty: text("warranty").notNull(),
  soldById: integer("sold_by_id").notNull(),
  date: timestamp("date").defaultNow(),
});

export const repairs = pgTable("repairs", {
  id: serial("id").primaryKey(),
  deviceId: integer("device_id").notNull(),
  issue: text("issue").notNull(),
  partsUsed: jsonb("parts_used").notNull(),
  laborCost: integer("labor_cost").notNull(),
  totalCost: integer("total_cost").notNull(),
  status: text("status").notNull(), // 'Pending', 'In Progress', 'Completed'
  assignedToId: integer("assigned_to_id"),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
});

// Zod schemas
export const insertDeviceSchema = createInsertSchema(devices);
export const insertSaleSchema = createInsertSchema(sales);
export const insertRepairSchema = createInsertSchema(repairs);
export const insertUserSchema = createInsertSchema(users);

// Types
export type Device = typeof devices.$inferSelect;
export type InsertDevice = z.infer<typeof insertDeviceSchema>;
export type Sale = typeof sales.$inferSelect;
export type InsertSale = z.infer<typeof insertSaleSchema>;
export type Repair = typeof repairs.$inferSelect;
export type InsertRepair = z.infer<typeof insertRepairSchema>;
export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;
