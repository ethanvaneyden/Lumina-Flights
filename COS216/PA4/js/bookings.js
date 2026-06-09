document.addEventListener('DOMContentLoaded', () => {
    const apiKey = localStorage.getItem('apikey');
    if (!apiKey) {
        window.location.href = 'login.php';
        return;
    }

    const container = document.querySelector('.booking-container');
    if (!container) return;

    loadBookings(apiKey, container);
});

async function loadBookings(apiKey, container) {
    try {
        const resp = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'GetBookings',
                apikey: apiKey
            })
        });
        const result = await resp.json();

        if (result.status !== 'success') {
            container.innerHTML = '<p class="error">Failed to load bookings.</p>';
            return;
        }

        const bookings = result.data;   // array of booking objects
        if (!bookings || bookings.length === 0) {
            container.innerHTML = '<p class="not-found">You have no bookings yet. <a href="index.php">Book a flight</a>.</p>';
            return;
        }

        container.innerHTML = '';
        bookings.forEach(booking => {
            const item = createBookingItem(booking, apiKey);
            container.appendChild(item);
        });
    } catch (err) {
        console.error('Failed to load bookings', err);
        container.innerHTML = '<p class="error">Network error – could not load bookings.</p>';
    }
}

function createBookingItem(booking, apiKey) {
    const div = document.createElement('div');
    div.className = 'booking-item';
    div.id = `booking-${booking.booking_id}`;

    const hours = Math.floor(booking.flight_time / 60);
    const minutes = booking.flight_time % 60;
    const timeDisplay = hours > 0
        ? `${hours}h ${minutes}min`
        : `${minutes}min`;


    const planeInfo = `${booking.manufacturer} ${booking.model}`;
    const route = `${booking.departure_airport_code} → ${booking.arrival_airport_code}`;
    const distance = `${booking.distance} km`;
    const departure = `Departure: ${booking.departure_date}`;
    const passengers = `Passengers: ${booking.passengers}`;

    div.innerHTML = `
        <ul>
            <li class="flight-details">${planeInfo} – ${route}</li>
            <li>${distance}</li>
            <li>${timeDisplay}</li>
            <li>${departure}</li>
            <li>${passengers}</li>
            <button class="Cancel-button" data-booking-id="${booking.booking_id}">Cancel flight</button>
        </ul>
    `;

    const cancelBtn = div.querySelector('.Cancel-button');
    cancelBtn.addEventListener('click', () => removeBooking(booking.booking_id, div, apiKey));

    return div;
}

async function removeBooking(bookingId, element, apiKey) {
    try {
        const resp = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                type: 'RemoveBooking',
                apikey: apiKey,
                booking_id: bookingId
            })
        });
        const result = await resp.json();

        if (result.status === 'success') {
            element.remove();
            const container = document.querySelector('.booking-container');
            if (container && container.querySelectorAll('.booking-item').length === 0) {
                container.innerHTML = '<p class="not-found">You have no bookings yet. <a href="index.php">Book a flight</a>.</p>';
            }
        } else {
            alert('Error: ' + result.data);
        }
    } catch (err) {
        alert('Network error – could not cancel booking.');
    }
}