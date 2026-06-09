<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <title>Sign Up</title>
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/signup.css">
    <link href="https://fonts.cdnfonts.com/css/aleo" rel="stylesheet">
</head>

<body>

    <header>
        <?php
        include 'header.php';
        ?>
    </header>

    <main>
        <h2>Login</h2>
        <form id="signup-form">

            <section class="fields">
    
                <div class="field" id=email-field>
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>

                <div class="field" id="password-field">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" required>

                </div>
            </section>
            <button class="submit" type="submit">Login</button>
        </form>
    </main>
    <script src="js/config.js"></script>
    <script src="js/login.js"></script>
</body>

</html>