const getHome = (req, res) => {
    res.json({
        message: "Welcome to Express MVC Server!",
        status: "success",
        data: {
            version: "1.0.0",
            author: "Express MVC Team"
        }
    });
};

module.exports = {
    getHome
};
