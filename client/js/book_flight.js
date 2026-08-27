//I will use asynchronous calls because my website won't hang if the request takes too long
const departureSearch = document.getElementById("departure-input");
const departureDropdown = document.getElementById("departure-dropdown");
const arrivalSearch = document.getElementById("arrival-input");
const arrivalDropdown = document.getElementById("arrival-dropdown");
const planeSearch = document.getElementById("plane-type");
const planeDropdown = document.getElementById("plane-dropdown");
const classDropdown = document.getElementById("cabin-class");
const departureDateInput = document.getElementById("departure-date");
const returnDateInput = document.getElementById("arrival-date");
const returnCheckbox = document.getElementById("return");
const paxInput = document.getElementById("pax");
const submitBtn = document.getElementById("submit");
const loader = document.querySelector("#loader");

let selectedPlaneId = null;
let selectedDepartureCode = null;
let selectedArrivalCode = null;

function debounce(func, delay = 300) {
    let timeoutId;
    return function (...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            func.apply(this, args);
        }, delay);
    };
}


const airportPages = {
    departure: 1,
    arrival: 1,
}

const lastAirportSearch = {
    departure: "",
    arrival: "",
}

departureSearch.addEventListener("input", debounce(() => {
    const searchTerm = departureSearch.value.trim();
    lastAirportSearch.departure = searchTerm;
    fetchAirports(departureDropdown, departureSearch, searchTerm);
}));

arrivalSearch.addEventListener("input", debounce(() => {
    const searchTerm = arrivalSearch.value.trim();
    lastAirportSearch.arrival = searchTerm;
    fetchAirports(arrivalDropdown, arrivalSearch, searchTerm);
}));

planeSearch.addEventListener("input", debounce(() => {
    const searchTerm = {
        model: planeSearch.value.trim()
    };
    fetchPlanes(searchTerm);
}));

departureDropdown.addEventListener("scroll", () => {
    if (departureDropdown.scrollTop + departureDropdown.clientHeight >= departureDropdown.scrollHeight - 5) {
        airportPages.departure++;
        fetchAirports(departureDropdown, departureSearch, lastAirportSearch.departure, airportPages.departure);
    }
})

arrivalDropdown.addEventListener("scroll", () => {
    if (arrivalDropdown.scrollTop + arrivalDropdown.clientHeight >= arrivalDropdown.scrollHeight - 5) {
        airportPages.arrival++;
        fetchAirports(arrivalDropdown, arrivalSearch, lastAirportSearch.arrival, airportPages.arrival);
    }
})

document.addEventListener("click", (e) => {
    if (!departureDropdown.contains(e.target) && e.target !== departureSearch) {
        departureDropdown.classList.add("hidden");
    }
    if (!arrivalDropdown.contains(e.target) && e.target !== arrivalSearch) {
        arrivalDropdown.classList.add("hidden");
    }
    if (!planeDropdown.contains(e.target) && e.target !== planeSearch) {
        planeDropdown.classList.add("hidden");
    }

})

function fetchAirports(dropdown, input, query, page = 1) {

    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);

    const apiKey = localStorage.getItem('apikey');
    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);


    xhr.onload = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            console.log(JSON.stringify(response));
            populateAirportDropdown(dropdown, input, response.data, page === 1);
        }
    }

    xhr.onerror = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        console.error("Unable to fetch airports");
        dropdown.innerHTML = "<li>Error loading airports</li>";
        dropdown.classList.remove("hidden");
    }

    const body = {
        apikey: apiKey,
        type: "GetAllAirports",
        page: page,
        search: query,
    }

    xhr.send(JSON.stringify(body));

}

