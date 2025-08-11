import Image from "next/image";
import { IoIosMailOpen } from "react-icons/io";
import appstoreimg from "../../../public/app_store.webp";
import gstoreimg from "../../../public/play_store.webp"
import FooterSlider from "./FooterSlider";
import FooterDownPart from "./FooterDownPart";

export default function Footer() {
  return (
    <div>
        <div className="flex flex-wrap justify-around items-center bg-amber-300 p-2">
            <div className="flex gap-2 m-2 lg:text-2xl"><IoIosMailOpen className="text-3xl"/> <h5>Sign Up For Newsletter</h5></div>
            <div><form className="bg-white p-1 rounded-full"><input type="text" id="subscribe" placeholder="your email address" className="pl-3  lg:w-xl"/><button className="bg-black p-2 rounded-full text-white">Subscribe</button></form></div>
        </div>
        <div className="flex flex-wrap justify-around items-center bg-[#292929] p-3">
          <div className="flex flex-wrap justify-around items-center lg:gap-35">
            <div><FooterSlider/></div>
            <div className="block  text-white p-2 "><h5 className="pb-2">Download app</h5><div className="flex gap-2"><Image src={appstoreimg} alt="app strore logo"/><Image src={gstoreimg} alt="app strore logo"/></div></div>            
          </div>
        </div>
        <div>
            <FooterDownPart/>
        </div>

    </div>
  )
}

