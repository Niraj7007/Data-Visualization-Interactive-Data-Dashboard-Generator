import { Link, useLocation } from "react-router-dom";
import logo from "../assets/dataviz.svg";
export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="border-b bg-white px-6 py-3 flex items-center justify-between">
      {/* LOGO → ALWAYS GO TO DATASET LIST */}
      <Link to="/" className="flex items-center gap-2">
        <img src={logo} alt="logo" className="w-[150px] h-[45px]  "/>
        <span>DataViz</span>
        <span className="font-semibold text-xl"></span>
      </Link>

      {/* DASHBOARD = DATASET SELECTOR */}
      <div className="flex gap-6">
        <Link
          to="/"
          className={`px-3 py-1.5 rounded-md ${
            pathname === "/"
              ? "bg-indigo-600 text-white"
              : "hover:text-indigo-600"
          }`}
        >
          Dashboard
        </Link>
      </div>
    </nav>
  );
}
