import './About.css';
import man from '../../assets/man.png';


const About = () => {
    return (
        <section id="about" className="about">
            <div className="about__content">
                <h2 className="about__title">About me</h2>
                <p className="about__paragraph">
                    Soy un programador apasionado por el desarrollo de software y la creación de soluciones tecnológicas.
                </p>
                <p className="about__paragraph">
                    Me especializo en el desarrollo web y de aplicaciones, utilizando tecnologías modernas para construir proyectos funcionales, intuitivos y escalables.
                </p>
                <p className="about__paragraph">
                    Disfruto aprender constantemente, enfrentar nuevos desafíos y transformar ideas en productos digitales de calidad.
                </p>
                <a href="#" className="btn btn__light">Check my Github</a>
            </div>

            <figure className="about__figure">
                <img src={man} className="about__picture" alt="spiderman" />
            </figure>
        </section>

    )
}

export default About