import Image from "next/image";

function Hero() {
  return (
    <section>
      <div className="flex justify-between gap-10">
        <div className="flex">
          <Image
            src={"/images/hero1.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
          <Image
            src={"/images/hero2.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
          <Image
            src={"/images/hero3.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
        </div>

        <div className="flex">
          <Image
            src={"/images/hero1.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
          <Image
            src={"/images/hero2.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
          <Image
            src={"/images/hero3.png"}
            alt="Images"
            width={"300"}
            height={"1500"}
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
