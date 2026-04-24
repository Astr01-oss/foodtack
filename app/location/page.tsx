import Script from 'next/script';

export default function Location(){
  return(
    <div className='mt-28 pl-10 pr-10 h-dvh bg-white flex justify-center items-center gap-15'>
      <div>
        <h1 className='text-4xl mb-5 text-center'>Где нас найти?</h1>
        <div className='flex justify-between gap-8'>
          <span>
            <h1 className='max-w-3xs text-xl'>Севастопольский проспект, 5А, Москва, 117152</h1>
            <p>С 8:00 до 22:00</p>
          </span>
          <div><a href="https://yandex.ru/maps/213/moscow/?utm_medium=mapframe&utm_source=maps"></a><a href="https://yandex.ru/maps/213/moscow/?ll=37.611814%2C55.691205&utm_medium=mapframe&utm_source=maps&z=18.39"></a><iframe src="https://yandex.ru/map-widget/v1/?ll=37.611814%2C55.691205&z=18.39" width="560" height="400"></iframe></div>
        </div>
      </div>
    </div>
  )
}