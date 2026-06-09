<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Bookings</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/bookings.css">
    <link href="https://fonts.cdnfonts.com/css/aleo" rel="stylesheet">

</head>

<body>

    <header>
        <?php
        include 'header.php';
        ?>
    </header>

    <main>
        <div class="banner">
            <img src="img/Bookings_Banner.png" alt="Banner image">
            <div class="banner-text">
                <h1>Your Bookings</h1>
                <p>Your Trips, All in One Place</p>
            </div>
        </div>

        <div class="booking-container">
            <div class="booking-item">
                <ul>
                    <li class="flight-details">A320 - Johannesburg to Capetown</li>
                    <li>1450km</li>
                    <li>ETA: 2h 15min</li>
                    <button class="Cancel-button">Cancel flight</button>
                </ul>
            </div>


            <div class="booking-item">
                <ul>
                    <li class="flight-details">B787 - Johannesburg to Dubai</li>
                    <li>6500km</li>
                    <li>ETA: 12h 30min</li>
                    <button class="Cancel-button">Cancel flight</button>
                </ul>
            </div>

            <div class="booking-item">
                <ul>
                    <li class="flight-details">B737 - Cape Town to Durban</li>
                    <li>1200km</li>
                    <li>ETA: 1h 45min</li>
                    <button class="Cancel-button">Cancel flight</button>
                </ul>
            </div>
        </div>
    </main>

</body>

</html>