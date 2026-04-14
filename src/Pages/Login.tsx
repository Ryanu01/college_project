import { Button } from '@/components/ui/button'
import banner from '../assets/l1.jpeg'
import { Input } from "@/components/ui/input"
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Login() {

  const navigate = useNavigate()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [isDisabled, setIsDisabled] = useState(true)
  function checkUsername(username: string) {
    if (username.length === 0) {
      return false
    }
    return true
  }

  function checkPassword(password: string) {
    if(password.length === 0 || password.length < 8) {
        return false;
      }
      return true
    }
  

  useEffect(() => {
    const validUsername = checkUsername(username)
    const validPassword = checkPassword(password) 

    if(validUsername && validPassword) {
      setIsDisabled(false)
    }else {
      setIsDisabled(true)
    }
  }, [password, username]) 

  return <div>
    <div className="flex justify-evenly m-10">
      <div>
        <img src={banner} width={"1000px"} alt="banner" />
      </div>
      <div className='pt-15'>
        <div className='flex flex-col justify-center'>

          <div className='flex justify-center text-5xl font-bold'>
            Welcome back!
          </div>
          <span className=' pt-4'>
            Explore, register, and participate
            in a wide range of college events designed to inspire growth, creativity, and collaboration.
          </span>
        </div>

        <div className='pt-40 pl-5'>
          <div className='flex flex-col'>
            <Input className="border-black border-2 h-15 w-110 rounded-4xl text-center placeholder:text-black placeholder:text-xl"  type="text"
            onChange={(e) => {
              setUsername(e.target.value)
            }}
            placeholder='Username'/>
          </div>
          <div className='pt-10'>
            <Input required={true} className="border-black border-2 h-15 w-110 rounded-4xl text-center placeholder:text-black placeholder:text-xl"  type="password" minLength={8}
            onChange={(e) => {
              setPassword(e.target.value)
            }}
            placeholder='Password'/>
          </div>
          <div className='pt-15'>
            <Button
            disabled={isDisabled}
            onClick={() => {
              localStorage.setItem("username", username)
              localStorage.setItem("password", password)
              navigate("/home")
            }}
            
            className={`h-15 w-110 rounded-4xl ${
              isDisabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
            }`}
          >
            Login
          </Button>
            
            
          </div>
        </div>
      </div>
    </div>
  </div>
}
