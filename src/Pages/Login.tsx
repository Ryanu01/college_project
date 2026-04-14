import { Button } from '@/components/ui/button'
import banner from '../assets/l1.jpeg'
import { Input } from "@/components/ui/input"


export default function Login() {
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
            <Input className="border-black border-2 h-15 w-110 rounded-4xl text-center placeholder:text-black placeholder:text-xl"  type="text" placeholder='Username'/>
          </div>
          <div className='pt-10'>
            <Input className="border-black border-2 h-15 w-110 rounded-4xl text-center placeholder:text-black placeholder:text-xl"  type="text" placeholder='Password'/>
          </div>
          <div className='pt-15'>
            <Button className="h-15 w-110 rounded-4xl">Login</Button>
          </div>
        </div>
      </div>
    </div>
  </div>
}
