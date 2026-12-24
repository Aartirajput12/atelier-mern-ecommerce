// We use JWT to create and verify authentication tokens.

const jwt = require("jsonwebtoken");
const User = require("../models/User");
// protect – Checks whether the user is logged in.
async function protect(req, res, next) {
  try {
    // When your React frontend sends a request to the backend, it can send an authorization header containing the JWT token.
    // The backend receives that information through:req.headers.authorization
    const header = req.headers.authorization || "";
    
    // headerslice:Bearer abc123xyz:----->abc123xyz
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;

    // Check whether token exists
    if (!token) return res.status(401).json({ message: "Please log in to continue." });


    // Verify JWT Token is valid or not
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.userId).select("-password");
    // This check finds that the account no longer exists and rejects the request

    if (!user) return res.status(401).json({ message: "Account not found. Please log in again." });
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: "Your session is invalid or expired. Please log in again." });
  }
}
// adminOnly – Checks whether the logged-in user is an admin.
function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({ message: "Admin access is required." });
  }
  next();
}

module.exports = { protect, adminOnly };
// |












//Authentication	  Checking who the user is.
// Authorization	  Checking what the user is allowed to access.
// JWT	            JSON Web Token; a signed token used for authentication.
// Token        	  A digital credential used to prove authentication.
// Secret key	      Private key used to sign and verify JWTs.
// bcrypt	          Library used for password hashing.
// Hashing	        Converting a password into a one-way hash.


// Password comparison	    Checking entered password against saved hash.
// protect	        Middleware that checks login authentication.
// adminOnly	      Middleware that checks admin permissions.
// Role            	Defines the user's permissions, such as customer or admin.
// Bearer Token	    Standard way to send a token in the Authorization header.
// Session	        Information used to maintain a user's authenticated state.




// if (req.user?.role !== "admin") {


// Here:
// - req.user contains the authenticated user's information.
// - ?. is optional chaining.
// - .role gets the user's role.
// - !== "admin" checks whether the role is not admin.