// app.js
async function loadCharacters() {
  const tableBody = document.querySelector('#character-table tbody');

  try {
    const response = await fetch('https://rickandmortyapi.com/api/character');
    const data = await response.json();

    const characters = data.results;

    // töröljük a korábbi tartalmat
    tableBody.innerHTML = '';

    // végigmegyünk a karaktereken, és feltöltjük a táblázatot
    characters.forEach(character => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td><img src="${character.image}" alt="${character.name}" width="50"></td>
        <td>${character.name}</td>
        <td>${character.species}</td>
        <td>${character.status}</td>
      `;

      tableBody.appendChild(row);
    });
  } catch (error) {
    console.error('Hiba történt az adatok lekérésekor:', error);
    tableBody.innerHTML = `<tr><td colspan="4">Hiba történt az API betöltésekor.</td></tr>`;
  }
}

loadCharacters();
