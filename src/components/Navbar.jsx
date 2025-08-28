import { Link } from "react-router"

const Navbar = () => {
    return (
        <>
            <div className="flex items-center gap-[60px]">
                {/* <img src="/assets/images/logos/logo.svg" className="flex shrink-0" alt="logo" /> */}
                <p className='text-2xl text-white font-bold'><span className='text-amber-400'>PS</span> <span className='text-amber-400'>P</span>intar<span className='text-amber-400'>S</span>endiri</p>
                <ul className="flex items-center gap-10">
                    <li className="font-semibold transition-all duration-300 hover:text-[#662FFF] text-white">
                        <Link to="#">Home</Link>
                    </li>
                    <li className="font-semibold transition-all duration-300 hover:text-[#662FFF] text-white">
                        <Link to="#">Pricing</Link>
                    </li>
                    <li className="font-semibold transition-all duration-300 hover:text-[#662FFF] text-white">
                        <Link to="#">Features</Link>
                    </li>
                    <li className="font-semibold transition-all duration-300 hover:text-[#662FFF] text-white">
                        <Link to="#">Testimonials</Link>
                    </li>
                </ul>
            </div>
        </>
    )
}

export default Navbar