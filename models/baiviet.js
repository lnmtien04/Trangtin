var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var BaiVietSchema = new Schema({
    TieuDe: String,
    NoiDung: String,
    HinhAnh: String,
    NgayDang: Date,
    LuotXem: Number,
    KiemDuyet: Number,
    ChuDe: { type: Schema.Types.ObjectId, ref: 'ChuDe' },
    TaiKhoan: { type: Schema.Types.ObjectId, ref: 'TaiKhoan' }
});

module.exports = mongoose.model('BaiViet', BaiVietSchema, 'baiviets');