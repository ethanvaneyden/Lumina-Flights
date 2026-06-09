//I will use asynchronous calls because my website won't hang if the request takes too long
const state = {
    manufacturer: "",
    model: "",
    maxRange: "",
    class: "",
    cargo: "",
    minSeats: "",
    maxSeats: "",
    sortBy: "seats",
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

function debounce(func, delay = 300) {
    let timeoutId;
    return function(...args) {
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
    const apiKey = '4639b3e9e3edae7058bee2b20f3d2bea';
    const url = 'https://wheatley.cs.up.ac.za/api/';

    xhr.open('POST', url, true);

    xhr.onload = function () {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            console.log("Planes fetched successfully: " + JSON.stringify(response.data));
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
        studentnum: "u25260244",
        apikey: apiKey,
        type: "GetAllPlanes",
        sort: state.sortBy,
        order: "DESC",
        return: ["id", "image_url", "model", "manufacturer", "seats"],
        search: {
            manufacturer: state.manufacturer,
            model: state.model,
            max_range: state.maxRange,
            max_cargo: state.cargo,
            min_seats: state.minSeats,
            max_seats: state.maxSeats,
            cabin_class: state.class,
        },
        limit: 20
    };


    xhr.send(JSON.stringify(body));
}

function toggleFavourite(planeID, favButton) {
    let favourites = JSON.parse(localStorage.getItem("favourites")) || [];

    if(favourites.includes(planeID)) {
        favourites = favourites.filter(id => id !== planeID);
        favButton.textContent = "Add to Favourites";
    } else {
        favourites.push(planeID);
        favButton.textContent = "Remove from Favourites";
    }
    localStorage.setItem("favourites", JSON.stringify(favourites));
}

function renderPlanes(planes) {
    container.innerHTML = "";
    const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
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
            <a href="view.html?id=${plane.id}"><img src=${plane.image_url} alt=${plane.model} class="plane-image"></a>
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

fetchPlanes();