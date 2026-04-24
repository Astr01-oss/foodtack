import Image from "next/image"
import Link from "next/link"
import coffee from './images/coffee.png'

export default function Main(){
  return(
    <div className="flex justify-between items-center pl-10 pr-10 h-dvh">
      <div className="text-white">
        <h1 className="font-bold text-6xl text-[#BC9A6C] mb-8">Исцелите мир<br/>с помощью кофе</h1>
        <h3 className="text-[16px] mb-8">Lorem ipsum dolor sit amet, consectetur adipiscing elit.<br/> Varius sed pharetra dictum neque massa congue</h3>
        <span className="button_holder gap-10 flex">
          <Link href={'/menu'} className="cursor-pointer p-4 border-2 border-[#BC9A6C] font-bold text-[#BC9A6C] hover:scale-105 transition-all">Меню</Link>
        </span>
      </div>
      <Image src={coffee} alt="" className=""></Image>
    </div>
  )
}