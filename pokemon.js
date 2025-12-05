// 1. Realiza la petición a la API para obtener la lista de Pokémon
    fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(response => {
        if (!response.ok) {
          throw new Error('Error al obtener los datos de la API');
        }
        return response.json();
      })
      .then(data => {
        const container = document.getElementById('pokemon-container');
        // 2. Itera sobre la lista de Pokémon
        data.results.forEach(pokemon => {
          // 3. Realiza una petición para obtener los detalles de cada Pokémon
          fetch(pokemon.url)
            .then(response => {
              if (!response.ok) {
                throw new Error('Error al obtener detalles del Pokémon');
              }
              return response.json();
            })
            .then(details => {
              // 4. Muestra el nombre y la imagen en consola
              console.log(`Nombre: ${details.name}`);
              console.log(`Imagen: ${details.sprites.front_default}`);

              // 5. Crea una carta para cada Pokémon en el HTML
              const card = document.createElement('div');
              card.className = 'pokemon-card';
              card.innerHTML = `
                <h3>${details.name.toUpperCase()}</h3>
                <img src="${details.sprites.front_default}" alt="${details.name}">
                <p>ID: ${details.id}</p>
              `;
              container.appendChild(card);
            })
            .catch(error => {
              console.error('Error al obtener detalles del Pokémon:', error);
            });
        });
      })
      .catch(error => {
        console.error('Hubo un error al obtener los datos de la API:', error);
      });