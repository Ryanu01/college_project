type EventCardProps = {
  image: string
  alt?: string
  className?: string
}

export default function EventCard({ image, alt = "event", className = "" }: EventCardProps) {
  return (
    <div
      className={`w-45 h-50 rounded-2xl overflow-hidden border-2 border-black shadow-[4px_4px_0px_black] hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[6px_6px_0px_black] transition-all cursor-default ${className}`}
    >
      <img
        src={image}
        alt={alt}
        className="w-full h-full object-cover"
      />
    </div>
  )
}