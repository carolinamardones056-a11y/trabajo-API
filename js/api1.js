const URL = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";

    let personajesGuardados = null;


  async function obtenerPersonajes() {
      if (personajesGuardados) {
        console.log("✅ Datos desde memoria (sin fetch)");
        return personajesGuardados;
      }

      console.log("🌐 Llamando a la API...");
      const res = await fetch(URL);
      const data = await res.json();

      personajesGuardados = data;
      console.log("✅ Datos guardados en memoria");
      return data;
    }


    async function mostrarLista() {
      const personajes = await obtenerPersonajes();

      let html = "<h3>Lista de personajes</h3>";
      personajes.forEach(p => {
        html += `
          <p>
            <b>ID:</b> ${p.id} -
            <b>Nombre:</b> ${p.name} -
            <b>Especie:</b> ${p.species}
            <br>
            <img src="${p.image}" width="80">
          </p>
          <hr>
        `;
      });

      document.getElementById("resultado").innerHTML = html;
    }

 
    async function agruparPorEspecie() {
      const personajes = await obtenerPersonajes();

      const grupos = personajes.reduce((acc, p) => {
        if (!acc[p.species]) acc[p.species] = [];
        acc[p.species].push(p);
        return acc;
      }, {});

      const especiesOrdenadas = Object.keys(grupos).sort();

      let html = "<h3>Agrupados por especie</h3>";

      especiesOrdenadas.forEach(especie => {
        html += `<h4>${especie}</h4><ul>`;
        grupos[especie].forEach(p => {
          html += `<li>${p.name} (ID: ${p.id})</li>`;
        });
        html += "</ul>";
      });

      document.getElementById("resultado").innerHTML = html;
    }

  
    async function mostrarFicha() {
      const personajes = await obtenerPersonajes();

      const id = prompt("Ingrese el ID del personaje (1 al 10):");
      const personaje = personajes.find(p => p.id == id);

      if (!personaje) {
        document.getElementById("resultado").innerHTML = "<p>No encontrado.</p>";
        return;
      }

      const html = `
        <h3>Ficha del personaje</h3>
        <p><b>ID:</b> ${personaje.id}</p>
        <p><b>Nombre:</b> ${personaje.name}</p>
        <p><b>Especie:</b> ${personaje.species}</p>
        <img src="${personaje.image}" width="150">
      `;

      document.getElementById("resultado").innerHTML = html;
    }