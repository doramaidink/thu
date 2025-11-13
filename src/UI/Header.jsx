import React from 'react'

const Header = () => {
    return (
       <div className='Header-1'>
        <div className="Header-List">
           <img  src="/img/list.png" alt="" />
           </div>
           <div className="seach">
            <img src="img/search.png" alt="" />
            <input  placeholder='Search' />
           </div>
           <div className="Header-Logo">
           <h1>Just</h1>
           </div>
        </div>
    )
}
export default Header