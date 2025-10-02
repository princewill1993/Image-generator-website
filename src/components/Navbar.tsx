import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBlog,
  faCoffee,
  faArrowDown,
  faHouse,
  faVideo,
  faCompactDisc,
  faCloudMoonRain,
  faMoon,
  faTicket,
  faCircleInfo,
  faCalendar,
  faBell,
  faHeadphones,
  faFaceSmile,
  faThumbsUp,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";

function Navbar() {
  return (
    <nav className=" p-2 px-10 md:pb-15 pb-5">
      <div className=" md:container md:mx-auto md:flex md:justify-between md:items-center gap-5 p-2 cursor-pointer rounded-lg">
        <div className="flex justify-between gap-3 mb-2">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faBlog}
              style={{ fontSize: "25px", color: "black" }} // blue-700
            />
            {/* <span className="text-sm text-black">Blog</span> */}
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCoffee}
              style={{ fontSize: "20px", color: "#a784bcff" }}
            />
            <span className="text-xs text-gray-500 font-bold">Benevolent</span>
          </div>

          <div className="flex items-center gap-1 font-thin">
            <FontAwesomeIcon
              icon={faArrowDown}
              style={{ fontSize: "15px", color: "gray", height: "1rem" }} // blue-700
            />
            {/* <span className="text-sm text-black">Blog</span> */}
          </div>
        </div>

        <div className=" md:container w-full flex justify-between gap-7 bg-gray-200 p-4 md:px-12 rounded-lg mb-2">
          <div className=" w-full flex justify-between items-center">
            <div className=" ">
              <FontAwesomeIcon
                icon={faHouse}
                style={{ fontSize: "15", color: "black" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>

            <div className="">
              <FontAwesomeIcon
                icon={faVideo}
                style={{ fontSize: "15", color: "#a784bcff" }}
              />
              {/* <span className="text-sm text-gray-500 font-bold">Benevolent</span> */}
            </div>

            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faTruck}
                style={{ fontSize: "15px", color: "black", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faCompactDisc}
                style={{ fontSize: "15px", color: "black", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faThumbsUp}
                style={{ fontSize: "15px", color: "black", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faFaceSmile}
                style={{ fontSize: "15px", color: "black", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faHeadphones}
                style={{ fontSize: "15px", color: "#a784bcff", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
            <div className="flex items-center gap-1 font-thin">
              <FontAwesomeIcon
                icon={faBell}
                style={{ fontSize: "15px", color: "black", height: "1rem" }} // blue-700
              />
              {/* <span className="text-sm text-black">Blog</span> */}
            </div>
          </div>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faCalendar}
              style={{ fontSize: "20px", color: "black" }} // blue-700
            />
            <span className="text-xs text-black">Gallery</span>
          </div>

          <div className="flex items-center gap-1">
            <FontAwesomeIcon
              icon={faTicket}
              style={{ fontSize: "20px", color: "black" }}
            />
            <span className="text-xs text-gray-500 font-bold">Support</span>
          </div>

          <div className="flex items-center gap-1 font-thin">
            <FontAwesomeIcon
              icon={faMoon}
              style={{ fontSize: "20px", color: "#a784bcff", height: "1rem" }} // blue-700
            />
            {/* <span className="text-sm text-black">Blog</span> */}
          </div>
          <div className="flex items-center gap-1 font-thin">
            <FontAwesomeIcon
              icon={faCloudMoonRain}
              style={{ fontSize: "20px", color: "black", height: "1rem" }} // blue-700
            />
            {/* <span className="text-sm text-black">Blog</span> */}
          </div>
          <div className="flex items-center gap-1 font-thin">
            <FontAwesomeIcon
              icon={faCircleInfo}
              style={{ fontSize: "20px", color: "#black", height: "1rem" }} // blue-700
            />
            {/* <span className="text-sm text-black">Blog</span> */}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
