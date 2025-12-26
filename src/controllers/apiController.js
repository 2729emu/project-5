const validateRequest = (req, res, next) => {
    if (req.method === 'POST' && !req.is('application/json')) {
        return res.status(400).json({
            message: "Invalid content type",
            status: "error",
            error: "Content-Type must be application/json"
        });
    }
    next();
};

const handleJsonInput = (req, res) => {
    try {
        if (Object.keys(req.body).length === 0) {
            return res.status(400).json({
                message: "Empty request body",
                status: "error",
                error: "Please provide JSON data in the request body"
            });
        }
        
        res.json({
            message: "JSON data received successfully",
            status: "success",
            receivedData: req.body,
            processedAt: new Date().toISOString(),
            note: "This endpoint echoes back your JSON input"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid JSON",
            status: "error",
            error: error.message
        });
    }
};

module.exports = {
    validateRequest,
    handleJsonInput
};
