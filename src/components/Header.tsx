import { IoIosSearch } from "react-icons/io";
import { TbMenu4 } from "react-icons/tb";

function Header() {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth();
    const today = date.getDate();

    const dayString = `${today}, ${month} ${year}`;

    return (
        <header>
            <img src="banner.png" className="w-[970px] h-[250px] bg-contain mx-auto" />

            <div className="mt-10 flex mx-9 items-center justify-between">
                <div className="flex items-center gap-2">
                    <IoIosSearch />
                    <input className="outline-none border-none" placeholder="Search here..." />
                </div>

                <img src="india-retailing-logo.png" />

                <div className="flex items-center gap-3">
                    <button className="bg-[#E21B22] text-white px-4 py-3 uppercase text-[10px] font-bold">Subscribe</button>
                    <button className="px-4 py-3 uppercase border border-[#ECECEC] text-[10px] font-bold">Sign In</button>
                </div>
            </div>

            <div>
                <nav className="mt-10 flex items-center justify-between border-t border-[#E8E8E8] py-6 px-10">
                    <TbMenu4 width={23} height={18} />

                    <ul className="flex items-center gap-10">
                        <li className="text-[#E21B22]">Home</li>
                        <li>Categories</li>
                        <li>IR Prime</li>
                        <li>Events</li>
                        <li>Bookstore</li>
                        <li>Newsletter</li>
                        <li>Video</li>
                    </ul>

                    <span className="text-[16px]">{dayString}</span>
                </nav>

                <div className="flex items-center justify-center gap-6 *:text-[13px]">
                    <span>Fashion & Lifestyle</span>
                    <span>Beauty & Wellness</span>
                    <span>Food & Beverage</span>
                    <span>Consumer Durables & IT</span>
                    <span>Entertainment</span>
                    <span>Home Decor & Furnishing</span>
                    <span>Speciality Retail</span>
                </div>
            </div>
        </header>
    );
}

export default Header;
