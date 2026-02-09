function Header({onToggleSideBar}){
    return(
     <header className="header">
  <button className="menu-btn" onClick={onToggleSideBar}>MENU</button>
</header>
    )
}
export default Header;