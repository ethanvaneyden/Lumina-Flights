OS216 Practical Assignment 3
Student: u25260244
==============================
 
HOW TO USE THE WEBSITE
----------------------
1. Navigate to https://wheatley.cs.up.ac.za/u25260244/
2. Use the navigation bar to move between pages (Book Flight, Bookings, Planes, Favourite Planes, About Us).
3. To register an account, click "Sign Up" in the navigation bar and fill in the form.
4. All fields are validated on the client side before submission.
5. On successful registration, an API key will be displayed — save this key as it is required to make API calls.
6. The API is accessible at: https://wheatley.cs.up.ac.za/u25260244/api.php
 
DEFAULT LOGIN DETAILS
---------------------
Name:     Test User
Email:    testuser123@gmail.com
Password: TestUser@123
 
API KEY FOR TEST USER
---------------------
78667ce2586c6664d535e248431e2d67
 
FUNCTIONALITY NOT IMPLEMENTED
------------------------------
- Login and logout functionality (to be implemented in PA4).
- Session-based navbar changes (login/logout buttons and username display) are present in the navbar
  structure but are not yet functional as login/logout has not been implemented.
 
PASSWORD REQUIREMENTS
---------------------
Passwords must meet the following criteria:
- At least 8 characters long
- At least one uppercase letter (A-Z)
- At least one lowercase letter (a-z)
- At least one digit (0-9)
- At least one special character (@$!%*?&)
 
These requirements are enforced on both the client side (JavaScript) and the server side (PHP regex).
 
Reasoning: Strong password requirements significantly reduce the risk of brute force and dictionary attacks.
Requiring a mix of character types increases the entropy of the password, making it exponentially harder
to crack. This protects user accounts even in the event of a database breach.
 
HASHING ALGORITHM
-----------------
Algorithm used: Argon2i (PASSWORD_ARGON2I via PHP's password_hash() function)
 
Reasoning: Argon2i is the winner of the 2015 Password Hashing Competition and is considered the
modern gold standard for password hashing. It is memory-hard, meaning it requires significant
memory to compute, which makes it resistant to GPU-based and ASIC brute force attacks. It is
also resistant to side-channel attacks, making it more secure than older algorithms like bcrypt.
It is natively supported in PHP 7.2+ and does not use Blowfish in any form.
 
PASSWORD SALTING
----------------
Salting is handled automatically by PHP's password_hash() function with PASSWORD_ARGON2I. Each
call generates a unique, cryptographically random salt internally, which is embedded into the
resulting hash string. This means no two hashes are alike, even for identical passwords,
protecting against rainbow table attacks. The salt is dynamically generated per user and is
not a fixed string.
 
API KEY GENERATION
------------------
API keys are generated using: bin2hex(random_bytes(16))
 
This produces a 32-character hexadecimal string from a cryptographically
secure random byte generator. random_bytes() uses the operating system's secure random source,
making the keys unpredictable and collision-resistant. The resulting key is unique per user and
is stored in the database alongside their account.

BONUS MARKS - CACHING
------------------
Caching of repeated queries is implemented. If the exact same query is asked within 60s, then the cached
result will be fetched instead. Unique cache file names are created by hashing the request data. 60 seconds 
was chosen as a balance between data freshness and performance — plane and airport data rarely changes,
so a short TTL is sufficient without serving stale results.