import React, { useEffect, useState, useContext } from "react";
import { AppContext } from "../Contexto/contexto";
import { Link } from "react-router-dom";
import "./style.css";

function Home() {
  const [personajes, setPersonajes] = useState([]);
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
      <h1>Personajes de Game of Thrones</h1>

      <div className="grid">
        {personajes.map((p) => (
          <div key={p.id} className="card">
            <img src={p.imageUrl} alt={p.fullName} />
            <h3>{p.fullName}</h3>
            <p><strong>Casa:</strong> {p.family || "Desconocida"}</p>
            <button onClick={() => toggleFavorito(p)}>
              {favoritos.some((f) => f.id === p.id) ? "Quitar ❤️" : "Agregar 🤍"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
