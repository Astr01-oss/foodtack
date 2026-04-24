import Link from "next/link"

export default function Card({dish}){
  return(
  <div className="card min-h-50 w-48 p-5 flex flex-col border-[#BC9A6C] border-1 rounded-2xl">
    <img src={dish.image} alt="" className="mb-3"/>
    <h1 className="text-3xl font-bold mb-3">{dish.name}</h1>
    <h3 className="mb-3">{dish.discription}</h3>
    <Link href={'/menu/' + dish.link} className="cursor-pointer p-3 border-amber-50 border-2">Подробнее</Link>
  </div>
  )
}