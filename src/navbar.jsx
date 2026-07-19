import { Link } from "react-router-dom"

export default function Navbar(){

    return(
         <header className="flex navbar overflow-x-auto items-center justify-between whitespace-nowrap border-b border-solid border-b-[#f0f2f4] px-10 py-3">
      <div className="flex items-center gap-2 text-white mb-2">
        <div className="text-2xl">
          💡
        </div>
        <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">
          Math Minds
        </h2>
      </div>
      <div className="flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          <Link
            className="text-[#ffff] text-sm font-medium leading-normal"
            to='/'
          >
            Home
          </Link>
          <Link
            className="text-[#ffff] text-sm font-medium leading-normal"
            to="/testShow"
          >
            Tests
          </Link>

          <Link
            className="text-[#ffff] text-sm font-medium leading-normal"
            to="/yourProgress"
          >
            Progress
          </Link>
          <Link 
            className="text-[#ffff] text-4xl text-sm font-medium leading-normal"
            to="about"
          >
            About
          </Link>
        </div>
        <div className="flex gap-2">

        <Link to='/logIn'>
          <button className="flex cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#1978e5] text-white text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Log In</span>
          </button>
        </Link>

         <Link to='/signUp'>
          <button className="flex  cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#f0f2f4] text-[#111418] text-sm font-bold leading-normal tracking-[0.015em]">
            <span className="truncate">Sign Up</span>
          </button>

          </Link>
        </div>
      </div>
    </header>
    )
}