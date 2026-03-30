var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var TaiKhoanSchema = new Schema({
    HoVaTen: String,
    Email: String,
    HinhAnh: String,
    TenDangNhap: String,
    MatKhau: String,
    KichHoat: { type: Number, default: 1 },
    QuyenHan: { type: Number, default: 0 }
});

module.exports = mongoose.model('TaiKhoan', TaiKhoanSchema, 'taikhoans');