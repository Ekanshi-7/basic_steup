import React from "react";
import { Link } from "react-router-dom";
const Navbar = () =>
{
    return 
    {
         <div className="stick top-0 bg-amber-100">
            <nav className="bg-white border-gray-200 py-2.5">
                <div className="flex flex-wrap justify-between items-center mx-8">
                    <Link to="/">Home</Link>
                    <div className="flex items-center lg:order-2 gap-x-9">
                    <Link to="/login">Login</Link>
                    <Link to="/signup">Signup</Link>
                    </div>
                </div>
            </nav>
         </div> 
     }
}
export default Navbar;

