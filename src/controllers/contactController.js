const getContact = (req, res) => {
    res.json({
        message: "Contact Information",
        status: "success",
        data: {
            email: "contact@example.com",
            phone: "+1-234-567-8900",
            address: "123 Main Street, City, Country",
            hours: "Monday-Friday: 9AM-5PM"
        }
    });
};

module.exports = {
    getContact
};
