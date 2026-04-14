import Logo from "../assets/logo.png"
import GithubIcon from "./ui/github-icon"
import TwitterXIcon from "./ui/twitter-x-icon"

export default function Footer() {
    return <footer className="w-full bg-[#EAE4DF] flex justify-between px-6 py-3">

        <div className="flex items-center">
            <img
                src={Logo}
                alt="logo"
                className="h-20 w-auto object-contain"
            />
        </div>

        <div className="mt-2 flex gap-5">
            <div>
                <a href="https://github.com/Ryanu01" target="_blank">
                    <GithubIcon />
                </a>
            </div>

            <div>
                <a href="https://x.com/RyanGomes0109" target="_blank">
                    <TwitterXIcon />
                </a>
            </div>
        </div>
        <div>
            Donate
        </div>
    </footer>
}