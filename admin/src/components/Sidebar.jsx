import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'

const Sidebar = () => {
    return (
        <div className='w-[18%] h-screen border-r-2 '>

            <div className='flex flex-col gap-4 pt-6 pl-[20%] text-[16px]'>

                <NavLink className='flex items-center gap-3 border bg-gray-200 border-r-0 px-3 py-2 rounded-lg' to="/add">
                    <img className='w-5 h-5 ' src={assets.add_icon} alt="Add"></img>
                    <p className='hidden md:block'>Add Items</p>
                </NavLink>
                <NavLink className='flex items-center gap-3 border bg-gray-200 border-r-0 px-3 py-2 rounded-lg' to="/orders">
                    <img className='w-5 h-5 ' src={assets.order_icon} alt="Orders"></img>
                    <p className='hidden md:block'>List Items</p>
                </NavLink>
                <NavLink className='flex items-center gap-3 border bg-gray-200 border-r-0 px-3 py-2 rounded-lg' to="/parcels">
                    <img className='w-5 h-5 ' src={assets.parcel_icon} alt="Parcels"></img>
                    <p className='hidden md:block'>Orders</p>
                </NavLink>

            </div>

        </div>
    )
}

export default Sidebar