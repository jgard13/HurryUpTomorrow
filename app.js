const songData = {
    'the-hills': {
        title: 'The Hills',
        album: 'Beauty Behind the Madness (2015)',
        imagen: 'beautybehindthemadness.png',
        facts: [
            'Alcanzó el #1 en Billboard Hot 100',
            'Producida por Illangelo y Mano',
            'Fue certificada 7x Platino en Estados Unidos',
            'El video musical tiene más de 800 millones de vistas en YouTube'
        ]
    },
    'blinding-lights': {
        title: 'Blinding Lights',
        album: 'After Hours (2020)',
        imagen: 'afterhours.png',
        facts: [
            'Canción más reproducida en Spotify (más de 4 mil millones)',
            'Inspirada en el synthwave de los 80s',
            'Estuvo 90 semanas en el Billboard Hot 100',
            'Fue la canción más popular de 2020 a nivel mundial'
        ]
    },
    'starboy': {
        title: 'Starboy',
        album: 'Starboy (2016)',
        imagen: 'starboy.png',
        facts: [
            'Colaboración con Daft Punk',
            'Ganó Grammy al Mejor Dúo/Grupo Pop',
            'El video muestra a The Weeknd destruyendo símbolos de su antigua vida',
            'Certificada 8x Platino en Estados Unidos'
        ]
    },
    'cant-feel-my-face': {
        title: "Can't Feel My Face",
        album: 'Beauty Behind the Madness (2015)',
        imagen: 'beautybehindthemadness.png',
        facts: [
            'Producida por Max Martin',
            'Tiene un sonido pop-funk inspirado en Michael Jackson',
            'Alcanzó el #1 en Billboard Hot 100',
            'Nominada a dos premios Grammy'
        ]
    },
    'save-your-tears': {
        title: 'Save Your Tears',
        album: 'After Hours (2020)',
        imagen: 'afterhours.png',
        facts: [
            'Remix con Ariana Grande alcanzó gran éxito',
            'Estuvo en el Top 10 del Billboard Hot 100 por 50 semanas',
            'El video muestra a The Weeknd con cirugía plástica prostética',
            'Certificada 3x Platino en Estados Unidos'
        ]
    },
    'earned-it': {
        title: 'Earned It',
        album: 'Fifty Shades of Grey Soundtrack (2015)',
        imagen: 'beautybehindthemadness.png',
        facts: [
            'Nominada al Oscar a Mejor Canción Original',
            'Ganó Grammy a Mejor Canción R&B',
            'Fue parte de la banda sonora de "50 Sombras de Grey"',
            'Su video tiene más de 600 millones de vistas'
        ]
    },
    'often': {
        title: 'Often',
        album: 'Beauty Behind the Madness (2015)',
        imagen: 'beautybehindthemadness.png',
        facts: [
            'Producida por Ben Billions',
            'Alcanzó el Top 20 en Billboard Hot 100',
            'Tiene un estilo R&B oscuro característico de The Weeknd',
            'Certificada 3x Platino en Estados Unidos'
        ]
    },
    'die-for-you': {
        title: 'Die For You',
        album: 'Starboy (2016)',
        imagen: 'starboy.png',
        facts: [
            'Se volvió viral en TikTok años después de su lanzamiento',
            'Alcanzó el #1 en Billboard en 2023, 6 años después',
            'Remix con Ariana Grande fue lanzado en 2023',
            'Una de las canciones con mayor longevidad en las listas'
        ]
    }
};

document.getElementById('search-btn').addEventListener('click', function() {
    const select = document.getElementById('song-select');
    const selectedSong = select.value;
    
    if (selectedSong && songData[selectedSong]) {
        displaySongInfo(selectedSong);
    }
});

function displaySongInfo(songId) {
    const song = songData[songId];
    const cardBody = document.querySelector('.song-info .card-body');
    
    const html = `
        <div class="row">
            <div class="col-md-4 text-center mb-3">
                <img src="${song.imagen}" alt="${song.title}" class="img-fluid song-image">
            </div>
            <div class="col-md-8">
                <h3>${song.title}</h3>
                <p>${song.album}</p>
                <h5>Curiosidades:</h5>
                <ul>
                    ${song.facts.map(fact => `<li>${fact}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;
    
    cardBody.innerHTML = html;
}
document.getElementById('song-select').addEventListener('change', function() {
    document.getElementById('search-btn').click();
});
