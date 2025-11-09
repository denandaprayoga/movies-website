function getData(url, success, error) {
  // Membuat objek XMLHttpRequest
  const xhr = new XMLHttpRequest();

  // Menentukan method dan URL tujuan
  xhr.open("GET", url);

  // Event handler ketika request berubah status
  xhr.onreadystatechange = function () {
    // Cek jika request selesai
    if (xhr.readyState === 4) {
      // Status 200 artinya sukses
      if (xhr.status === 200) {
        // Kirim hasil respon ke callback 'success'
        success(JSON.parse(xhr.responseText));
      } else {
        // Kirim error jika gagal
        error(xhr.statusText);
      }
    }
  };

  // Mengirim request ke server
  xhr.send();
}

function getMovieDetail(url, success, error) {
  const xhr = new XMLHttpRequest();

  xhr.open("GET", url);
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4) {
      if (xhr.status === 200) {
        success(JSON.parse(xhr.responseText));
      } else {
        error(xhr.statusText);
      }
    }
  };

  xhr.send();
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

const btnSearch = document.querySelector(".search-button");
btnSearch.addEventListener("click", function () {
  getData(
    "http://www.omdbapi.com/?apikey=f71819b8&s=" +
      document.querySelector(".input-keyword").value,
    (response) => {
      const movies = response.Search;
      let cards = "";
      const containerCards =
        document.getElementsByClassName("container-cards")[0];
      movies.forEach((m) => {
        cards += addCards(m);
      });
      containerCards.innerHTML = cards;

      document.addEventListener("click", function (e) {
        if (e.target.classList.contains("movie-detail-button")) {
          e.preventDefault(); // supaya href="#" tidak reload halaman
          getMovieDetail(
            "http://www.omdbapi.com/?apikey=f71819b8&i=" +
              e.target.dataset.imdbid,
            (m) => {
              const movieDetail = movieDetailModal(m);
              document.querySelector(".modal-body").innerHTML = movieDetail;
            }
          );

          // Tampilkan modal (jika belum otomatis)
          const modalEl = document.getElementById("movieDetailModal");
          // jika belum ada instance, buat; kalau ada ambil yang sudah ada
          const modal = bootstrap.Modal.getOrCreateInstance(modalEl);

          // tampilkan modal
          modal.show();

          // tutup modal (misal dari tombol custom)
          modal.hide();
        }
      });
    },
    (error) => console.log(error)
  );
});
