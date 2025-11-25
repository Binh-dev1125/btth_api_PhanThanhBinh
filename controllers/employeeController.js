import { EmployeeRepo } from "../repositories/employee.js";

export const getEmployees = async (req, res) => {
  try {
    const employees = await EmployeeRepo.getEmployees();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

