import image from '../images/Image.png'
import Image from 'next/image'

export default function About(){
  return(
    <div className="mt-28 pl-10 pr-10 h-dvh bg-white flex justify-center items-center gap-15">
      <div className="photo_cont">
        <Image src={image} alt='' className=''></Image>
      </div>
      <div className="about_cont text-black max-w-lg">
        <h2 className='text-gray-900'>О нас</h2>
        <h1 className="text-4xl font-bold mb-5">Мы являемся производителем кофе самого высокого качества</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque diam pelle
ntesque bibendum non dui volutpat fringilla bibendum. Urna, elit augue urn
a, vitae feugiat pretium donec id elementum. Ultrices mattis sed vitae mus 
risus. Lacus nisi, et ac dapibus sit eu velit in consequat.</p>
      </div>
    </div>
  )
}