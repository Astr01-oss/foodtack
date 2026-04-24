import Image from "next/image"
import Link from "next/link"
import logo from '../images/Foodtuck.svg'
export default function Header(){
  return(
    <header className="flex flex-row justify-between p-8 pl-10 pr-10 fixed bg-[#1E1E1E] w-full">
      <Image src={logo} alt="#"></Image>
      <nav className="text-white flex gap-10 list-none text-[16px]">
        <li className="active"><Link href="/">Главная</Link></li>
        <li><Link href="/menu">Меню</Link></li>
        <li><Link href="/about">О нас</Link></li>
        <li><Link href="/location">Где нас найти</Link></li>
      </nav>
    </header>
  )
}