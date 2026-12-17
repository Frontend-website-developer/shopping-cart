import Link from "next/link";

const Banner = () => {
  return (
    <div className="relative text-left py-[100px] px-[15px] background-size-cover" style={{ backgroundImage: "url('/rscollection-banner.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
        <h1 className="font-[Playfair_Display] text-[#A97439]">
            <span className="block text-[14px] letter-spacing-[10px] tracking-wider uppercase mb-3 text-[#A97439]">New Arrivals</span>
            Elegance In Every Thread</h1>
        <p className="text-[#A97439]">Discover our latest collection of stylish and comfortable clothing.</p>

        <Link className="btn bg-[#2b2b2b] px-3 py-2 rounded-sm text-white hover:bg-[#4a4a4a] mt-[20px] inline-block" href="/#center">Shop Collection</Link>
    </div>
  );
};

export default Banner;