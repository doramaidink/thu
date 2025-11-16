const NguoiDungs = require('../models/NguoiDung')

class loginController{
  dangky(req, res){
   try{
      const NguoiDung =  NguoiDungs.find();
      res.status(200).json(NguoiDungs);
   }
   catch(error){
   console.log("loi")
   }
  }
  dangnhap(req,res){
   try{
      const NguoiDung =  NguoiDungs.find();
      res.status(200).json(NguoiDungs);
   }
   catch(error){
   console.log("loi")
   }
  }
  
}

module.exports = new loginController();