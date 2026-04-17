import perfil from '../img/neuzinete.jpeg';

export default function Sobre() {
    return (
        <section id="sobre">
            <h2>Sobre Mim</h2>
            <h2>Ola, Eu sou Neuzinete Mello</h2>
            {/* Lembre-se de colocar a imagem na pasta 'public' */}
            <img src={perfil} alt="Foto de Neuzinete Mello" />
            <p>Sou estudante de Sistemas para Internet e apaixonada por tecnologia.</p>
        </section>
    );
}