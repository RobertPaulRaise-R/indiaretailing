import { RiArrowRightSLine } from "react-icons/ri";

const newsData = [
    {
        img: "news-1.png",
        title: "Select Citywalk",
        description: "Wow! Momo Foods enters Bhopal with Wow!",
        mainTag: "CityWalk",
        hashtags: ["reel", "stories", "podcast"],
    },
    {
        img: "news-2.png",
        title: "Food & Beverage",
        description: "KFC opens another outlet in Punjab KFC opens another outlet in Punjab",
        mainTag: "Beverage",
        hashtags: ["reel", "stories", "podcast"],
    },
    {
        img: "news-3.png",
        title: "Select Citywalk",
        description: "FNP! (Ferns N Petals) appoints Ashish Goel",
        mainTag: "CityWalk",
        hashtags: ["reel", "stories", "podcast"],
    },
]

function LatestNews() {
    return (
        <div className="">
            <div className="flex items-center justify-center gap-7 py-4 bg-[#F8F9FA]">
                <BlogThumbnail img="top-1.png" title="Hotspots" description="Luxury hotspots: 5 most expensive high streets in the..." />
                <BlogThumbnail img="top-2.png" title="AI" description="5 ways to leverage the power of ChatGPT in retail" />
                <BlogThumbnail img="top-3.png" title="SHIPPING" description="Reliance to open 250 Azorte stores in 2 to 3 years" />
            </div>

            <div className="my-10 px-9 grid grid-cols-4">
                <div className="col-span-2">
                    <div className="relative ">
                        <img src="rahul-gandhi.png" className="w-[600px] h-[350px]" />
                        <div className="absolute bottom-0 px-4.5">
                            <div className="py-1.5 px-2 text-[12px] w-fit text-white font-bold bg-gradient-to-r from-[#DA1752] to-[#F92A28]">
                                <span className="uppercase">In Focus</span>
                            </div>
                            <p className="text-[22px] text-white font-bold">Rahul Gandhi in Manipur: Chopper Ride After Women Protesters Surround Car</p>
                            <span className="text-white text-[16px]">Rahul Gandhi</span>
                        </div>
                    </div>

                    <div className="mt-7.5 flex flex-col gap-14">
                        {newsData.map((news) => (
                            <News news={news} />
                        ))
                        }
                    </div>
                </div>

                <div>
                    <h4 className="text-[20px]">Latest News</h4>
                    <div className="w-[15px] h-0.5 bg-[#CC0000]"></div>

                    <NewsThumbnail img="news-4.png" title="Unwrapping the Archies reinventation plan" />
                    <NewsThumbnail img="news-5.png" title="How AI is enhancing stores, How AI is enhancing stores" />

                    <TextNews title="Croma opens 58 outlets in 6, Croma retails more than 16000" description="These companies created a lot of hype when they listed on the..." />
                    <TextNews title="Select Citywalk opens 4 new stores in June" description="These companies created a lot of hype when they listed on the..." />

                </div>

            </div>
        </div>
    );
}

function TextNews({ title, description }: { title: string; description: string }) {
    return (
        <div className="flex flex-col gap-3.5 pt-5">
            <div className="w-full h-[1px] bg-[#DCDCDC]"></div>
            <p>{title}</p>
            <p>{description}</p>
        </div>
    );
}

function NewsThumbnail({ img, title }: { img: string; title: string }) {
    return (
        <div className="pt-5">
            <img src={img} className="w-[344px] h-[184px]" />
            <p className="pt-5 text-[16px] font-medium">{title}</p>
        </div>
    );
}

function News({ news }: { news: { img: string; title: string; description: string; mainTag: string; hashtags: string[] } }) {
    return (
        <div className="flex gap-5.5">
            <img src={news.img} className="w-[144px] h-[90px]" />
            <div className="flex flex-col justify-between">
                <p className="text-[#E21B22] text-[10px] font-semibold uppercase">{news.title}</p>
                <div className="w-full flex items-center justify-between">
                    <p className="w-[365px] font-medium">{news.description}</p>
                    <RiArrowRightSLine />
                </div>
                <div className="flex items-center gap-1">
                    <p className="mr-3 text-[13px]">#{news.mainTag}</p>
                    {
                        news.hashtags.map((hashtag) => (
                            <span className="text-[13px]">#{hashtag}</span>
                        ))
                    }
                </div>
            </div>
        </div>
    );
}

function BlogThumbnail({ img, title, description }: { img: string; title: string; description: string }) {
    return (
        <div className="w-[420px] h-[128px] flex items-center gap-3 bg-white rounded-md px-2.5">
            <img src={img} className="w-[118px] h-[96px] bg-contain rounded-sm" />
            <div>
                <p>{title}</p>
                <span>{description}</span>
            </div>
        </div>
    );
}

export default LatestNews;
