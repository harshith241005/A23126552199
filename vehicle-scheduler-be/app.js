const express = require("express");
const axios = require("axios");
const scheduleVehicles = require("./scheduler");

const app = express();

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3lpbmFoYXJzaGl0aHNhaS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk5MTU2LCJpYXQiOjE3ODIxOTgyNTYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJlMjcyYzNkNy0wYWJiLTQzOWUtOGEyYi1hYTUxMDI0MjJmNjYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwic3ViIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4In0sImVtYWlsIjoiYm95aW5haGFyc2hpdGhzYWkuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwicm9sbE5vIjoiYTIzMTI2NTUyMTk5IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4IiwiY2xpZW50U2VjcmV0IjoiaFJ2Rkt6QWNkQkZBZXV1eCJ9.IM4diaexkbgTLvsmCoC3YCJexs_vKK4S5ETj5-VyU5o";

app.get("/schedule", async (req, res) => {

    try {

        const depotsResponse = await axios.get(
            "http://4.224.186.213/evaluation-service/depots",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        const vehiclesResponse = await axios.get(
            "http://4.224.186.213/evaluation-service/vehicles",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        const depots = depotsResponse.data.depots;
        const vehicles = vehiclesResponse.data.vehicles;

        const result = [];

        depots.forEach(depot => {

            const answer = scheduleVehicles(
                vehicles,
                depot.MechanicHours
            );

            result.push({
                depotId: depot.ID,
                maxImpact: answer.maxImpact,
                selectedTasks: answer.selectedTasks
            });

        });

        res.json(result);

    } catch (err) {

        res.status(500).json({
            error: err.message
        });

    }

});

app.listen(3000, () => {
    console.log("Server Running");
});