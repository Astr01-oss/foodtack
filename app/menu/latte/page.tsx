import Link from "next/link";

export default function Burger(){
  return(
    <div className="mt-28 pl-10 pr-10 h-dvh text-white flex justify-between w-full">
      <div className="max-w-200">
        <h1 className="text-5xl font-bold mb-3">Латте</h1>
        <p className="text-2xl mb-10">Кофейный напиток на основе эспрессо и большого количества вспененного молока.</p>
        <h2 className="text-3xl">Разновидности :</h2>
        <ul className="mb-10">
          <li className="ml-2">Латте макиато — молоко добавляют первым, а эспрессо — сверху, создавая слои или пятна. С итальянского переводится как «запятнанное молоко».</li>
          <li className="ml-2">Холодный латте со льдом — смешивают лёд и сироп с холодным молоком в высоком стакане, потом вливают в эспрессо.</li>
          <li className="ml-2">Фисташковый латте — готовят с добавлением фисташкового сиропа или измельчённых орехов.</li>
          <li className="ml-2">Арахисовый латте — густой, сладкий и тёплый, с добавлением арахисовой пасты и мёда.</li>
        </ul>
        <Link href={'/menu'} className="p-5 border-1 border-white rounded-xl">Обратно в меню</Link>
      </div>
      <img src="https://i.pinimg.com/736x/28/ee/71/28ee71394fd3ecfdb7e6b835eb690228.jpg" alt="" className="h-8/12"/>
    </div>
  )
}