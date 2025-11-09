import Hero from "../components/layout/Hero";

function HomePage() {
  return (
    <>
      <Hero />

      <section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-6 rounded-lg bg-slate-100 p-6 shadow">
            <div>
              <h2 className="font-raleway text-xl font-bold">
                Para vendedores
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta
                placeat tenetur, quaerat maxime esse ducimus asperiores
                accusamus alias est id dolor sapiente autem quae quam quod nulla
                commodi eveniet ea!
              </p>
            </div>
            <btton className="inline-flex h-10 cursor-pointer items-center rounded-sm bg-slate-500 px-4 font-semibold text-white transition-colors hover:bg-slate-600">
              Publicar anuncio
            </btton>
          </div>
          <div className="space-y-6 rounded-lg bg-cyan-100 p-6 shadow">
            <div>
              <h2 className="font-raleway text-xl font-bold">
                Para compradores
              </h2>
              <p>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Soluta
                placeat tenetur, quaerat maxime esse ducimus asperiores
                accusamus alias est id dolor sapiente autem quae quam quod nulla
                commodi eveniet ea!
              </p>
            </div>
            <button className="inline-flex h-10 cursor-pointer items-center rounded-sm bg-cyan-500 px-4 font-semibold text-slate-900 transition-colors hover:bg-cyan-600">
              Ver anuncios
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
