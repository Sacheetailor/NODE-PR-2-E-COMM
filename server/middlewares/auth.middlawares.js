import jwt from "jsonwebtoken";

// Verify JWT Token
export const verifyToken = (req, res, next) => {
    try {

        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authorization Token Required"
            });
        }

        const [, token] = authHeader.split(" ");

        if (!token) {
            return res.status(401).json({
                message: "Token Missing"
            });
        }

        const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decodedToken;

        next();

    } catch (error) {

        if (error.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Token Expired, Please Login Again"
            });
        }

        if (error.name === "JsonWebTokenError") {
            return res.status(401).json({
                message: "Invalid Token"
            });
        }

        return res.status(500).json({
            message: error.message
        });

    }
};


// Verify Logged In User
export const verifyUser = (req, res, next) => {
    try {

        const { id } = req.params;

        if (req.user.id !== id) {
            return res.status(403).json({
                message: "Access Denied"
            });
        }

        next();

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};


// Admin Authorization
export const adminAuth = (req, res, next) => {
    try {

        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Only Admin Can Access This Route"
            });
        }

        next();

    } catch (error) {

        return res.status(500).json({
            message: error.message
        });

    }
};