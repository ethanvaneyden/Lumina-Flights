<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Book flight</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/flight_booking.css">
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
            <img src="img/Book_Flight_Banner.png" alt="Banner image">
            <div class="banner-text">
                <h1>BOOK A FLIGHT</h1>
                <p>And start your adventure today!</p>
            </div>
        </div>

        <div id="loader" style="display: none">
            <img src="img/loading.svg" alt="Loading..." class="loader-image">
        </div>


        <form class="booking">
            <div class="booking-grid">
                <div class="input-group">
                    <label for="plane-type">Plane type</label>
                    <input type="text" id="plane-type" placeholder="Type an airplane you would like to fly...">
                    <ul class="dropdown hidden" id="plane-dropdown"></ul>
                </div>

                <div class="input-group">
                    <label for="departure-input">Departure</label>
                    <input type="text" id="departure-input" placeholder="Type a city or airport code...">
                    <ul class="dropdown hidden" id="departure-dropdown"></ul>
                </div>

                <div class="input-group">
                    <label for="arrival-input">Arrival</label>
                    <input type="text" id="arrival-input" placeholder="Type a city or airport code...">
                    <ul class="dropdown hidden" id="arrival-dropdown"></ul>
                </div>


                <div class="input-group">
                    <label for="departure-date">Departure date</label>
                    <input type="date" id="departure-date">
                </div>

                <div class="input-group">
                    <label for="arrival-date">Arrival date</label>
                    <input type="date" id="arrival-date">
                </div>

                <div class="input-group">
                    <label for="return">Return flight</label>
                    <input type="checkbox" id="return" name="return-flight">
                </div>

                <div class="input-group">
                    <label for="pax">
                        Number of passengers
                        <input type="number" id="pax" name="pax" min="1">
                    </label>
                </div>

                <div class="input-group">
                    <label for="cabin-class">
                        Class
                        <select name="cabin-class" id="cabin-class">
                            <option value="">Please select a plane first...</option>
                        </select>
                    </label>
                </div>
            </div>

            <div class="input-group">
                <input type="submit" value="Submit" id="submit">
            </div>
        </form>
    </main>
    <script src="js/config.js"></script>
    <script src="js/book_flight.js"></script>
</body>

</html>