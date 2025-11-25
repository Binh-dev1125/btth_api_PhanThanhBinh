import express from "express";
import { getUsers } from "../controllers/userController.js";
import { getEmployees } from "../controllers/employeeController.js";

import updateAccount, { getAccountByMoTa, getAccountByTenTK, addAccount, addAccount1,addAccountByIndex, updateAccount1,deleteAccount } 
from "../controllers/taikhoanController.js";

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Welcome to API route" });
});

// -----------------------taikhoan---------------------------
router.get("/account/:tentk", getAccountByTenTK);
router.get("/account/mota/:mota", getAccountByMoTa);

router.post("/account", addAccount);
router.post("/account1", addAccount1);
router.post("/accountbyindex", addAccountByIndex);

router.put("/account/:tenTK", updateAccount);
router.put("/account1/:tenTK", updateAccount1);

router.delete("/account/:tenTK", deleteAccount);
// -----------------------users---------------------------
// Route: GET /api/users
router.get("/users/", getUsers);
// Route: GET /api/users/:id
// -----------------------employees---------------------------
router.get("/Employees/", getEmployees);
router.get("/Employees/:phone", EmployeeRepo.getEmployee_ByPhone);
router.get("/Employees/:tenNV", EmployeeRepo.getNhanVien_TenNV);
router.get("/Employees/:tenNV/:gt/:sdt", EmployeeRepo.getNhanVien_TenNV_GT_SDT);
router.get("/Employees/:tenNV/:sdt", EmployeeRepo.getNhanVien_TenNV_SDT);


export default router;
