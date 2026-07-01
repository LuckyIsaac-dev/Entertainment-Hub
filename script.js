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

// function getMovies() {
//   const movies = fetch(
//     `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}`,
//   )
//     .then((response) => {
//       return response.json();
//     })
//     .then((movies) => {
//       console.log(movies);
//     });

//   return movies;
// }

// async function loadPage() {
//   try {
//     await Promise.all([getTrack(), getMovies()]);
//     console.log("page has loaded await feature");
//   } catch (error) {
//     console.log("unexpected errro in async await");
//   }
// }

// loadPage();
const carouselList = [
  {
    image: "image-1.jpg",
    title: "Polygamist",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-7.jpg",
    title: "Obession",
    description: " ",
  },
  {
    image: "image-3.jpg",
    title: "Godfather",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-4.jpg",
    title: "Flash",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-5.jpg",
    title: "Arrow",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },

  {
    image: "image-6.jpg",
    title: "From",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-7.jpg",
    title: "From",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-8.jpg",
    title: "THE HOUSE OF DRAGONS",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-9.png",
    title: "Tomorrow War",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
  {
    image: "image-10.jpg",
    title: "Justice leagues",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
  },
];
i = -1;
// function carousel() {
//   if (i === carouselList.length - 1) {
//     console.log(i);
//     i = 0;
//   } else {
//     i++;

//     let carouselData = carouselList[i];
//     console.log(carouselData);
//     let html = `
//           <div class="carousel-body">
//            <div class="carousel-image">
//               <img src="images/${carouselData.image}" alt="" />
//             </div>
//             <div class="carousel-data">
//               <h3>${carouselData.title}</h3>
//               <p>
//               ${carouselData.description}
//               </p>
//               </div>
//             </div>`;

//     document.querySelector(".carousel-container").innerHTML = html;
//   }
// }

// setInterval(carousel, 2000);
async function getMovies() {
  try {
    const res = await fetch(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${API_KEY}`,
    );
    const data = await res.json();
    const movies = data.results;
    console.log(movies);
    let html = "";

    movies.forEach((movie) => {
      const backdrop = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

      html += `
      <div
          class="carousel-container active"
          style="background-image: url(${backdrop})"
        >
     
        <div class="carousel-data">
          <h2 class="title">${movie.title}</h2>
          <div class="meta">
            <span class="rating">★ ${movie.vote_average.toFixed(1)} </span>
            <span class="dot">•</span>
            <span>${movie.release_date.slice(0, 4)}</span>
            <span class="dot">•</span>
            <span class="genre-tag">${movie.media_type}</span>
            <span class="genre-tag">Adventure</span>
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

  // console.log(hero);
}

getMovies().then(() => {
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

async function trendingMusic() {
  const data = await fetch(
    "https://itunes.apple.com/us/rss/topsongs/limit=20/json",
  );
  const response = await data.json();
  const music = response.feed.entry;
  let html = "";

  music.forEach((song) => {
    const artist = song["im:artist"].label;
    const musicTitle = song["im:name"].label;
    const image = song["im:image"];
    console.log(image);
    html += `
     <div class="music-album">
        <div class="music-image">
          <img src="${image[2].label}" alt="" />
        </div>
        <div class="music-info">
          <p class="music-name">${musicTitle}</p>
          <span class="artist">${artist}</span>
        </div>
      </div>
    
    `;
  });
  document.querySelector(".trending-music").innerHTML += html;
  const musicRow = document.querySelector(".trending-music");
  document.querySelector(".next-slide").addEventListener("click", () => {
    musicRow.scrollBy({ left: 1000, behavior: "smooth" });
  });

  document.querySelector(".next-slide-left").addEventListener("click", () => {
    musicRow.scrollBy({ left: -1000, behavior: "smooth" });
  });
}
trendingMusic();
