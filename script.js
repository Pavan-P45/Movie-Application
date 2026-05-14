const API_URL = 'movies.json'; 
const main = document.getElementById('main');
const form = document.getElementById('form');
const search = document.getElementById('search');


fetchMovies(API_URL);


async function fetchMovies(url) {
    const response = await fetch(url);
    const data = await response.json();
    displayMovies(data); 
}


function displayMovies(movies) {
    main.innerHTML = ''; 

    movies.forEach((movie) => {
        const { title, poster_path, vote_average, overview, genres, actors, release_year, trailer } = movie;

        const movieEl = document.createElement('div');
        movieEl.classList.add('movie');
  
        movieEl.style.backgroundImage = `url(${poster_path})`;

        movieEl.innerHTML = `
            <div class="movie-info">
                <h3>${title}</h3>
                <span class="${getClassByRate(vote_average)}">${vote_average}</span>
            </div>
            <div class="overview">
                <h3>Overview</h3>
                <p>${overview}</p>
                <p><strong>Genres:</strong> ${genres.join(', ')}</p>
                <p><strong>Actors:</strong> ${actors.join(', ')}</p>
                <p><strong>Release Year:</strong> ${release_year}</p>
                <a href="${trailer}" target="_blank">Watch Trailer</a>
            </div>
        `;
        main.appendChild(movieEl);
    });
}


function getClassByRate(vote) {
    if (vote >= 8) {
        return 'green';
    } else if (vote >= 5) {
        return 'orange';
    } else {
        return 'red';
    }
}


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const searchTerm = search.value.toLowerCase();

  
    if (searchTerm && searchTerm !== '') {
        fetch(API_URL)
            .then((response) => response.json())
            .then((data) => {
                const filteredMovies = data.filter((movie) =>
                    movie.title.toLowerCase().includes(searchTerm)
                );
                displayMovies(filteredMovies);
            });

        search.value = ''; 
    } else {
        fetchMovies(API_URL); 
    }
});
