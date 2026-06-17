import { Outlet } from "react-router-dom";
import profileImage from "../assets/profiles.jpeg";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Fotoer";
import { FaLinkedinIn } from "react-icons/fa";

export default function MainLayout() {
  return (
    <div className="h-screen grid grid-cols-1 md:grid-cols-[42%_58%]">
      {/* Left side fixed image */}
      <div className="hidden md:block relative">
        <img
          src={profileImage}
          alt="Profile"
          className="fixed top-0 left-0 h-screen w-[42%] object-cover"
        />
        {/* Name Badge */}
        <div className="absolute top-6 left-6 flex items-center gap-2 text-orange-400 font-semibold">
          <img
            src={profileImage}
            className="w-10 h-10 rounded-full border-2 border-orange-500"
          />
          <span>Prajwal Deshar</span>
        </div>

        {/* LinkedIn circle icon */}
        <div className="absolute bottom-6 left-6 bg-orange-500 p-3 rounded-full text-white">
          <a
            href="https://www.linkedin.com/in/prajwal-deshar-55a269264/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedinIn size={20} />
          </a>
        </div>
      </div>

      {/* Right side content */}
      <div className="flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto px-6 md:px-16 py-6">
          <Outlet />
        </div>
        <Footer />
      </div>
    </div>
  );
}
