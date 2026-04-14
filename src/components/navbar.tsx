import { User } from "lucide-react"
import logo from "../assets/logo.png"
import { NavLink } from "react-router-dom"
import BeautyBox from "./custom-box"
export function Navbar() {
  const getClass = ({ isActive }: { isActive: boolean }) =>
    isActive ? "text-black" : "text-gray-600 hover:text-black";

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

      <div className="flex gap-16 text-lg font-medium items-center">
        <NavLink to="/events">
          {({ isActive }) =>
            isActive ? (
              <BeautyBox color="bg-pink-400" text="Registration" />
            ) : (
              <span className={getClass({ isActive })}>Registration</span>
            )
          }
        </NavLink>

        <NavLink to="/schedule">
          {({ isActive }) =>
            isActive ? (
              <BeautyBox color="bg-yellow-300" text="Schedule" />
            ) : (
              <span className={getClass({ isActive })}>Schedule</span>
            )
          }
        </NavLink>

        <NavLink to="/contact">
          {({ isActive }) =>
            isActive ? (
              <BeautyBox color="bg-green-400" text="Contact" />
            ) : (
              <span className={getClass({ isActive })}>Contact</span>
            )
          }
        </NavLink>

        <NavLink to="/about">
          {({ isActive }) =>
            isActive ? (
              <BeautyBox color="bg-blue-300" text="About Us" />
            ) : (
              <span className={getClass({ isActive })}>About Us</span>
            )
          }
        </NavLink>

      </div>

      <div className="flex items-center">
        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
          <User />
        </div>
      </div>

    </nav>
  )
}