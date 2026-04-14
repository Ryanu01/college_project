import banner from "../assets/banner.png"
import BeautyBox from "./custom-box"
import EventCard from "./image-frame"
import { Button } from "./ui/button"
import cyber from "../assets/cyber.png"
import web from "../assets/web-dev.png"
import HackFest from "../assets/hack-fest.png"
import NetWork from "../assets/Network.png"
import Women from "../assets/Women.png"

export default function HomeBody () {
    return <div className="m-5">
        <div className="flex items-center gap-10">
            <div>
                <img src={banner} className="w-auto h-75" alt="Banner" />
            </div>
            <div className="flex flex-col gap-6">
                <div>
                    <BeautyBox className="cursor-default items-center font-['Press_Start_2P'] text-center px-20 py-5"  color={"bg-[#FF6FF1]"} text="Evently" /> 
                </div>
                <BeautyBox text={`
                never miss a moment
                  &
                explore the events`}    className="cursor-default" color={"bg-[#f4b400]"}/>
            </div>
        </div>
        <span className="ml-[37%]">
            <Button className="text-black bg-white font-bold px-15 py-5 ml-25 border-2 border-black shadow-[6px_6px_0px_black] inline-flex hover:bg-[#6AF465] transition-all hover:-translate-y-0.75 hover:shadow-[9px_9px_0px_black] rounded-4xl">
                click me
            </Button>
        </span>
        <div className="mt-3 border-t-2 border-black">
            <div className="mt-5 inline-block w-auto border-l border-black px-7 py-3  cursor-pointer transition-all duration-300 bg-blue-100 hover:bg-blue-600 hover:text-white">
                Upcoming Events
            </div>
        </div>

        <div className="flex items-center gap-38">
            <div className="mt-10">
                <EventCard image={cyber} />
            </div>
            <div className="mt-10">
                <EventCard image={web} />
            </div>
            <div className="mt-10">
                <EventCard image={HackFest} />
            </div>
            <div className="mt-10">
                <EventCard image={NetWork} />
            </div>
            <div className="mt-10">
                <EventCard image={Women} />
            </div>
        </div>
    </div>
}