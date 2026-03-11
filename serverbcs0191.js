const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.json({
        classroom: "Cloud Lab",
        latitude: 12.9716,
        longitude: 77.5946
    });
});

app.listen(3000, () => {
    console.log("GPS Microservice running on port 3000");
})