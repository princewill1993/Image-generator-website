import Link from "next/link";

function Navbar() {
  return (
    <nav className="bg-white border-b p-5">
      <div className="container mx-auto gap-24 p-6 bg-gray-400 ">
        <ul className="flex gap-5 justify-around ">
          <li>
            <Link href={"/"}>Home</Link>
          </li>
          <li>
            <Link href={"/methods"}>Methods</Link>
          </li>

          <li>
            <Link href={"/footer"}>Footer</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
