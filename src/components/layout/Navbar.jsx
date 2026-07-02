const Navbar = () => {

  const closeMenu = () => {
    const menu = document.getElementById("navbarSupportedContent");
    if (menu) {
      menu.classList.remove("show"); 
    }
    const toggler = document.querySelector(".navbar-toggler");
    if (toggler) {
      toggler.classList.add("collapsed"); 
    }
  };

  return (
    <>
      <section className="main-header">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            <a className="navbar-brand mylogo" href="#hero" onClick={closeMenu}>G.R.B <span className="nav-king"><i className="fa-brands fa-web-awesome"></i></span></a>
            <button className="navbar-toggler icon-toggle collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
              <div className="tog-a"></div>
              <div className="tog-b"></div>
              <div className="tog-c"></div>
            </button>
            <div className="collapse navbar-collapse" id="navbarSupportedContent">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#hero" onClick={closeMenu}>Home</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#about" onClick={closeMenu}>About</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#project" onClick={closeMenu}>Projects</a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#contact" onClick={closeMenu}>Contact</a>
                </li>
              </ul>
              <form role="search">
                <a href="mailto:gourabbardhan7@gmail.com" target="_blank" rel="noopener noreferrer" className="nav-btn" type="submit" onClick={closeMenu}>
                  <div className="nav-btn-wrap">
                    Hire Me
                  </div>
                </a>
              </form>
            </div>
          </div>
        </nav>
      </section>
    </>
  )
}

export default Navbar;
