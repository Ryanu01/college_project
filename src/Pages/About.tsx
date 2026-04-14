import Footer from "@/components/Footer";
import { Navbar } from "@/components/navbar";
import People from "../assets/people.jpg";
import Hand from "../assets/hand.jpg";

export default function About() {
  return (
    <div>
      <Navbar />

      <div className="flex justify-center border-b-2 border-black mt-5 p-5 text-3xl font-bold">
        About us
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between px-16 py-16 bg-[#f5f5f5] relative">

  
  <div className="flex-1 max-w-2xl">
    <h1 className="text-5xl font-bold mb-6">Sub-Heading</h1>

    <p className=" text-black text-xl mb-4 leading-relaxed">
       We are a passionate team dedicated to creating meaningful and engaging event experiences. 
        Our platform is designed to bring people together — whether it's for learning, networking, 
        or celebrating something special. We believe that every event has the power to inspire, 
        connect, and leave a lasting impact.
    </p>

    <p className=" text-black text-xl leading-relaxed">
      With a focus on simplicity and innovation, we provide an intuitive system for discovering, 
    organizing, and participating in events. From registrations to scheduling, everything is 
    crafted to make the experience smooth and enjoyable for both organizers and attendees.
    </p>
    <p className=" text-black text-xl leading-relaxed">
    Our mission is to build a community where ideas flourish and connections grow stronger. 
    We are constantly evolving, driven by creativity and a commitment to delivering value 
    through every interaction on our platform.
    </p>
  </div>

  <div className="flex-1 relative flex justify-center mt-10 md:mt-0">

    <div className="w-105 h-125 bg-[#cbbfb2] rounded-t-[220px] overflow-hidden flex items-center justify-center">
      <img
        src={People}
        alt="people"
        className="w-[80%] object-contain"
      />
    </div>

    <div className="absolute -bottom-15 left-[20%] w-55 h-55 rounded-full overflow-hidden shadow-xl border-4 border-white">
      <img
        src={Hand}
        alt="hands"
        className="w-full h-full object-cover"
      />
    </div>

  </div>
</div>

      <Footer />
    </div>
  );
}