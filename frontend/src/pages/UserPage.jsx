import React, { useEffect, useRef, useState } from 'react'
import Footer from '../UI/Foote'
import UserHeader from '../UI/UserHeader'
import Trangchu from '../UI/trangchu'
 

 const UserInterface = () => {
     

    return (
        <div className="page-root min-h-screen w-full relative bg-[#fff7ed]">
            <UserHeader />
             <Trangchu/>
            <Footer />
            
        </div>

    )
}
export default UserInterface