function populateAirportDropdown(dropdown, input, airports, reset = true) {
    if (reset) {
        dropdown.innerHTML = "";
    }
    if ((!airports || airports.length === 0) && reset) {
        dropdown.innerHTML = "<li>No airports found</li>";
        dropdown.classList.remove("hidden");
    }
    airports.forEach(airport => {
        const li = document.createElement("li");
        li.textContent = `${airport.name} - ${airport.city}, ${airport.country}`;
        li.addEventListener("click", () => {
            input.value = airport.name;
            dropdown.classList.add("hidden");
            
            if (input === departureSearch) {
                selectedDepartureCode = airport.code;
            } else if (input === arrivalSearch) {
                selectedArrivalCode = airport.code;
            }
        });
        dropdown.appendChild(li);
    });
    dropdown.classList.remove("hidden");
}

function fetchPlanes(query) {

    let loaderTimeout = setTimeout(() => {
        loader.style.display = "flex";
    }, 200);

    const apiKey = localStorage.getItem('apikey');
    const xhr = new XMLHttpRequest();
    xhr.open("POST", API_URL, true);

    xhr.onload = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        if (xhr.status === 200) {
            const response = JSON.parse(xhr.responseText);
            console.log(JSON.stringify(response));
            populatePlaneDropdown(response.data);
        }
    }

    xhr.onerror = () => {
        clearTimeout(loaderTimeout);
        loader.style.display = "none";
        console.error("Unable to fetch planes");
    }

    const body = {
        apikey: apiKey,
        type: "GetAllPlanes",
        sort: "manufacturer",
        order: "asc",
        return: ["id", "model", "classes", "manufacturer"],
        limit: 20,
        search: query
    }

    xhr.send(JSON.stringify(body));
}

function populatePlaneDropdown(planes) {
    planeDropdown.innerHTML = "";
    if (!planes || planes.length === 0) {
        planeDropdown.innerHTML = "<li>No planes found</li>";
        planeDropdown.classList.remove("hidden");
        return;
    }
    planes.forEach(plane => {
        const li = document.createElement("li");
        li.textContent = plane.manufacturer + " " + plane.model;
        li.addEventListener("click", () => {
            planeSearch.value = plane.model;
            planeDropdown.classList.add("hidden");
            selectedPlaneId = plane.id;
            updateClasses(plane);
        });
        planeDropdown.appendChild(li);
    })
    planeDropdown.classList.remove("hidden");
}

function updateClasses(plane) {
    if (!plane) {
        const option = document.createElement("option");
        option.textContent = "Invalid plane selected";
        option.value = "";
        return;
    }

    classDropdown.innerHTML = "";
    const csv = plane.classes;
    const classes = csv.split(',');

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "Select class";
    placeholder.selected = true;
    placeholder.disabled = true;
    classDropdown.appendChild(placeholder);

    classes.forEach(cls => {
        const option = document.createElement("option");
        option.value = cls.trim();
        option.textContent = cls.trim();
        classDropdown.appendChild(option);
    })
}

document.querySelector('.booking').addEventListener('submit', async (e) => {
    e.preventDefault();
    const apiKey = localStorage.getItem('apikey');
    if (!apiKey) {
        alert('Please log in to book a flight.');
        return;
    }

    const departureDate = departureDateInput.value;
    const returnDate = returnCheckbox.checked ? returnDateInput.value : null;
    const passengers = parseInt(paxInput.value, 10) || 1;

    if (!selectedPlaneId || !selectedDepartureCode || !selectedArrivalCode || !departureDate) {
        alert('Please fill in all required fields (plane, departure airport, arrival airport, departure date).');
        return;
    }

    const body = {
        type: 'BookFlight',
        apikey: apiKey,
        plane_id: selectedPlaneId,
        departure_airport_code: selectedDepartureCode,
        arrival_airport_code: selectedArrivalCode,
        departure_date: departureDate,
        passengers: passengers
    };
    if (returnDate) body.return_date = returnDate;

    try {
        const resp = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(body)
        });
        const data = await resp.json();
        if (data.status === 'success') {
            alert('Booking successful!');
            window.location.href = 'bookings.php';
        } else {
            alert('Error: ' + data.data);
        }
    } catch (err) {
        alert('Network error – booking failed.');
    }
});

