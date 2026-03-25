const jwt = require("jsonwebtoken");

const checkAuth = async (req, res, next) => {

    try {
        if (req.cookies && req.cookies.accessToken) {

            const data = jwt.verify(req.cookies.accessToken, process.env.ACCESS_TOKEN_SECRET_KEY);

            if (!data) {


                if (req.path === "/token/generate") {
                    return res.redirect("/auth/view/login");
                }

                return res.redirect("/token/generate");
            }


            req.user = data;

            next();
        } else {
            return res.redirect("/auth/view/login");
        }
    }
    catch (err) {
        if (req.path === "/token/generate") {
            return res.redirect("/auth/view/login");
        }

        return res.redirect("/token/generate");
    }
};

module.exports = checkAuth;