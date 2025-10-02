import Image from "next/image";

function Hero() {
  return (
    <section>
      <div className=" mx-auto justify-between gap-10 md:flex  md:max-w-[1400px] md:h-[380px] ">
        <div className="mx-auto w-[95%] h-svw md:w-[69%] md:h-[90%] relative flex overflow-hidden mt-10 rounded-2xl  ">
          {/* first group of images */}
          <Image
            className="object-cover w-1/3 "
            src={"/images/hero1.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <Image
            className="object-cover w-1/3"
            src={"/images/hero2.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <Image
            className="object-cover w-1/3"
            src={"/images/hero3.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <h1 className="absolute inset-0 bg-black/30 text-5xl md:text-7xl font-extrabold text-white text-center mt-48 md:mt-35">
            WAN 2.2
          </h1>
          <div className=" absolute right-4 md:max-w-100 md:w-100 w-88 flex justify-between bottom-2 sm:bottom-5 md:top-55 top-68 gap-20">
            <div className=" ml-5 md:ml-5 ">
              <h3 className="text-white text-sm pb-2 max-w-100 md:text-2xl md:w-[400] md:ml-[-250] font-bold ">
                WAN 2.2 Image generation
              </h3>
              <p className="leading-none md:leading-6 bottom-0 left-0 md:w-[350] md:ml-[-250] text-white md:text-[1rem] text-[0.8rem] ">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Doloremque molestiae quas nam! Harum eaque aliquam magni ?
              </p>
            </div>
            <button className=" sm:h-14 h-6 md:h-10 w-40 md:w-60 bg-white rounded-full font-bold text-[0.4rem] max-w-full px-4 md:text-sm">
              Try WAN 2.2
            </button>
          </div>
        </div>

        <div className="mx-auto h-svw md:h-[90%] flex w-[95%] md:w-[69%] relative overflow-hidden mt-10 rounded-2xl  ">
          {/* second group of images */}
          <Image
            className="object-cover w-1/3"
            src={"/images/hero4.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <Image
            className="object-cover w-1/3"
            src={"/images/hero5.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <Image
            className="object-cover w-1/3"
            src={"/images/hero2.png"}
            alt="Images"
            width={"200"}
            height={"200"}
          />

          <h1 className="absolute text-4xl sm:text-6xl font-extrabold text-white text-center sm:mt-32 mt-48 sm:ml-35 ml-20">
            OPEN SOURCE
          </h1>
          <div className=" absolute right-4 max-w-100 md:w-100 w-88 flex justify-between bottom-2 md:top-55 top-63 gap-22">
            <div className="ml-5 md:ml-5">
              <h3 className="text-white text-3xl font-bold md:w-[400] md:ml-[-250]">
                FLUX.1 Krea
              </h3>
              <p className="leading-none md:leading-6 bottom-0 left-0 md:w-[350] md:ml-[-250] max-w-100 text-white md:text-[1rem] text-[0.8rem]">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit.
                Doloremque molestiae quas nam! Harum eaque aliquam magni ?
              </p>
            </div>
            <button className=" sm:h-14 h-8 md:h-11 w-40 md:w-60 bg-white rounded-full font-bold text-[0.5rem] sm:text-sm">
              Try FLUX.1
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
