<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Favourites</title>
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
            <img src="img/Favourites_Banner.png" alt="Banner image">
            <div class="banner-text">
                <h1>Your favourites</h1>
                <p>Keep track of the planes
                    you love to fly</p>
            </div>
        </div>

        <div id="loader" style="display: none">
            <img src="img/loading.svg" alt="Loading..." class="loader-image">
        </div>

        <div class="planes-grid">

        </div>

    </main>
    <script src="js/config.js"></script>
    <script src="js/favourites.js"></script>
</body>

</html>