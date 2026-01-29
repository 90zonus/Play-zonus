const canciones = [
  // SECCION TRAP (Corregido a minúsculas)
  { artista: "zonus", titulo: "loop", archivo: "1Trap", genero: "loop" },
  { artista: "zonus", titulo: "loop", archivo: "2trap", genero: "loop" },
  { artista: "zonus", titulo: "loop", archivo: "3trap", genero: "loop" },
  
  
  { artista: "zonus", titulo: "loop", archivo: "4trap", genero: "loop" },
  
  
  { artista: "zonus", titulo: "loop", archivo:
      "5trap", genero: "loop" },
      
      
  { artista: "zonus", titulo: "loop", archivo:
      "6trap", genero: "loop" },
      
  
  // SECCION POP
  { artista: "zonus", titulo: "Life 1", archivo: "ZONUS", genero: "pop" },
  { artista: "zonus", titulo: "Life 2", archivo: "ZONUS", genero: "pop" },
  { artista: "zonus", titulo: "Life 3", archivo: "ZONUS", genero: "pop" },
  
  // SECCION ROCK
  { artista: "zonus", titulo: "Night 1", archivo: "ZONUS", genero: "rock" },
  { artista: "zonus", titulo: "Night 2", archivo: "ZONUS", genero: "rock" },
  { artista: "zonus", titulo: "Night 3", archivo: "ZONUS", genero: "rock" }
];

let audioEnReproduccion = null;

function mostrarCanciones() {
  canciones.forEach(c => {
    // Esto ahora buscará correctamente "lista-trap", "lista-pop", etc.
    const contenedor = document.getElementById(`lista-${c.genero}`);
    
    if (contenedor) {
      const div = document.createElement("div");
      div.className = "reproductor";

      div.innerHTML = `
        <div class="info-beat">
          <strong>${c.artista}</strong> - <span>${c.titulo}</span>
        </div>
        <audio controls loop preload="metadata" controlsList="nodownload">
           <source src="${c.archivo}.m4a" type="audio/mp4">
        </audio>
      `;

      contenedor.appendChild(div);

      const audioActual = div.querySelector("audio");

      audioActual.onplay = () => {
        if (audioEnReproduccion && audioEnReproduccion !== audioActual) {
          audioEnReproduccion.pause();
        }
        audioEnReproduccion = audioActual;
      };
    } else {
        console.log("No se encontró el contenedor para:", c.genero);
    }
  });
}

document.addEventListener("DOMContentLoaded", mostrarCanciones);
