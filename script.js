// function getTrack() {
//   const tracks = fetch(
//     "https://itunes.apple.com/search?term=wizkid&media=music&entity=song&limit20",
//   )
//     .then((response) => {
//       return response.json();
//     })
//     .then((songs) => {
//       console.log(songs);
//     });

//   return tracks;
// }
// NAV OR SIDEBAR
// ENTERTAINMENT NEWS //
//MUSIC PAGE
//MOVIE PAGE
//ENTERTAINMENT NEWS PAGE
// DETAILS PAGE FOR MOVIES OR MUSIC
//TOP CHARTS PAGE
//ABOUT PAGE
//BETTER UI FOR THE HOMEPAGE

async function getMovieGenre() {
  const genreMap = {};
  const movieGenre = await fetch(
    `https://api.themoviedb.org/3/genre/movie/list?api_key=${API_KEY}`,
  );
  const genres = await movieGenre.json();
  genres.genres.forEach((gen) => {
    genreMap[gen.id] = gen.name;
  });
  return genreMap;
}

async function getPopularMovies(genre) {
  const data = await fetch(
    `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`,
  );
  const res = await data.json();
  const movies = res.results;
  console.log(movies);

  let html = "";
  movies.forEach((movie) => {
    const backdrop = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

    html += `
     <div>
          <div
            class="movie-card"
            style="background-image: url(${backdrop})"
          >
            <div class="movie-info">
              <h6>${movie.title}</h6>
            </div>
          </div>
          <div class="movie-meta">
            <span class="rating movie-tag">★ ${movie.vote_average.toFixed(1)}</span>
            <span class="dot">•</span>
            <span class="movie-tag">${movie.release_date.slice(0, 4)}</span>
            <span class="dot">•</span>
            <span class=" movie-tag">${genre[movie.genre_ids[0]]}</span>
             
            <span class=" movie-tag">${
              movie.genre_ids.length >= 2 ? genre[movie.genre_ids[1]] : ""
            }</span>
          </div>
        </div> 
    `;
  });
  document.querySelector(".trending-movies").innerHTML = html;
  const movieRow = document.querySelector(".trending-movies");
  document.querySelector(".movie-slide-right").addEventListener("click", () => {
    movieRow.scrollBy({ left: 1000, behavior: "smooth" });
  });

  document.querySelector(".movie-slide-left").addEventListener("click", () => {
    movieRow.scrollBy({ left: -1000, behavior: "smooth" });
  });
}

async function getMovies(genre) {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`,
    );
    const data = await res.json();
    const movies = data.results;

    let html = "";

    movies.forEach((movie) => {
      const backdrop = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

      html += `
      <div
          class="carousel-container active"
          style="background-image: url(${backdrop})"
        >
     
        <div class="carousel-data">
          <h1 class="title">${movie.title}</h1>
          <div class="meta">
            <span class="rating">★ ${movie.vote_average.toFixed(1)} </span>
            <span class="dot">•</span>
            <span>${movie.release_date.slice(0, 4)}</span>
            <span class="dot">•</span>
            <span class="genre-tag">${genre[movie.genre_ids[0]]}</span>
            <span class="genre-tag">${movie.genre_ids.length >= 2 ? genre[movie.genre_ids[1]] : ""}</span>
          </div>
  
            <p class="description">
            ${movie.overview.length > 300 ? movie.overview.slice(0, 300) + "..." : movie.overview}
            </p>
  
            <div class="buttons">
              <button class="btn play">▶ Play</button>
              <button class="btn info">See More</button>
            </div>
          </div>
        </div>
    
    `;
    });

    document.querySelector(".hero").innerHTML = html;
  } catch (error) {
    console.log(error, "please try again");
  }
}

async function getTrendingSongs() {
  const data = await fetch(
    `https://ws.audioscrobbler.com/2.0/?method=chart.gettoptracks&limit=20&api_key=${LAST_FM_KEY}&format=json`,
  );

  const response = await data.json();
  const music = response.tracks.track;
  let html = await findSong(music);

  document.querySelector(".trending-music").innerHTML += html;

  const musicRow = document.querySelector(".trending-music");

  document.querySelector(".music-slide-right").addEventListener("click", () => {
    musicRow.scrollBy({ left: 1000, behavior: "smooth" });
  });

  document.querySelector(".music-slide-left").addEventListener("click", () => {
    musicRow.scrollBy({ left: -1000, behavior: "smooth" });
  });
}

async function findSong(music) {
  const cards = Promise.all(
    music.map(async (track) => {
      const trackName = track.name;
      const artistName = track.artist.name;
      const getSong = await fetch(
        `https://itunes.apple.com/search?term=${artistName} + ${trackName}&media=music&limit=1`,
      );
      const song = await getSong.json();

      let trackDetails = song.results[0];
      const bigImage = trackDetails?.artworkUrl100.replace(
        "100x100",
        "600x600",
      );

      return `
       <div class="music-album">
          <div class="music-image">
            <img src="${bigImage}" alt="" />
          </div>
          <div class="music-info">
            <p class="music-name">${trackDetails?.trackName}</p>
            <span class="artist">${trackDetails?.artistName}</span>
          </div>
        </div>
  
      `;
    }),
  );

  const html = (await cards).join("");

  return html;
}

async function init() {
  let genre = await getMovieGenre();

  await getTrendingSongs();
  await getPopularMovies(genre);

  getMovies(genre).then(() => {
    console.log("starting");
    const container = document.querySelectorAll(".carousel-container");
    container.forEach((container) => {
      container.classList.remove("active");
    });
    let current = 0;
    container[0].classList.add("active");

    function nextSlide() {
      const currentSlide = container[current];

      let next = current + 1;

      if (next >= container.length) next = 0;
      const nextSlide = container[next];

      currentSlide.classList.add("prev");
      nextSlide.classList.add("active");

      setTimeout(() => {
        currentSlide.classList.remove("active");
        currentSlide.classList.remove("prev");
      }, 1000);

      current = next;
    }
    setInterval(nextSlide, 10000);
  });
}
init();
