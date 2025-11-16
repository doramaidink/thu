const mongoose = require('mongoose');
const slug = require('mongoose-slug-generator');


const Schema = mongoose.Schema;

const DoanhNghiep = new Schema({
  tenTaiKhoan: {type:String},
  matKhau: {type:String},
  tenDoanhNghiep:{type:String},
  moTa:{type:String},
  diachi:{type:String},
  sale:{type: Number},
  soDienThoai:{type:String},
  image:{type:String},
  loaiDoanhNghiep:{type:String},
  tinh:{type:String},
  hot:{type: Boolean,default: false},
  images:{type:Array},
  tomLuoc:{type:String},
  trangThai:{type:String},
  vaiTro:{type: String},
  slug: { type: String, slug: 'tenTaiKhoan', unique : true},
}, {
  timestamps: true,
});


//add plugin
mongoose.plugin(slug);

module.exports = mongoose.model('DoanhNghiep', DoanhNghiep);