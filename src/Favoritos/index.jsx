import React, { useContext } from "react";
import { AppContext } from "../Contexto/contexto";
import "./style.css";

function Favoritos() {
  const { favoritos, setFavoritos } = useContext(AppContext);

  const quitarFavorito = (id) => {
    setFavoritos(favoritos.filter((f) => f.id !== id));
  };

  return (
    <div className="container">
      <h1>Mis Favoritos ❤️</h1>
      {favoritos.length === 0 ? (
        <p>No tienes personajes en favoritos</p>
      ) : (
        <div className="grid">
          {favoritos.map((p) => (
            <div key={p.id} className="card">
              <img src={p.imageUrl} alt={p.fullName} />
              <h3>{p.fullName}</h3>
              <p><strong>Casa:</strong> {p.family || "Desconocida"}</p>
              <button onClick={() => quitarFavorito(p.id)}>Quitar ❤️</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favoritos;
