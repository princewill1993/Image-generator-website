import { faCoffee } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function Footer() {
  return (
    <section className=" ">
      <div className="mt-15">
        <div className="flex justify-between mx-4 md:mx-10">
          <div>
            <h2 className="font-bold text-lg">Gallery</h2>
          </div>
          <div>
            <button className=" bg-gray-200 text-[0.7rem] px-2 md:px-4 rounded-full cursor-pointer hover:bg-blue-300">
              Legal
            </button>
            <button className=" bg-gray-200 text-[0.7rem] px-2 md:px-4 rounded-full cursor-pointer hover:bg-blue-300">
              Pricing
            </button>
          </div>
        </div>
        <div className="container mx-auto flex justify-between items-center text-center bg-gray-700 p-4">
          <div className="flex items-center text-center gap-1">
            <FontAwesomeIcon
              icon={faCoffee}
              style={{ fontSize: "40px", color: "white" }}
            />
            <span className="md:text-3xl text-sm text-white font-bold">
              Krea AI
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span className="md:text-3xl text-sm text-white font-bold">
              Curated by
            </span>
            <FontAwesomeIcon
              icon={faCoffee}
              style={{ fontSize: "40px", color: "white" }}
            />
            <span className="md:text-3xl text-sm text-white font-bold">
              Mobbin
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Footer;
