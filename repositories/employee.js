import { pool } from "../services/mysql.js";

export const EmployeeRepo = {
    getEmployees: async () => {
        const db = await pool;
        const [rows] = await db.query("SELECT * FROM Employees");
        return rows;
    },

    getEmployee_ByPhone: async (phone) => {
        const db = await pool;
        const [rows] = await db.query(
            "SELECT * FROM Employees WHERE Phone = ?",
            [phone]
        );
        return rows;   
    },
//ten nhan viên
    getNhanVien_TenNV: async (tenNV) => {
        const [rows] = await db.execute(
            "SELECT * FROM NHANVIEN WHERE TenNV = ?",
            [tenNV]
        );
        return rows;
    },
//-	Tên nhân viên, Số điện thoại
    getNhanVien_TenNV_SDT: async (tenNV, sdt) => {
        const [rows] = await db.execute(
            "SELECT * FROM NHANVIEN WHERE TenNV = ? AND SDT = ?",
            [tenNV, sdt]
        );
        return rows;
    },

//-	Tên nhân viên, giới tính, Số điện thoại
    getNhanVien_TenNV_GT_SDT: async (tenNV, gt, sdt) => {
        const [rows] = await db.execute(
            "SELECT * FROM NHANVIEN WHERE TenNV = ? AND GioiTinh = ? AND SDT = ?",
            [tenNV, gt, sdt]
        );
        return rows;
    },


    updateEmployee: async (employee) => {
    const db = await pool;
    const [result] = await db.query(
        `UPDATE Employees SET 
           tenNV = ?, 
            gt = ?, 
            sdt = ?, 
         WHERE EmployeeID = ?`,
        [
            employee.tenNV,
            employee.gt,
            employee.sdt,
            employee.maNV
        ]
    );
    return result.affectedRows > 0;
    }
};