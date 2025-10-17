import React, { useEffect, useState } from "react";
import "./style.css";

export default function Original() {
  const [personajes, setPersonajes] = useState([]);
  const [personajeActual, setPersonajeActual] = useState(null);
  const [opciones, setOpciones] = useState([]);
  const [puntaje, setPuntaje] = useState(0);
  const [vidas, setVidas] = useState(3);
  const [mensaje, setMensaje] = useState("");

  // Cargar personajes de la API
  useEffect(() => {
    const fetchData = async () => {
      try {
        const resp = await fetch("https://thronesapi.com/api/v2/Characters");
        const data = await resp.json();
        setPersonajes(data);
        generarRonda(data);
      } catch (error) {
        console.error("Error al cargar personajes:", error);
      }
    };
    fetchData();
  }, []);

  // Generar nueva ronda
  const generarRonda = (lista) => {
    if (!lista || lista.length < 4) return;

    // Elegir personaje aleatorio
    const personaje = lista[Math.floor(Math.random() * lista.length)];

    // Obtener 3 nombres falsos distintos
    const opcionesFalsas = [];
    while (opcionesFalsas.length < 3) {
      const random = lista[Math.floor(Math.random() * lista.length)];
      if (
        random.id !== personaje.id &&
        !opcionesFalsas.some((p) => p.id === random.id)
      ) {
        opcionesFalsas.push(random);
      }
    }

    // Mezclar el correcto entre las opciones
    const opcionesMezcladas = [...opcionesFalsas, personaje].sort(
      () => Math.random() - 0.5
    );

    setPersonajeActual(personaje);
    setOpciones(opcionesMezcladas);
    setMensaje("");
  };

  const manejarRespuesta = (opcion) => {
    if (!personajeActual) return;

    if (opcion.id === personajeActual.id) {
      setPuntaje(puntaje + 1);
      setMensaje("✅ ¡Correcto!");
      setTimeout(() => generarRonda(personajes), 1000);
    } else {
      setVidas(vidas - 1);
      setMensaje(`❌ Incorrecto. Era ${personajeActual.fullName}`);
      if (vidas - 1 > 0) {
        setTimeout(() => generarRonda(personajes), 1500);
      }
    }
  };

  if (vidas <= 0) {
    return (
        
      <div className="container">
        <h1>Juego terminado 😢</h1>
        <p>Puntaje final: {puntaje}</p>
        <button onClick={() => window.location.reload()}>Reiniciar</button>
      </div>
    );
  }

  if (!personajeActual) return <p>Cargando...</p>;

  return (
    <body>
        <div className="container">
        <h1>¿Quién es este personaje?</h1>
        <p>Puntaje: {puntaje} | Vidas: {vidas} ❤️</p>

        <div className="card">
            <img src={personajeActual.imageUrl} alt="personaje" />
        </div>

        <div className="opciones">
            {opciones.map((o) => (
            <button key={o.id} onClick={() => manejarRespuesta(o)}>
                {o.fullName}
            </button>
            ))}
        </div>

        {mensaje && <p className="mensaje">{mensaje}</p>}
        </div>
    </body>
  );
}
