import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import MainContent from "../components/MainContent";
import { useNavigate } from "react-router-dom";

function DashboardLayouts({ setIsLoggedIn }) {
  const [showSidebar, setShowSidebar] = useState(true);
  const [activePage, setActivePage] = useState("dashboard"); 
  const navigate = useNavigate();


  const toggleSideBar = () => {
    setShowSidebar(!showSidebar);
  };


  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate("/login"); 
  };

  return (
    <div className="dashboard-layout">
      {showSidebar && (
        <Sidebar
          activePage={activePage}
          onPageChange={setActivePage}
          onLogout={handleLogout}
        />
      )}
      <div className="main-content">
        <Header onToggleSideBar={toggleSideBar} />

        <h1 className="page-title">
  {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
</h1>

        <div className="box">
          <MainContent activePage={activePage} />
        </div>
      </div>
    </div>
  );
}

export default DashboardLayouts;



