import { User } from "lucide-react"
import logo from "../assets/logo.png" 
export function Navbar() {
  return (
    <nav style={{
        backgroundColor: "#EAE4DF"
    }} className="w-full flex items-center px-6 py-3  justify-between">
      
      <div className="flex items-center">
        <img
          src={logo}
          alt="logo"
          className="h-20 w-auto object-contain"
        />
      </div>

      <div className="flex gap-16 text-lg font-medium">
        <a href="#" className="hover:text-gray-600">Registration</a>
        <a href="#" className="hover:text-gray-600">Schedule</a>
        <a href="#" className="hover:text-gray-600">Contact</a>
        <a href="#" className="hover:text-gray-600">About Us</a>
      </div>

      <div className="flex items-center">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
          <User />
        </div>
      </div>

    </nav>
  )
}