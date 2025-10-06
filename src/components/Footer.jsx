function Footer() {
  return <footer className="footer">
    <div className="footerContainer">
      {/* Logo */}
      <a href="#">
        <img src="./logo.png" alt="logo" />
      </a>
      {/* Navbar */}
      <nav className="footerNav">
        <a href="#">Xizmatlar</a>
        <a href="#">Dorilar</a>
        <a href="#">Asal</a>
        <a href="#">Kontaktlar</a>
        <a href="#">Blog</a>
      </nav>
    </div>
  </footer>;
}

export default Footer;
