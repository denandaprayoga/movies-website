const btnSearch = document.querySelector(".search-button");
btnSearch.addEventListener("click", async function () {
  const keyword = document.querySelector(".input-keyword").value;
  const movies = await getMovies(keyword);
  updateUI(movies);
});

//event binding
document.addEventListener("click", async function (e) {
  if (e.target.classList.contains("movie-detail-button")) {
    const imdbid = e.target.dataset.imdbid;
    const moviesDetails = await getMovieDetail(imdbid);
    updateUIDetail(moviesDetails);
  }
});

function getMovieDetail(imdbID) {
  return fetch("http://www.omdbapi.com/?apikey=f71819b8&i=" + imdbID)
    .then((response) => response.json())
    .then((m) => m);
}

function updateUIDetail(m) {
  const modalBody = document.querySelector(".modal-body");
  modalBody.innerHTML = movieDetailModal(m);
}

function getMovies(keyword) {
  return fetch("http://www.omdbapi.com/?apikey=f71819b8&s=" + keyword)
    .then((response) => response.json())
    .then((response) => response.Search);
}

function updateUI(movies) {
  let cards = "";
  movies.forEach((m) => {
    cards += addCards(m);
  });
  document.querySelector(".container-cards").innerHTML = cards;
}

function addCards(m) {
  return `
      <div class="col-md-4 my-5">
          <div class="card">
            <img src="${m.Poster}" class="card-img-top" />
            <div class="card-body">
              <h5 class="card-title">${m.Title}</h5>
              <h6 class="card-subtitle mb-2 text-muted">${m.Year}</h6>
              <a href="#" class="btn btn-primary movie-detail-button" data-imdbid="${m.imdbID}" data-bs-toggle="modal" data-bs-target="#movieDetailModal">Show Details</a>
            </div>
          </div>
        </div>`;
}

function movieDetailModal(m) {
  return `<div class="container-fluid">
              <div class="row">
                <div class="col-md-3">
                  <img src="${m.Poster}" alt="" class="img-fluid" />
                </div>
                <div class="col-md">
                  <ul class="list-group">
                    <li class="list-group-item"><h4>${m.Title} (${m.Year})</h4></li>
                    <li class="list-group-item">
                      <strong>Director : </strong>${m.Director}
                    </li>
                    <li class="list-group-item">
                      <strong>Actors : </strong>${m.Actors}
                    </li>
                    <li class="list-group-item">
                      <strong>Writer : </strong>${m.Writer}
                    </li>
                    <li class="list-group-item">
                      <strong>Plot : </strong>${m.Plot}
                    </li>
                  </ul>
                </div>
              </div>
            </div>`;
}
