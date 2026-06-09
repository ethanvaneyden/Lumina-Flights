//I will use asynchronous calls because my website won't hang if the request takes too long
const params = new URLSearchParams(window.location.search);
const planeID = params.get("id");
const container = document.querySelector(".plane-card");
const loader = document.querySelector("#loader");


function getPlane() {

    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);

    const xhr = new XMLHttpRequest();
    const apiKey = '4639b3e9e3edae7058bee2b20f3d2bea';
    const url = 'https://wheatley.cs.up.ac.za/api/';

    xhr.open("POST", url, true);

    const body = {
        studentnum: "u25260244",
        apikey: apiKey,
        type: "GetAllPlanes",
        return: ["image_url", "model", "manufacturer",
            "seats", "description", "max_cargo_kg", "max_range_km", "classes",
            "max_speed_kmh"],
        search: {
            id: planeID,
        },
        limit: 1
    };

    xhr.send(JSON.stringify(body));

    xhr.onload = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if(xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            console.log("Plane fetched successfully: " + JSON.stringify(response.data));
            renderPlane(response.data[0]);
        }
    }

    xhr.onerror = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        console.error("Plane not fetched");
        container.innerHTML = "<p class='error'>Failed to load plane</p>";
    }
}

function renderPlane(plane) {
    if (!plane) {
        container.innerHTML = "<p>No planes found.</p>";
        return;
    }
    container.innerHTML = "";
    container.innerHTML = `
    <img src="${plane.image_url}" alt="${plane.model}" class="plane-image"/>
    <div class="plane-details">
        <ul class="spec-list">
            <li><strong>Manufacturer: </strong>${plane.manufacturer}</li>
            <li><strong>Model: </strong>${plane.model}</li>
            <li><strong>Description: </strong>${plane.description}</li>
            <li><strong>Seats: </strong>${plane.seats}</li>
            <li><strong>Cabin Classes Available: </strong>${plane.classes}</li>
            <li><strong>Max Range: </strong>${plane.max_range_km} km</li>
            <li><strong>Max Speed: </strong>${plane.max_speed_kmh} km/h</li>
            <li><strong>Cargo Capacity: </strong>${plane.max_cargo_kg} kg</li>
        </ul>
    </div>`

}

getPlane();
