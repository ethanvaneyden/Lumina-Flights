<?php
$current_page = basename($_SERVER['PHP_SELF']);
?>
<img class=logo src="img/logo.png" alt="The Lumina flights logo">
<h1>Lumina Flights</h1>
<nav>
    <ul>
        <li id="bookflight"><a href="index.php" class="<?php echo ($current_page == 'index.php') ? 'current-page' : ''; ?>">Book Flight</a></li>
        <li id="bookings"><a href="bookings.php" class="<?php echo ($current_page == 'bookings.php') ? 'current-page' : ''; ?>">Bookings</a></li>
        <li id=planes><a href="planes.php" class="<?php echo ($current_page == 'planes.php') ? 'current-page' : ''; ?>">Planes</a></li>
        <li id="favourites"><a href="favourites.php" class="<?php echo ($current_page == 'favourites.php') ? 'current-page' : ''; ?>">Favourite Planes</a></li>
        <li><a href="about_us.php" class="<?php echo ($current_page == 'about_us.php') ? 'current-page' : ''; ?>">About Us</a></li>
        <li id="signup"><a href="signup.php" class="<?php echo ($current_page == 'signup.php') ? 'current-page' : ''; ?>">Sign Up</a></li>
        <li id="login"><a href="login.php" class="<?php echo ($current_page == 'login.php') ? 'current-page' : ''; ?>">Login</a></li>
        <li id="logout"><a href="logout.php" class="<?php echo ($current_page == 'logout.php') ? 'current-page' : ''; ?>">Logout</a></li>
    </ul>
</nav>

<script>
    const apiKey = localStorage.getItem('apikey');
    const isLoggedIn = apiKey && apiKey.length > 0;

    const bookings = document.getElementById('bookings');
    const favourites = document.getElementById('favourites');
    const login = document.getElementById('login');
    const logout = document.getElementById('logout');
    const signup = document.getElementById('signup');
    const bookflight = document.getElementById('bookflight');
    const planes = document.getElementById('planes')



    if (isLoggedIn) {

        bookings.style.display = '';
        favourites.style.display = '';
        bookings.style.display = '';
        signup.style.display = 'none';
        login.style.display = 'none';
        logout.style.display = '';
        bookflight.style.display = '';
        planes.style.display = '';

    } else {
        bookings.style.display = 'none';
        favourites.style.display = 'none';
        bookings.style.display = 'none';
        signup.style.display = '';
        login.style.display = '';
        logout.style.display = 'none';
        bookflight.style.display = 'none';
        planes.style.display = 'none';
    }
</script>