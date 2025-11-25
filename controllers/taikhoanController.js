// import { successResponse, errorResponse } from "../helpers/response.js";

// src/controllers/taikhoanController.js
import { accounts } from "../model/taikhoan.js";

// Lấy tất cả tai khoan
export const getAllAccounts = (req, res) => {
  res.status(200).json(accounts);
};

// Lấy tai khoan theo ten tai khoan
export const getAccountByTenTK = (req, res) => {
  const tentk = req.params.tentk;
  const account = accounts.find((u) => u.TenTK === tentk);

  if (!account) {
    res.status(404).json({
      status: 404,
      message: `Account by ${tentk} not found!`,
    });
  }

  res.status(200).json(account);
};

// Lấy thông tin các tài khoản chứa nội dung mô tả
export const getAccountByMoTa = (req, res) => {
  const mota = req.params.mota;
  const list = accounts.filter(u => u.MoTa.includes(mota));
  if(list.length === 0) return res.json(null);
    res.json(list);
}

// Kiểm tra tài khoản và mật khẩu có hợp lệ


// Thêm thông tin tài khoản
export const addAccount = (req, res) => {
  const { TenTK, MatKhau, MoTa } = req.body;
  const newAccount = { TenTK, MatKhau, MoTa };
  accounts.push(newAccount);
  res.status(201).json(newAccount);
};

// Sửa thông tin tài khoản
export default (req, res) => {
  const username = req.params.tentk;
  const acc = accounts.find(u => u.TenTK === username);
  acc.MatKhau = req.body.MatKhau;
  acc.MoTa = req.body.MoTa;
  res.status(200).json(acc);
};


// Thêm thông tin tài khoản với: tham số là 1 tài khoản vào cuối 
// (kiểm tra khóa chính tên TK nếu có có r=> null, còn lại return DS sau khi thêm cuối)
export const addAccount1 = (req, res) => {
  const { TenTK, MatKhau, MoTa } = req.body;
  // kiểm tra khóa chính
  const exist = accounts.find(u => u.TenTK === TenTK);

  if(exist) {
    return res.json(null);
  }

  const newAccount = { TenTK, MatKhau, MoTa };
  accounts.push(newAccount);

  res.json(accounts);
};

// Thêm thông tin tài khoản với: tham số là 1 tài khoản tại index(index<0 or index> length or kiểm tra khóa chính tên TK nếu có có r=> null, 
// còn lại return DS  sau khi thêm tại index)
export const addAccountByIndex = (req, res) => {
  const { TenTK, MatKhau, MoTa, index } = req.body;
  if (index < 0 || index > account.length) return res.json(null);
  const exist = account.find(u => u.TenTK === TenTK);
  if (exist) return res.json(null);

  const newAccount = { TenTK, MatKhau, MoTa };
  // thêm tại vị trí index
  account.splice(index, 0, newAccount);

  res.json(accounts);
};


// Sửa thông tin tài khoản với parameter là tenTK, TT mới MK và mo tả.
//  Nếu TenTK ko có=> null, còn lại => DS TK sau khi sửa
export const updateAccount1 = (req, res) => {
  const username = req.params.tenTK;
  const acc = accounts.find(u => u.TenTK === username);

  if(!acc) {
    return res.json(null);
  }

  acc.MatKhau = req.body.MatKhau;
  acc.MoTa = req.body.MoTa;

  res.json(accounts);
};

// Xóa thông tin tài khoản
export const deleteAccount = (req, res) => {
  const username = req.params.tenTK;
  const index = accounts.findIndex(u => u.TenTK === username);
  const removed = accounts.splice(index, 1);
  res.status(200).json(removed[0]);
};
