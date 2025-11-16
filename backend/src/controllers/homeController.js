const DoanhNghieps = require('../models/DoanhNghiep')

class homeController{
  async home(req, res){
   try{
      const doanhnghiep =  await DoanhNghieps.find({hot: true});
      const doanhnghiepDN =  await DoanhNghieps.find({hot: true, tinh : 'Đà Nẵng'});
      const doanhnghiepHCM =  await DoanhNghieps.find({hot: true, tinh : 'TP.Hồ Chí Minh'});
      const doanhnghiepHN =  await DoanhNghieps.find({hot: true, tinh : 'Hà Nội'});
      return res.status(200).json({
        doanhnghiep,
        doanhnghiepDN,
        doanhnghiepHCM,
        doanhnghiepHN

      });
   }
   catch(error){
   console.error('homeController.home error:', error);
      return res.status(500).json({ error: 'Internal server error' });
   }
  }
  async restaurant(req,res){
    try{
          const doanhnghiep =  await DoanhNghieps.find();
          return res.status(200).json(doanhnghiep);
      }
      catch(error){
      console.error('homeController.home error:', error);
          return res.status(500).json({ error: 'Internal server error' });
      }
  }
  async homestay(req,res){
    try{
          const doanhnghiep =  await DoanhNghieps.find();
          return res.status(200).json(doanhnghiep);
      }
      catch(error){
      console.error('homeController.home error:', error);
          return res.status(500).json({ error: 'Internal server error' });
      }
  }
  async bar(req,res){
    try{
          const doanhnghiep =  await DoanhNghieps.find();
          return res.status(200).json(doanhnghiep);
      }
      catch(error){
      console.error('homeController.home error:', error);
          return res.status(500).json({ error: 'Internal server error' });
      }
  }
  
}

module.exports = new homeController();