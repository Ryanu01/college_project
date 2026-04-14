import banner from '../assets/l1.jpeg'


export default function Login() {
  return <div>
    <div className="flex justify-evenly m-10">
      <div>
        <img src={banner} width={"1000px"} alt="banner" />
      </div>
      <div className='pt-10'>
        <div className='flex flex-col justify-center'>

          <div className='flex justify-center text-5xl font-bold'>
            Welcome back!
          </div>
          <div className=' pt-4'>
            Explore, register, and participate in a wide range of college events designed to inspire growth, creativity, and collaboration.
          </div>
        </div>

        <div className='p-50'>
          Button here
        </div>
      </div>
    </div>
  </div>
}
