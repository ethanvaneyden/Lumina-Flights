<?php
$current_page = basename($_SERVER['PHP_SELF']);
?>
<img class=logo src="img/logo.png" alt="The Lumina flights logo">
<h1>Lumina Flights</h1>
<nav>
    <ul>
        <li><a href="index.php" class="<?php echo ($current_page == 'index.php') ? 'current-page' : ''; ?>">Book Flight</a></li>
        <li><a href="bookings.php" class="<?php echo ($current_page == 'bookings.php') ? 'current-page' : ''; ?>">Bookings</a></li>
        <li><a href="planes.php" class="<?php echo ($current_page == 'planes.php') ? 'current-page' : ''; ?>">Planes</a></li>
        <li><a href="favourites.php" class="<?php echo ($current_page == 'favourites.php') ? 'current-page' : ''; ?>">Favourite Planes</a></li>
        <li><a href="about_us.php" class="<?php echo ($current_page == 'about_us.php') ? 'current-page' : ''; ?>">About Us</a></li>
        <li><a href="signup.php" class="<?php echo ($current_page == 'signup.php') ? 'current-page' : ''; ?>">Sign Up</a></li>
    </ul>
</nav>