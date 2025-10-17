import React, { useEffect, useState, useContext } from "react";
import { AppContext } from "../Contexto/contexto";
import "./style.css";


function Detalle() {
  const [personajes, setPersonajes] = useState([]);
  const [busquedaNombre, setBusquedaNombre] = useState("");
  const [busquedaCasa, setBusquedaCasa] = useState("");
  const [modo, setModo] = useState("ambos");
  const { favoritos, setFavoritos } = useContext(AppContext);

  useEffect(() => {
    const fetchPersonajes = async () => {
      try {
        const resp = await fetch("https://thronesapi.com/api/v2/Characters");
        const data = await resp.json();
        setPersonajes(data);
      } catch (error) {
        console.error("Error al cargar personajes:", error);
      }
    };
    fetchPersonajes();
  }, []);

  const listaFiltrada = personajes.filter((p) => {
    const nombreCoincide = p.fullName.toLowerCase().includes(busquedaNombre.toLowerCase());
    const casaCoincide = p.family.toLowerCase().includes(busquedaCasa.toLowerCase());
    if (modo === "nombre") return nombreCoincide;
    if (modo === "casa") return casaCoincide;
    return nombreCoincide && casaCoincide;
  });

  const toggleFavorito = (p) => {
    const existe = favoritos.find((f) => f.id === p.id);
    if (existe) {
      setFavoritos(favoritos.filter((f) => f.id !== p.id));
    } else {
      setFavoritos([...favoritos, p]);
    }
  };

  return (
    <div className="container">
      <h1>Buscar Personajes</h1>

      <div className="buttons">
        <button className={modo === "nombre" ? "activo" : ""} onClick={() => setModo("nombre")}>
          Filtrar por Nombre
        </button>
        <button className={modo === "casa" ? "activo" : ""} onClick={() => setModo("casa")}>
          Filtrar por Casa
        </button>
        <button className={modo === "ambos" ? "activo" : ""} onClick={() => setModo("ambos")}>
          Filtrar Ambos
        </button>
      </div>

      <div className="buscadores">
        {(modo === "nombre" || modo === "ambos") && (
          <input
            type="text"
            placeholder="Buscar por nombre..."
            value={busquedaNombre}
            onChange={(e) => setBusquedaNombre(e.target.value)}
          />
        )}
        {(modo === "casa" || modo === "ambos") && (
          <input
            type="text"
            placeholder="Buscar por casa..."
            value={busquedaCasa}
            onChange={(e) => setBusquedaCasa(e.target.value)}
          />
        )}
      </div>

      <div className="lista">
        {listaFiltrada.length === 0 ? (
          <p>No se encontraron resultados</p>
        ) : (
          <ul className="grid">
            {listaFiltrada.map((p) => (
              <li key={p.id} className="card">
                <img src={p.imageUrl} alt={p.fullName} />
                <h3>{p.fullName}</h3>
                <p><strong>Casa:</strong> {p.family || "Desconocida"}</p>
                <button onClick={() => toggleFavorito(p)}>
                  {favoritos.some((f) => f.id === p.id) ? "Quitar ❤️" : "Agregar 🤍"}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default Detalle;
