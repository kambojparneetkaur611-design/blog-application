const jwt = require("jsonwebtoken");

function checkLogin(req, res, next) {
    try {
        console.log("middleware called");

        const header = req.headers.authorization;
        if (!header) {
            return res.status(401).send("Unauthorized access");
        }

        const token = header.split(" ")[1];
        if (!token) {
            return res.status(401).send("No token provided");
        }

        const decoded = jwt.verify(token, "thisisyoursecretkey");

        req.userId = decoded.id || decoded.userId || decoded._id;

        next();

    } catch (error) {
        return res.status(401).send("Invalid token");
    }
}

module.exports = checkLogin;