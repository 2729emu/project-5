const getAbout = (req, res) => {
    res.json({
        message: "About Us",
        status: "success",
        data: {
            description: "This is a simple Express.js server built using MVC pattern",
            purpose: "Learning backend fundamentals with Node.js and Express",
            features: ["MVC Architecture", "JSON API", "Dynamic Endpoints", "Request Validation"]
        }
    });
};

module.exports = {
    getAbout
};
