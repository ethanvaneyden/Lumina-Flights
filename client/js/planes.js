const state = {
    manufacturer: "",
    model: "",
    maxRange: "",
    class: "",
    cargo: "",
    minSeats: "",
    maxSeats: "",
    sortBy: "",
}

const container = document.getElementById("planes-container");
const manufacturerInput = document.querySelector("#manufacturer-search input");
const modelInput = document.querySelector("#model-search input");
const cargoInput = document.querySelector("#cargo input");
const maxRangeInput = document.querySelector("#max-range input");
const sortByInput = document.querySelector("#sort");
const minSeatsInput = document.querySelector("#min-seats");
const maxSeatsInput = document.querySelector("#max-seats");
const classInput = document.querySelector("#class");
const loader = document.querySelector("#loader");

let userFavourites = [];

function debounce(func, delay = 300) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}


manufacturerInput.addEventListener("input", debounce((e) => {
    state.manufacturer = e.target.value;
    fetchPlanes();
}));

modelInput.addEventListener("input", debounce((e) => {
    state.model = e.target.value;
    fetchPlanes();
}));

cargoInput.addEventListener("input", debounce((e) => {
    state.cargo = e.target.value;
    fetchPlanes();
}));

maxRangeInput.addEventListener("input", debounce((e) => {
    state.maxRange = e.target.value;
    fetchPlanes();
}));

sortByInput.addEventListener("input", debounce((e) => {
    state.sortBy = e.target.value;
    fetchPlanes();
}));

minSeatsInput.addEventListener("input", debounce((e) => {
    state.minSeats = e.target.value;
    fetchPlanes();
}));

maxSeatsInput.addEventListener("input", debounce((e) => {
    state.maxSeats = e.target.value;
    fetchPlanes();
}));

classInput.addEventListener("input", debounce((e) => {
    state.class = e.target.value;
    fetchPlanes();
}));

function fetchPlanes() {
    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);

    const xhr = new XMLHttpRequest();
    const apiKey = localStorage.getItem("apikey");

    xhr.open('POST', API_URL, true);

    xhr.onload = function () {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            renderPlanes(response.data);
        }
    }

    xhr.onerror = function () {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        console.error("Failed to fetch planes");
        container.innerHTML = "<p class='error'>Failed to load planes</p>";
    }

    const body = {
        apikey: apiKey,
        type: "GetAllPlanes",
        sort: state.sortBy,
        order: "DESC",
        return: ["id", "image_url", "model", "manufacturer", "seats"],
        search: {
            manufacturer: state.manufacturer,
            model: state.model,
            max_range_km: state.maxRange,
            max_cargo_kg: state.cargo,
            min_seats: state.minSeats,
            max_seats: state.maxSeats,
            cabin_class: state.class,
        },
        limit: 20
    };
    xhr.send(JSON.stringify(body));
}

async function toggleFavourite(planeID, favButton) {
    const apiKey = localStorage.getItem('apikey');
    if (!apiKey) {
        alert('Please log in to manage favourites.');
        return;
    }

    const isCurrentlyFav = userFavourites.includes(planeID);
    const action = isCurrentlyFav ? 'remove' : 'add';

    try {
        const resp = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'Favourite',
                action: action,
                apikey: apiKey,
                plane_id: planeID
            })
        });
        const data = await resp.json();

        if (data.status === 'success') {
            if (action === 'add') {
                userFavourites.push(planeID);
                favButton.textContent = 'Remove from Favourites';
            } else {
                userFavourites = userFavourites.filter(id => id !== planeID);
                favButton.textContent = 'Add to Favourites';
            }
        } else {
            alert('Error: ' + data.data);
        }
    } catch (err) {
        alert('Network error – could not update favourite.');
    }
}

function renderPlanes(planes) {
    container.innerHTML = "";
    const favourites = userFavourites;
    if (!planes || planes.length === 0) {
        container.innerHTML = "<p class='not-found'>No planes found!</p>";
        return;
    }
    planes.forEach(plane => {
        const card = document.createElement("div");
        const isFavourite = favourites.includes(plane.id);
        card.className = "plane-card";

        card.innerHTML = `
        <div class="planes-info">
            <a href="view.php?id=${plane.id}"><img src=${plane.image_url} alt=${plane.model} class="plane-image"></a>
            <h3>${plane.manufacturer} ${plane.model}</h3>
            <p><strong>Seats: </strong> ${plane.seats}</p>
             <button class="favourite-btn">${isFavourite ? "Remove from Favourites" : "Add to Favourites"}</button>
        </div>
        `;
        const favButton = card.querySelector(".favourite-btn");
        favButton.addEventListener("click", () => {
            toggleFavourite(plane.id, favButton);
        });
        container.appendChild(card);
    });

}

async function loadFavourites() {
    const apikey = localStorage.getItem("apikey");

    try {
        const resp = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'Favourite',
                action: 'fetch',
                apikey: apikey,
            })
        });

        const data = await resp.json();
        return data.data.map(p => p.id);

    } catch (err) {
        alert('Error loading data');
        return [];
    }
}

state.sortBy = sortByInput.value;
state.class = classInput.value;
state.manufacturer = manufacturerInput.value;
state.model = modelInput.value;
state.cargo = cargoInput.value;
state.maxRange = maxRangeInput.value;
state.minSeats = minSeatsInput.value;
state.maxSeats = maxSeatsInput.value;

(async function () {
    userFavourites = await loadFavourites();
    fetchPlanes();
})();