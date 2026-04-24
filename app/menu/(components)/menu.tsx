import Card from "./card"
export default function MenuList({category, dishList}){
  return(
    <div className="category text-white mb-5">
      <h1 className="text-4xl text-[#BC9A6C] font-bold mb-3.5">{category}</h1>
      <div className="flex gap-5">
        {dishList.map(dish => (
          <Card dish={dish} key={dish.id}></Card>
        ))}
      </div>
      
    </div>
  )
}