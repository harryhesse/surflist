import heroBackgroundImage from "../../assets/hero-bg.jpg";
function Hero() {
  return (
    <div
      class="relative grid min-h-72 place-content-center bg-cover bg-bottom px-6 py-12 text-center"
      style={{ backgroundImage: `url(${heroBackgroundImage})` }}
    >
      <div class="absolute inset-0 bg-cyan-500/40"></div>

      <div class="relative z-10 text-white">
        <h1 class="font-raleway mb-5 text-3xl font-bold">
          Compra y vende material de surf
        </h1>
        <p class="text-lg">
          Conecta con otros surfistas, dale una segunda vida a tu equipo o
          renueva tu quiver sin vaciar el bolsillo.
        </p>
      </div>
    </div>
  );
}

export default Hero;
