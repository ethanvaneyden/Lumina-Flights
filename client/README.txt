HOW TO USE
--------------------
1. Navigate to https://wheatley.cs.up.ac.za/u25260244/
2. Register a new account or use the default test user below.
3. After registration, login at login.php with your email and password.
4. On successful login the API key is stored in localStorage and the
   navigation bar changes (Logout appears, Bookings & Favourites become visible).
5. Logout clears the stored API key and returns you to the login page.
6. Browse planes on the Planes page – filter, search, sort.
   - Favourite page appear only when logged in.
   - Clicking "Add to Favourites" stores the plane on the server.
   - The Favourite Planes page lists your favourites and allows removal.
7. Book a flight on the Book Flight page:
   - Type a plane model (autocomplete) – the cabin class dropdown updates.
   - Type departure/arrival airports (autocomplete) – codes are stored.
   - Select departure date, optional return date (tick "Return flight"),
     and number of passengers.
   - Submit to create a booking. The server checks for existing flights
     and seat capacity; if full you get an error message.
8. View your bookings on the Bookings page – each booking shows plane,
   route, distance, flight time, departure date, passengers.
   - Click "Cancel flight" to remove a booking.
9. All API calls use the stored API key automatically.
 
DEFAULT LOGIN DETAILS
---------------------
Name:     Test User
Email:    testuser123@gmail.com
Password: Testuser@123
 
API KEY FOR TEST USER
---------------------
a1ab0a5f6ad31d29a6ce38808ffead90

FUNCTIONALITY NOT IMPLEMENTED
------------------------------
- All functions required by PA4 are implemented (login, logout, favourites
  add/remove, book flights, view/cancel bookings).
- Known minor limitations:
   • The booking form does not prevent selecting a past date (client side
     only sets min=”today” if you added that, otherwise it’s still
     accepted; the API accepts any future date – no server-side date
     validation besides existence).
   • Cancel booking does not ask for confirmation (just a click).
   • If two users simultaneously try to book the last seat, one may receive
     a 409 conflict – handling is present but not tested with concurrency.
 
 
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


STORAGE OF API KEY – localStorage vs Cookies
---------------------------------------------
Choice: localStorage.

Reasoning:
- Simplicity – localStorage has a straightforward JavaScript API
  (getItem/setItem/removeItem) without needing to parse document.cookie.
- No automatic transmission – cookies are sent with every HTTP request.
  We send the API key manually in the JSON body of POST requests, so we
  don’t want it accidentally exposed in headers where it isn’t needed.
- Persistence control – localStorage lasts until explicitly cleared (or
  via logout()), which matches the desired session behaviour. Cookies
  would require careful expiry management.
- The API key is a small token; localStorage handles it well. Both are
  equally vulnerable to XSS, so we ensure no user‑generated content is
  inserted into the DOM without escaping.

BONUS FEATURES
---------------------

1. Cascade deletes – All foreign keys (favourites, bookings,
   flights) have ON DELETE CASCADE, so removing a user automatically
   cleans their favourites and bookings, and removing a flight removes
   its bookings. This maintains database integrity with no orphan rows.

2. API response caching – Queries to GetAllPlanes and GetAllAirports
   are cached for 60 seconds. Cache keys are MD5 hashes of the request
   parameters. (Currently disabled on Wheatley due to file permission
   restrictions, but the code is present and functional.) This powers the 
   search heavy bookings and planes page saving api requests.

3. HTTP 409 Conflict for full flights – Instead of a generic error,
   a 409 response is returned with a clear message (e.g., “Outbound
   flight is full. Please choose another date or plane.”). This follows
   RESTful conventions.