// Apresenta a empresa e sua experiência profissional.
export function AboutSection() {
  return <section id="sobre" className="load-block load-about" aria-labelledby="about-title">
    <div className="container load-split">
      <div><p className="load-label">05 / Sobre a LOAD</p><h2 id="about-title">Tecnologia feita por pessoas que entendem de desenvolvimento.</h2>
        <p className="load-lead">Somos de Rio do Sul, Santa Catarina. Desenvolvemos soluções digitais sob medida e mantemos o contato direto entre você e quem desenvolve.</p>
        <p className="load-lead">Antes de escolher ferramentas, conversamos para entender como o seu negócio funciona e o que precisa mudar.</p>
      </div>
      <div className="load-experience"><strong>12<span> anos</span></strong><p>de experiência profissional em desenvolvimento</p></div>
    </div>
  </section>
}
