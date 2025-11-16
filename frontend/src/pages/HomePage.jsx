import React, {useEffect, useState} from "react";
import Header from "../UI/Header";
import Footer from "../UI/Foote";
import Trangchu from "../UI/trangchu";
import axios from "axios";

const HomePage = () =>{
const [data, setData] = useState({
  doanhnghiep: [],
  doanhnghiepDN: [],
  doanhnghiepHCM: [],
  doanhnghiepHN: []
});
  
  useEffect(()=>{
    addDoanhNghiep();
  },[]);
const addDoanhNghiep = async () => {
  try {
    const res = await axios.get("http://localhost:5000/");
    setData(res.data);
  } catch (error) {
    console.error("loi ", error);
  }
};
  return  (
   <div className="page-root min-h-screen w-full relative bg-[#fff7ed]">
      {/* Background/}
      { <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
            linear-gradient(180deg, 
              rgba(255,247,237,1) 0%, 
              rgba(255,237,213,0.8) 25%, 
              rgba(254,215,170,0.6) 50%, 
              rgba(251,146,60,0.4) 75%, 
              rgba(249,115,22,0.3) 100%
            ),
            radial-gradient(circle at 20% 80%, rgba(255,255,255,0.6) 0%, transparent 40%),
            radial-gradient(circle at 80% 20%, rgba(254,215,170,0.5) 0%, transparent 50%),
            radial-gradient(circle at 60% 60%, rgba(252,165,165,0.3) 0%, transparent 45%)         `
        }}
      ></div> */}
      {/* Content */}
      <div className="container relative z-10">
        <Header />    
        <Trangchu data={data}/>
         <Footer />
      </div>
    </div>
  )
  
};

export default HomePage