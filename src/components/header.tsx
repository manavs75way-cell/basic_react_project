import Navbar from "./ui/Navbar"
import { Button } from "./ui/button"
const Header = () => {
  return (
    <header className= "flex justify-between items-center px-5 py-4 w-full max-w-7xl mx-auto">
        <div className="text-2xl font-bold text-black p-1">
            New Age.
        </div>
        <div>
            <Navbar />
        </div>
        <div>
            <Button className="rounded-full bg-orange-600 text-white font-bold  uppercase hover:opacity-90 hover:scale-105">Get Started</Button>
        </div>
    </header>
  )
}

export default Header