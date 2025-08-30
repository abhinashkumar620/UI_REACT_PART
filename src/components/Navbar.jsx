import React from 'react'
import { FaSearch } from "react-icons/fa";
import { IoFilterSharp } from "react-icons/io5";

import './Navbar.css'

const Navbar = () => {
  return (
    <>
        <div>
            <nav className='navbar'>
                <div className="nav-left">
                    WDM
                </div>
                <div className="nav-midel">
                    <div className="midel-left">
                    <p>

                        <FaSearch/>
                    </p>
                        <p>Search Here..</p>
                    </div>
                    <div className="midel-right">
                    <p>

                       <IoFilterSharp />
                    </p>
                        <p>Filters</p>
                    </div>
                </div>
                <div className="nav-rght">
                    <p>Become a Seller</p>
                </div>
            </nav>
        </div>
    </>
  )
}

export default Navbar
