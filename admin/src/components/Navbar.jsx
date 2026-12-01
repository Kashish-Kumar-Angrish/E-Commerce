import Button from "./Button"
import { assets } from "../assets/assets"

const Navbar = ({ setToken }) => {
  
  const logout = () => {
    setToken('');
  }

  return (
    <div className="flex items-center justify-between py-2 px-[4%]">
        <img className="block w-36 h-auto object-contain" src={assets.logo} alt="Forever Admin Panel" />
        <Button value="logout" type="button" onClick={logout} />
    </div>
  )
}

export default Navbar