const mongoose = require('mongoose');
const slug = require('mongoose-slug-generator');


const Schema = mongoose.Schema;

const QuanTriVien = new Schema({
  tenTaiKhoan: {type:String},
  matKhau: {type:String},
  vaiTro:{type: String},
  slug: { type: String, slug: 'tenTaiKhoan', unique : true},
}, {
  timestamps: true,
});


//add plugin
mongoose.plugin(slug);

module.exports = mongoose.model('QuanTriVien', QuanTriVien);