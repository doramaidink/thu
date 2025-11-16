const mongoose = require('mongoose');
const slug = require('mongoose-slug-generator');


const Schema = mongoose.Schema;

const NguoiDung = new Schema({
  tenTaiKhoan: {type:String},
  hoTen: {type: String, maxLength: 255 },
  soDienThoai: {type:String},
  matKhau: {type:String},
  vaiTro:{type: String},
  trangThai:{type: String},
  image:{type:String},
  slug: { type: String, slug: 'tenTaiKhoan', unique : true},
}, {
  timestamps: true,
});


//add plugin
mongoose.plugin(slug);

module.exports = mongoose.model('NguoiDung', NguoiDung);