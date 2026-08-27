<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Planes</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/planes.css">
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
            <img src="img/Planes_Banner.png" alt="Banner image">
            <div class="banner-text">
                <h1>Planes</h1>
                <p>Search for a plane</p>
            </div>
        </div>

        <div id="loader" style="display: none">
            <img src="img/loading.svg" alt="Loading..." class="loader-image">
        </div>

        <form class="search-filters" id="planes-filter">

            <div class="filter-inputs" id="model-search">
                <label for="model-search-box">Model</label>
                <input type="search" placeholder="Search model..." id="model-search-box">
            </div>

            <div class="filter-inputs" id="manufacturer-search">
                <label for="manufacturer-search-box">Manufacturer</label>
                <input type="search" placeholder="Search manufacturer..." id="manufacturer-search-box">
            </div>

            <div class="filter-inputs">
                <label for="min-seats">Minimum seats</label>
                <input id="min-seats" type="number" min="0" max="600" value="0" step="10">
                <p>0 - 600 seats</p>
            </div>

            <div class="filter-inputs">
                <label for="max-seats">Maximum seats</label>
                <input id="max-seats" type="number" min="0" max="600" value="600" step="10">
                <p>0 - 600 seats</p>
            </div>


            <div class="filter-inputs" id="class">
                <label for="class-select">Class</label>
                <select id="class-select">
                    <option value="Economy">Economy</option>
                    <option value="Premium Economy">Premium Economy</option>
                    <option value="Business">Business</option>
                    <option value="First">First</option>
                </select>
            </div>

            <div class="filter-inputs" id="max-range">
                <label for="max-range-select">Max Range</label>
                <input id="max-range-select" type="number" min="0" max="15000" value="15000" step="500">
                <p>0 - 15 000 km</p>
            </div>

            <div class="filter-inputs" id="cargo">
                <label for="max-cargo-select">Max Cargo</label>
                <input id="max-cargo-select" type="number" min="0" max="100000" value="1000000" step="5000">
                <p>0 - 100 000 kg </p>
            </div>

            <div class="sort-section">
                <label for="sort">Sort by</label>
                <select id="sort">
                    <option value="seats">Number of Seats</option>
                    <option value="manufacturer">Manufacturer</option>
                    <option value="max_range_km">Max Range</option>
                </select>
            </div>
        </form>


        <h2>Available Planes</h2>
        <div id="planes-container" class="planes-grid">
        </div>
    </main>

    <script src="js/config.js"></script>
    <script src="js/planes.js"></script>

</body>

</html>