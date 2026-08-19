import Sidebar from "../components/Sidebar";

function MainLayout({
    children,
    logout,
    activeSection,
    setActiveSection
}) {

  return (

    <div className="min-h-screen bg-slate-950 text-white flex">

      <Sidebar
          logout={logout}
          activeSection={activeSection}
          setActiveSection={setActiveSection}
      />

      <main
        className="
          flex-1
          p-10
          overflow-auto
        "
      >

        {children}

      </main>

    </div>

  );

}

export default MainLayout;