import { link } from "fs"
import MenuList from "./(components)/menu"

export default function Menu(){
  const coffeeList = [
   {
      id : 1,
      name : 'Латте',
      image : 'https://i.pinimg.com/1200x/f8/56/d2/f856d2d30045e34f7a3d7438d81c5141.jpg',
      link : 'latte'
    },
    {
      id : 3,
      name : 'Капучино',
      image : 'https://i.pinimg.com/1200x/0e/48/20/0e48204e637cc1baeb61c15ac00c4df8.jpg',
      link : 'capuchino'
    },
  ]
  const foodList = [
    { 
      id : 2,
      name : 'Бургер',
      image : 'https://i.pinimg.com/736x/c9/c5/01/c9c5013a47c78dde12d22a8659cdb945.jpg',
      link : 'burger'
    },
  ]

  return(
    <div className="mt-28 pl-10 pr-10 h-dvh">
      <MenuList category={'Кофе'} dishList={coffeeList}></MenuList>
      <MenuList category={'Еда'} dishList={foodList}></MenuList>
    </div> 
  )
}