import express from "express";
import { 
  getAllCustomers, 
  createCustomer, 
  registerCustomer, 
  loginCustomer,
  deleteCustomer,
  getCustomerStats,
  updateCustomer
} from "../Controllers/customerController.js";

const router = express.Router();

router.get("/", getAllCustomers);
router.post("/", createCustomer);
router.delete("/:id", deleteCustomer);
router.post("/register", registerCustomer);
router.post("/login", loginCustomer);
router.get("/stats/overview", getCustomerStats);
router.put("/:id", updateCustomer);

export default router;