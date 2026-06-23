const axios = require("axios");

const TOKEN="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3lpbmFoYXJzaGl0aHNhaS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk1ODE2LCJpYXQiOjE3ODIxOTQ5MTYsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhZGI1MWVhZS05MjRkLTRhY2QtYTZiNy02NTk3OGU4NmJjYzgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwic3ViIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4In0sImVtYWlsIjoiYm95aW5haGFyc2hpdGhzYWkuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwicm9sbE5vIjoiYTIzMTI2NTUyMTk5IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4IiwiY2xpZW50U2VjcmV0IjoiaFJ2Rkt6QWNkQkZBZXV1eCJ9.9yruGVR-2ONyP3FcQoA2fcwHgh2q6-uJID-lmeqQGPk";
async function Log(
    stack,
    level,
    packageName,
    message
) {

    try {

        const response = await axios.post(
            "http://4.224.186.213/evaluation-service/logs",

            {
                stack: stack,
                level: level,
                package: packageName,
                message: message
            },

            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        console.log(response.data);

    }
    catch (error) {

    console.log("STATUS:", error.response?.status);

    console.log("DATA:", error.response?.data);

}
}

module.exports = Log;