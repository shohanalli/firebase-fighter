import { Link } from "react-router";
import logo from "../assets/img/firebase-logo.png";
import MyContainer from "./MyContainer";
import MyLInk from "./MyLInk";

// import MyLink from "./MyLink";

const Navbar = () => {

  return (
    <div className="bg-slate-100f py-2   ">
      <MyContainer className="flex items-center justify-between">
        <figure>
          <img src={logo} className="w-[55px]" />
        </figure>
        <ul className="flex items-center gap-2 font-semibold">
          <li>
            <MyLInk to={"/"}>Home</MyLInk>
          </li>
          <li>
            <MyLInk to={"/about"}>About US</MyLInk>
          </li>
            <li>
              <MyLInk to={"/profile"}>Profile</MyLInk>
            </li>

        </ul>

          <button className="bg-purple-500 text-white px-4 py-2 rounded-md font-semibold cursor-pointer">
            <Link to={"/signin"}>Sign in</Link>
          </button>

      </MyContainer>
    </div>
  );
};

export default Navbar;
