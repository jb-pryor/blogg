import Link from 'next/link'

function WeeklySection() {
  return (
    <>
      <div className="bg-white text-black">
      <h2 className="text-center text-5xl p-4 font-serif font-thin">Weekly Updates</h2>

      <div className="justify-center flex gap-20 mb-20">
          <div className='relative w-80 group'>
            <Link href="/week">
              <img src="/images/image5.png" className="w-80" />
              <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  12/28/25 - 1/4/26
                </p>
              </div>
            </Link>
          </div>
          <div className='relative w-80 group'>
            <img src="/images/image2.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
          <div className='relative w-80 group'>
            <img src="/images/image3.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
      </div>

      <div className="flex gap-20 justify-center m-20">
          <div className='relative w-80 group'>
            <img src="/images/image8.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
          <div className='relative w-80 group'>
            <img src="/images/image6.png" className="w-80 hover:bg-black"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
          <div className='relative w-80 group'>
            <img src="/images/image7.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
      </div>

      <div className="flex gap-20 justify-center mt-20">
          <div className='relative w-80 group'>
            <img src="/images/image4.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
          <div className='relative w-80 group'>
            <img src="/images/image1.png" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
          <div className='relative w-80 group'>
            <img src="https://img.daisyui.com/images/profile/demo/batperson@192.webp" className="w-80"/>
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center 
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-xl text-serif font-semibold">
                  Coming Soon...
                </p>
              </div>
          </div>
      </div>

      <h2 className="text-center text-5xl font-serif font-normal p-4">View More...</h2>
     </div>
    </>
  );
}

export default WeeklySection;