import { useEffect, useState } from "react";
import API from "../api";
import {
  LayoutDashboard,
  User,
  BarChart3,
  LogOut
} from "lucide-react";
function Sidebar({
  logout,
  activeSection,
  setActiveSection
}) {
const [user, setUser] = useState(null);
useEffect(() => {

  const getProfile = async () => {

    try {

      const token = localStorage.getItem("token");
      console.log("TOKEN SIDE:", token);
      const response = await API.get(
        "/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  getProfile();

}, []);
  return (

    <aside
        className="
            w-72
            h-screen
            sticky
            top-0
            bg-slate-900
            border-r
            border-slate-800
            flex
            flex-col
            p-6
            shadow-2xl
            justify-between
            w-80
            overflow-y-auto
            w-72 flex-shrink-0
        "
  >

      <div>
        <div className="mb-8">

        <h1 className="text-3xl font-black text-cyan-400">
            EduSync
        </h1>

        <p className="text-slate-500 text-sm">
            Task Manager
        </p>

        </div>
        <div
            className="
                bg-slate-800
                rounded-2xl
                p-5
                mb-8
                border
                border-slate-700
                text-center
            "
            >

            <div
                className="
                w-16
                h-16
                rounded-full
                bg-cyan-600
                mx-auto
                flex
                items-center
                justify-center
                text-2xl
                font-black
                mb-4
                "
            >

    {user?.name
      ? user.name.charAt(0).toUpperCase()
      : "U"}

  </div>

  <h2 className="font-bold">

    {user?.name || "Usuario"}

  </h2>

  <p className="text-slate-400 text-sm mt-1">

    {user?.email}

  </p>

</div>
        <hr className="border-slate-700 my-6" />

        <nav className="space-y-2">

          <button
            onClick={() => setActiveSection("dashboard")}
            className={`
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              transition-all
              duration-300

              ${
                activeSection === "dashboard"
                  ? "bg-cyan-600 text-white shadow-lg border-l-4 border-cyan-300"
                  : "text-slate-300 hover:bg-slate-800 hover:translate-x-1"
              }
            `}
          >
            <>
              <LayoutDashboard size={20} />
              Dashboard
            </>
          </button>
                    
           
         <button
            onClick={() => setActiveSection("profile")}
            className={`
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              transition-all
              duration-300

              ${
                activeSection === "profile"
                  ? "bg-cyan-600 text-white shadow-lg border-l-4 border-cyan-300"
                  : "text-slate-300 hover:bg-slate-800 hover:translate-x-1"
              }
            `}
          >
            <>
              <User size={20} />
              Mi Perfil
            </>
                      </button>

         <button
            onClick={() => setActiveSection("statistics")}
            className={`
              w-full
              flex
              items-center
              gap-3
              px-4
              py-3
              rounded-xl
              transition-all
              duration-300

              ${
                activeSection === "statistics"
                  ? "bg-cyan-600 text-white shadow-lg border-l-4 border-cyan-300"
                  : "text-slate-300 hover:bg-slate-800 hover:translate-x-1"
              }
            `}
          >
            <>
              <BarChart3 size={20} />
              Estadísticas
            </>
                      </button>

        </nav>

      </div>
      <hr className="border-slate-700 my-6" />

    <button
        onClick={logout}
        className="
            mt-8
            bg-red-600
            hover:bg-red-700
            rounded-xl
            p-3
            font-bold
            transition
        "
        >
        <>
          <LogOut size={20} />
          Cerrar sesión
        </>
    </button>

    </aside>

  );

}

export default Sidebar;