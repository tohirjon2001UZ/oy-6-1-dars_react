import HeroImg from "../assets/hero-img.png"

function Hero() {
  return (
    <section className="hero">
      <div className="heroContainer">
        {/* Content */}
        <div className="heroTitle">
          <h2>
            Tabiiy davolash usullari yordamida <br /> kasalliklardan xalos bo’ling.
          </h2>
          <p>
            Hijoma, manual terapiya, zuluk va turli tabiiy giyohlar eng ko’p
            uchraydigan kasalliklarni yengishda yordam beradi. Sog’ligingizni
            o’z ishining professionallariga ishonib topshiring.
          </p>
          <a href="#">Qabulga yozilish</a>
        </div>
        <img src={HeroImg} alt="" />
      </div>
    </section>
  );
}

export default Hero;
