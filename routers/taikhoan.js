var express = require('express');
var router = express.Router();
var bcrypt = require('bcryptjs');
var TaiKhoan = require('../models/taikhoan');

// GET: Danh sách tài khoản
router.get('/', async (req, res) => {
	var tk = await TaiKhoan.find();
	res.render('taikhoan', {
		title: 'Danh sách tài khoản',
		taikhoan: tk
	});
});

// GET: Thêm tài khoản
router.get('/them', async (req, res) => {
	res.render('taikhoan_them', {
		title: 'Thêm tài khoản'
	});
});

// POST: Thêm tài khoản
router.post('/them', async (req, res) => {
	var salt = bcrypt.genSaltSync(10);
	var data = {
		HoVaTen: req.body.HoVaTen,
		Email: req.body.Email,
		HinhAnh: req.body.HinhAnh,
		TenDangNhap: req.body.TenDangNhap,
		MatKhau: bcrypt.hashSync(req.body.MatKhau, salt)
	};
	await TaiKhoan.create(data);
	res.redirect('/taikhoan');
});

// GET: Sửa tài khoản
router.get('/sua/:id', async (req, res) => {
	var id = req.params.id;
	var tk = await TaiKhoan.findById(id);
	res.render('taikhoan_sua', {
		title: 'Sửa tài khoản',
		taikhoan: tk
	});
});

// POST: Sửa tài khoản
router.post('/sua/:id', async (req, res) => {
    var id = req.params.id;
    var salt = bcrypt.genSaltSync(10);
    var data = {
        HoVaTen: req.body.HoVaTen,
        Email: req.body.Email,
        HinhAnh: req.body.HinhAnh,
        TenDangNhap: req.body.TenDangNhap,
        QuyenHan: parseInt(req.body.QuyenHan),   // chuyển sang số
        KichHoat: parseInt(req.body.KichHoat)    // chuyển sang số
    };
    if(req.body.MatKhau)
        data['MatKhau'] = bcrypt.hashSync(req.body.MatKhau, salt);
    await TaiKhoan.findByIdAndUpdate(id, data);
    res.redirect('/taikhoan');
});

// GET: Xóa tài khoản
router.get('/xoa/:id', async (req, res) => {
	var id = req.params.id;
	await TaiKhoan.findByIdAndDelete(id);
	res.redirect('/taikhoan');
});

// GET: Hồ sơ cá nhân
router.get('/hoso', async (req, res) => {
    if (!req.session.MaNguoiDung) {
        req.session.error = 'Vui lòng đăng nhập để xem hồ sơ.';
        return res.redirect('/dangnhap');
    }
    var tk = await TaiKhoan.findById(req.session.MaNguoiDung);
    if (!tk) {
        req.session.error = 'Không tìm thấy tài khoản.';
        return res.redirect('/dangnhap');
    }
    res.render('hoso', {
        title: 'Hồ sơ cá nhân',
        taikhoan: tk
    });
});
module.exports = router;