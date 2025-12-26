const getDynamicData = (req, res) => {
    const now = new Date();
    const hours = now.getHours();
    let greeting;
    
    if (hours < 12) greeting = "Good Morning!";
    else if (hours < 18) greeting = "Good Afternoon!";
    else greeting = "Good Evening!";
    
    res.json({
        message: "Dynamic Data Endpoint",
        status: "success",
        data: {
            greeting: greeting,
            currentTime: now.toISOString(),
            timestamp: now.getTime(),
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            dayOfWeek: now.toLocaleDateString('en-US', { weekday: 'long' })
        }
    });
};

module.exports = {
    getDynamicData
};
