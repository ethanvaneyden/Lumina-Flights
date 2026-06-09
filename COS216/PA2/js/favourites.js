//I used localStorage so favourites persist across sessions.
let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
const planesContainer = document.querySelector(".planes-grid");
const loader = document.querySelector("#loader");


function fetchPlanes() {
    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);


    const apiKey = '4639b3e9e3edae7058bee2b20f3d2bea';
    const url = 'https://wheatley.cs.up.ac.za/api/';

    planesContainer.innerHTML = "";

        const xhr = new XMLHttpRequest();
        xhr.open("POST", url, true);

        xhr.onload = () => {
            clearTimeout(loaderTimeout);
            loader.style.display = "none";
            if (xhr.status === 200) {
                const response = JSON.parse(xhr.responseText);
                console.log(JSON.stringify(response));
                const planes = response.data.filter(p => favourites.includes(p.id));
                renderPlanes(planes);
            }
        }

        xhr.onerror = () => {
            clearTimeout(loaderTimeout);
            loader.style.display = "none";
            console.error("Failed to fetch favourites");
            planesContainer.innerHTML = "<p class='error'>Failed to load favourites</p>";
        }

        const body = {
            studentnum: "u25260244",
            apikey: apiKey,
            type: "GetAllPlanes",
            return: ["id", "model", "seats", "image_url", "manufacturer"],
            limit: 800,
        }
        xhr.send(JSON.stringify(body));
}

function renderPlanes(planes) {

    if(!planes || planes.length === 0) {
        planesContainer.innerHTML = "<p class='not-found'>No favourites added!</p>";
        return;
    }

    planes.forEach(plane => {
       const card = document.createElement("div");
       card.classList.add("plane-card");

       card.innerHTML = `<a href="view.html?id=${plane.id}"><img src="${plane.image_url}" alt="${plane.model}" class="plane-image"></a>
        <div class="plane-info">
            <h3>${plane.manufacturer} ${plane.model}</h3>
            <p><strong>Seats: </strong>${plane.seats}</p>
            <button class="favourite-btn">Remove Favourite</button>
        </div>
       `
        const favButton = card.querySelector(".favourite-btn");
       favButton.addEventListener("click", () => {
           favourites = favourites.filter(id => id !== plane.id);
           localStorage.setItem("favourites", JSON.stringify(favourites));
           card.remove();
       });
       planesContainer.appendChild(card);
    });
}

fetchPlanes();