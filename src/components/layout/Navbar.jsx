import surflistLogo from "../../assets/surflist.svg";
function Navbar() {
  return (
    <header className="shadow">
      <nav className="mx-auto flex h-14 max-w-7xl items-center px-4">
        <div className="flex items-center gap-2">
          <img className="size-10" src={surflistLogo} alt="Surflist logo" />{" "}
          <span className="text-lg font-bold text-cyan-500 uppercase">
            Surflist
          </span>
        </div>
        <div className="itemc flex grow justify-between">
          <ul className="ml-4 flex items-center gap-4">
            <li>
              <a
                className="text-slate-700 transition-colors hover:text-slate-900"
                href=""
              >
                Anuncios
              </a>
            </li>
          </ul>
          <div>
            <button className="h-8 cursor-pointer rounded-sm bg-slate-100 px-4 transition-colors hover:bg-slate-200">
              Iniciar sesión
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
