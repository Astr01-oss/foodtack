import Link from "next/link"
export default function Capuchino(){
  return(
    <div className="mt-28 pl-10 pr-10 h-dvh text-white flex justify-between w-full">
      <div className="max-w-200">
        <h1 className="text-5xl font-bold mb-3">Капучино</h1>
        <p className="text-2xl mb-10">кофейный напиток итальянской кухни на основе эспрессо с добавлением в него подогретого до 65 градусов вспененного молока.</p>
        <h2 className="text-3xl">Разновидности :</h2>
        <ul className="mb-10">
          <li className="ml-2">Капучино с сиропами и пряностями — например, с ванильным, ореховым, карамельным и шоколадным сиропами, а также с пряностями (перец, мускатный орех, ваниль, мята).</li>
          <li className="ml-2">Холодный капучино (Freddo) — итальянцы предпочитают остывший напиток с пенкой, а в Америке в обычный капучино добавляют кубики льда.</li>
          <li className="ml-2">Капучино Кьяро — отличается меньшим содержанием кофеина и мягким вкусом, для приготовления используется молоко более высокой температуры, при этом оно вспенивается меньше.</li>
          <li className="ml-2">Капучино на растительных видах молока — кокосовом, миндальном, соевом и др..</li>
          <li className="ml-2">Диетический капучино на обезжиренном молоке.</li>
        </ul>
        <Link href={'/menu'} className="p-5 border-1 border-white rounded-xl">Обратно в меню</Link>
      </div>
      <img src="https://i.pinimg.com/736x/21/74/32/2174329b8ef1603c1cbc68bd9ef5865a.jpg" alt="" className="h-8/12"/>
    </div>
  )
}