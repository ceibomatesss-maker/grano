const assets = "/assets";

const benefits = [
  {
    icon: `${assets}/fcd69.svg`,
    title: "Tostado cada martes",
    description: "Nunca vas a tomar un café de más de 15 días.",
  },
  {
    icon: `${assets}/21db3.svg`,
    title: "Pedí y retirá",
    description: "Encargá desde el celu y pasá a buscarlo sin fila.",
  },
  {
    icon: `${assets}/f282e.svg`,
    title: "Wifi y enchufes",
    description: "Mesas largas para trabajar tranquilo.",
  },
];

const favorites = [
  { src: `${assets}/e7a49.png`, alt: "Croissant recién horneado" },
  { src: `${assets}/b5368.png`, alt: "Dos tazas de café con leche" },
  { src: `${assets}/1631e.png`, alt: "Porción de torta de chocolate" },
];

const testimonials = [
  {
    quote: "El flat white más rico de Palermo. Y te lo sirven con una sonrisa.",
    author: "Caro M., diseñadora",
  },
  {
    quote: "Vengo a trabajar casi todos los días. Buen café, buena música, wifi que anda.",
    author: "Nico R., desarrollador",
  },
  {
    quote: "Compré el Etiopía para casa y no vuelvo al café de supermercado.",
    author: "Lu P., estudiante",
  },
];

function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="Grano Norte, inicio">
        <img src={`${assets}/c6139.png`} alt="" />
        <span className="brand-copy">
          <strong>Grano Norte</strong>
          <small>CAFÉ DE ESPECIALIDAD</small>
        </span>
      </a>

      <nav aria-label="Navegación principal">
        <a href="#inicio">Inicio</a>
        <a href="#locales">Locales</a>
        <a href="#tienda">Tienda</a>
        <a href="#nosotros">Nosotros</a>
        <a href="#carta">Carta</a>
      </nav>

      <a className="reserve" href="#reservas">
        Reservar mesa
      </a>

      <div className="header-icons" aria-label="Acciones">
        <button type="button" aria-label="Bolsa de compras">
          <img src={`${assets}/3cb7c.svg`} alt="" />
        </button>
        <button type="button" aria-label="Buscar">
          <img src={`${assets}/87ea7.svg`} alt="" />
        </button>
        <button className="menu-button" type="button" aria-label="Abrir menú">
          <img src={`${assets}/95ea5.svg`} alt="" />
        </button>
      </div>
    </header>
  );
}

function Benefits() {
  return (
    <section className="benefits" aria-label="Beneficios">
      {benefits.map((benefit) => (
        <article className="benefit" key={benefit.title}>
          <img src={benefit.icon} alt="" />
          <h2>{benefit.title}</h2>
          <p>{benefit.description}</p>
        </article>
      ))}
    </section>
  );
}

function Favorites() {
  return (
    <section className="favorites" id="tienda">
      <h2>Lo que más se pide</h2>
      <div className="favorite-grid">
        {favorites.map((favorite) => (
          <img key={favorite.src} src={favorite.src} alt={favorite.alt} />
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="testimonials" id="nosotros">
      <h2>Nuestros clientes</h2>
      <div className="testimonial-grid">
        {testimonials.map((testimonial) => (
          <blockquote key={testimonial.author}>
            <p>“{testimonial.quote}”</p>
            <cite>— {testimonial.author}</cite>
          </blockquote>
        ))}
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="newsletter">
      <form>
        <label htmlFor="email">Un mail por mes con el café del mes y nada más.</label>
        <input id="email" name="email" type="email" placeholder="tu@email.com" />
        <button type="submit">Suscribirme</button>
      </form>
    </section>
  );
}

function Footer() {
  return (
    <footer id="locales">
      <div>
        <p className="footer-address">
          Palermo — Gorriti 4820, CABA · Centro — Florida 655, CABA (direcciones ficticias)
        </p>
        <p>
          <strong>Contacto:</strong> hola@granonorte.com.ar · +54 11 5555-0123
        </p>
        <p>
          <strong>Redes:</strong> @granonorte
        </p>
        <p>Legal © 2026 Grano Norte. Proyecto educativo, marca ficticia.</p>
      </div>
      <img src={`${assets}/b2704.png`} alt="" />
    </footer>
  );
}

export default function App() {
  return (
    <main>
      <Header />

      <section className="hero" id="inicio">
        <div className="hero-content">
          <p className="eyebrow">CAFÉ DE ESPECIALIDAD · BUENOS AIRES</p>
          <h1>Café de origen, tostado acá a la vuelta.</h1>
          <p className="hero-description">
            Granos frescos cada semana, baristas que te conocen por tu nombre.
          </p>
          <a href="#carta">Ver la carta</a>
        </div>
      </section>

      <Benefits />
      <Favorites />
      <Testimonials />
      <section className="beans" aria-label="Nuestros granos">
        <img src={`${assets}/00b3e.png`} alt="Granos de café tostado" />
      </section>
      <Newsletter />
      <Footer />
    </main>
  );
}
