import Footer from "@/components/Footer";
import EventCard from "@/components/image-frame";
import { Navbar } from "@/components/navbar";
import Cyber from "../assets/cyber.png"
import HackFest from "../assets/hack-fest.png"
import Network from "../assets/Network.png"
import WebDev from "../assets/web-dev.png"
import Women from "../assets/Women.png"
import Dsa from "../assets/Dsa.png"
import WebBootcamp from "../assets/web-dev-bootcamp.png"
import AiFest from "../assets/Ai-fest.png"

export default function Event () {
    return <div>
            <Navbar />
            <div className="mb-4 mt-2 border-b-2 border-black text-3xl font-bold flex justify-center p-5">
                Explore events
            </div>
        <div className="m-8 ml-25 gap-20 grid grid-cols-4 mt-10 mb-12">
            <div>
                <EventCard image={Cyber}/> 
            </div>
            <div>
                <EventCard image={HackFest}/> 
            </div>
            <div>
                <EventCard image={Network}/> 
            </div>
            <div>
                <EventCard image={WebDev}/> 
            </div>
            <div>
                <EventCard image={Women}/> 
            </div>
            <div>
                <EventCard image={Dsa}/> 
            </div>
            <div>
                <EventCard image={WebBootcamp}/> 
            </div>
            <div>
                <EventCard image={AiFest}/> 
            </div>
        </div>
        <Footer />
    </div>
}