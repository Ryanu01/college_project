import { Navbar } from "@/components/navbar";
import Footer from "@/components/Footer";

export default function Schedule() {
  return (
    <div className="bg-[#f5f5f5] flex flex-col justify-between min-h-screen">
      <Navbar />

      <div className="relative text-center  border-b-[1.5px] border-black pb-4">
        <h1 className="text-4xl font-bold">Event Schedule</h1>

        <div className="absolute right-[32%] top-1  -rotate-15 bg-black text-[#785E5E] px-8 py-2 rounded-full border-2 border-black text-xl shadow">
          2026!
        </div>
      </div>

      <div className="px-16 py-10 space-y-8">

        {[
          { day: "SUN", date: "6", color: "bg-pink-400", border: "border-black" },
          { day: "MON", date: "7", color: "bg-yellow-300", border: "border-blue-500" },
          { day: "TUE", date: "8", color: "bg-green-400", border: "border-black" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-6 relative">

            <div className={`w-22.5 h-22.5 ${item.color} border-2 border-black rounded-xl flex flex-col items-center justify-center font-bold text-lg`}>
              <span>{item.day}</span>
              <span>{item.date}</span>
            </div>

            <div
              className={`flex-1 ${item.color} ${item.border} border-2 rounded-full px-6 py-5 text-base font-semibold`}
            >
              Event Details
            </div>

            <div className="absolute -right-4 text-3xl">
              ☆
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}