export default function BeautyBox({color, text, className}: {
    color: React.ReactNode,
    text: string,
    className?: string
}) {
    return <span className={`${className} ${color}  text-black font-bold px-6 py-2 ml-25 border-2 border-black shadow-[6px_6px_0px_black] inline-flex`}>
        {text}
    </span>
}