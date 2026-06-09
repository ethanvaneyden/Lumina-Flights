const planesContainer = document.querySelector(".planes-grid");
const loader = document.querySelector("#loader");


function fetchPlanes() {
    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);


    const apiKey = localStorage.getItem("apikey");

    planesContainer.innerHTML = "";

    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);

    xhr.onload = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            const planes = response.data;
            renderPlanes(planes);
        }
    }

    xhr.onerror = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        error("Failed to fetch favourites");
        planesContainer.innerHTML = "<p class='error'>Failed to load favourites</p>";
    }

    const body = {
        type: "Favourite",
        action: 'fetch',
        apikey: apiKey,
    }
    xhr.send(JSON.stringify(body));
}

function renderPlanes(planes) {

    if (!planes || planes.length === 0) {
        planesContainer.innerHTML = "<p class='not-found'>No favourites added!</p>";
        return;
    }

    planes.forEach(plane => {
        const card = document.createElement("div");
        card.classList.add("plane-card");

        card.innerHTML = `<a href="view.php?id=${plane.id}"><img src="${plane.image_url}" alt="${plane.model}" class="plane-image"></a>
        <div class="plane-info">
            <h3>${plane.manufacturer} ${plane.model}</h3>
            <p><strong>Seats: </strong>${plane.seats}</p>
            <button class="favourite-btn">Remove Favourite</button>
        </div>
       `
        const favButton = card.querySelector(".favourite-btn");
        favButton.addEventListener("click", () => {
            deleteFavourite(plane.id)
            card.remove();
        });
        planesContainer.appendChild(card);
    });
}

function deleteFavourite(planeid) {
    const apiKey = localStorage.getItem("apikey");

    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);
    const body = {
        "type": "Favourite",
        "action": "remove",
        "apikey": apiKey,
        "plane_id": planeid
    }
    xhr.send(JSON.stringify(body));
}

fetchPlanes();