const apikey = 'Vdi2tXVm_A40NQnRlgMSep6er1P7Gsc6ASyBFHV4ayA';
const apiUrl = 'https://api.unsplash.com/search/photos'; // Correct endpoint for search


const error = document.getElementById('error');

let currentPage = 1;
let currentQuery = '';

const searchImages = () => {
    const query = document.getElementById('searchInput').value.trim();
    if (!query) {
        error.innerHTML = 'Please enter a search term...';
        return;

    }
    error.textContent
    currentQuery = query;
    currentPage = 1; // Reset to first page
    document.getElementById('image-container').innerHTML = ''; // Clear previous results
    fetchImages();
};

const loadMoreImages = () => {
    currentPage++;
};

const fetchImages = () => {
    fetch(`${apiUrl}?query=${currentQuery}&per_page=20&page=${currentPage}&client_id=${apikey}`)

        .then(res => res.json())
        .then(data => {
            const container = document.getElementById('image-container');

            data.results.forEach(img => {
                const link = document.createElement('a');
                link.href = img.links.html;
                link.target = '_blank';
                const image = document.createElement('img');
                image.src = img.urls.small;
                link.appendChild(image);
                container.appendChild(link);
            });
            if (data.results.length > 0) {
                document.getElementById('loadMoreContainer').style.display = 'block';
            }
            else {
                error.innerHTML = '<p>No Image Found. Try Diffrent Search Term</p>';
                document.getElementById('loadMoreContainer').style.display = 'none';
            }
        })
};




