var mongoose = require('mongoose');
var Schema = mongoose.Schema;

var ChuDeSchema = new Schema({
    TenChuDe: String,
    TenKhongDau: String,
    KichHoat: Number
});

module.exports = mongoose.model('ChuDe', ChuDeSchema, 'chudes');