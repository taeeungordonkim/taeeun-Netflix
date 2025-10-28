(function () {
    const API_KEY = '8e525fb0c1b41b113d253fc9871bde5d';
    const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&region=KR&page=1`;
    const IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

    const grid = document.getElementById('movie-grid');
    const statusEl = document.getElementById('status');

    async function fetchNowPlaying() {
        try {
            statusEl.textContent = '불러오는 중…';
            const res = await fetch(API_URL, { cache: 'no-store' });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            if (!data || !Array.isArray(data.results)) throw new Error('빈 응답');
            renderMovies(data.results);
            statusEl.textContent = `총 ${data.results.length}편`;
        } catch (err) {
            console.error(err);
            statusEl.textContent = '데이터를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.';
        }
    }

    function renderMovies(movies) {
        grid.innerHTML = '';
        movies.forEach((movie) => {
            const title = movie.title || movie.name || '제목 없음';
            const year = (movie.release_date && movie.release_date.slice(0, 4)) || '';
            const posterPath = movie.poster_path ? `${IMAGE_BASE}${movie.poster_path}` : '';

            const card = document.createElement('article');
            card.className = 'card';
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', title);

            const img = document.createElement('img');
            img.className = 'poster';
            img.alt = title;
            if (posterPath) {
                img.src = posterPath;
                img.loading = 'lazy';
            } else {
                img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="500" height="750"><rect width="100%" height="100%" fill="#111"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#777" font-family="Arial,Helvetica,sans-serif" font-size="22">No Image</text></svg>`);
            }

            const caption = document.createElement('div');
            caption.className = 'title';
            const titleEl = document.createElement('div');
            titleEl.textContent = title;
            caption.appendChild(titleEl);
            if (year) {
                const yearEl = document.createElement('div');
                yearEl.className = 'year';
                yearEl.textContent = year;
                caption.appendChild(yearEl);
            }

            card.appendChild(img);
            card.appendChild(caption);
            grid.appendChild(card);
        });
    }

    fetchNowPlaying();
})();


