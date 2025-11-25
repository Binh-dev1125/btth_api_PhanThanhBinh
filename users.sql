create database NodeAPI;

USE NodeAPI;

CREATE TABLE Users (
    id INT PRIMARY KEY,
    name NVARCHAR(100),
    email VARCHAR(100),
    phone VARCHAR(20)
);

create table Employees (
	maNV INT primary key,
    tenNV nvarchar(100) NOT NULL,
    GioiTinh char(10),
    NgaySinh date,
    Email char(30),
    SDT int
);

INSERT INTO Users (id, name, email, phone) VALUES
(1, N'Haleemah Redfern', 'Email1@mail.com', '01111111'),
(2, N'Aya Bostock', 'Email2@mail.com', '02222222'),
(3, N'Sohail Perez', 'Email3@mail.com', ''),
(4, N'Merryn Peck', 'Email4@mail.com', '04444444'),
(5, N'Cairon Reynolds', 'Email5@mail.com', '');

INsert Into Employees (maNV, tenNV, GioiTinh, NgaySinh, Email, SDT) Values
(1, 'Nguyen Van Quyet', 'Nam', '2000-12-10', 'Quyet2000@gmail.com', '0928479238'),
(2,  'Nguyen Thi Hai Nang',      'Nu',  '1998-05-22', 'HaiNang98@gmail.com',      '0912345678'),
(3,  'Tran Van Hau',             'Nam', '1995-09-15', 'HauPro95@gmail.com',       '0987654321'),
(4,  'Pham Minh Tien',           'Nam', '2001-02-08', 'TienMinh01@gmail.com',     '0944556677'),
(5,  'Le Hoang Diep',            'Nu',  '1999-11-30', 'DiepHoang99@gmail.com',    '0938899776'),
(6,  'Vu Van Nam',               'Nam', '1997-04-10', 'NamVu97@gmail.com',        '0971122334'),
(7,  'Bui Thi Thu Trang',        'Nu',  '2002-03-19', 'TrangThu02@gmail.com',     '0902233445'),
(8,  'Hoang Gia Bao',            'Nam', '1996-07-01', 'GiaBao96@gmail.com',       '0989445566'),
(9,  'Tran Kim Oanh',            'Nu',  '2000-01-25', 'OanhKim2000@gmail.com',    '0911778899'),
(10, 'Nguyen Hoai Phuong',       'Nu',  '1994-08-17', 'PhuongHoai94@gmail.com',   '0967788991');

select * from Users;
select * from Employees

-- UPDATE Users
-- SET name = 'Cong choa'
-- WHERE id = 1;

