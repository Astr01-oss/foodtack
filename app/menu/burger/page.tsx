import Link from "next/link";

export default function Burger(){
  return(
    <div className="mt-28 pl-10 pr-10 h-dvh text-white flex justify-between w-full">
      <div className="max-w-200">
        <h1 className="text-5xl font-bold mb-3">Бургер</h1>
        <p className="text-2xl mb-10">Популярное блюдо, которое представляет собой котлету (обычно из говядины), помещённую между двумя булочками, с добавлением различных ингредиентов.</p>
        <h2 className="text-3xl">Игридиенты :</h2>
        <ul className="mb-10">
          <li className="ml-2">мягкая и не «бумажная» булочка;</li>
          <li className="ml-2">сочная, поджаренная говяжья котлета;</li>
          <li className="ml-2">ровный слой тёплого сыра;</li>
          <li className="ml-2">маринованные хрустящие огурцы;</li>
          <li className="ml-2">сочный негорький лук;</li>
          <li className="ml-2">листик хрустящего салата;</li>
          <li className="ml-2">спелый помидор;</li>
          <li className="ml-2">правильно подобранный соус.</li>
        </ul>
        <Link href={'/menu'} className="p-5 border-1 border-white rounded-xl">Обратно в меню</Link>
      </div>
      <img src="https://i.pinimg.com/736x/eb/cb/c6/ebcbc6aaa9deca9d6efc1efc93b66945.jpg" alt="" className="h-8/12"/>
    </div>
  )
}