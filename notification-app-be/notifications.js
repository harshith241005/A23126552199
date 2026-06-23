const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3lpbmFoYXJzaGl0aHNhaS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMjAxMDg0LCJpYXQiOjE3ODIyMDAxODQsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI1NDIyODE2Ny05MWQxLTQ4ODAtOTIxOC03NGUzMzEzNmViYWUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwic3ViIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4In0sImVtYWlsIjoiYm95aW5haGFyc2hpdGhzYWkuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwicm9sbE5vIjoiYTIzMTI2NTUyMTk5IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4IiwiY2xpZW50U2VjcmV0IjoiaFJ2Rkt6QWNkQkZBZXV1eCJ9.SpoCxVpp9L9VOV8-WLOR-7RwiILEP3fffi4qoQu0iHw";

async function test() {

    try {

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/notifications",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        console.log(
            JSON.stringify(
                response.data,
                null,
                2
            )
        );

    } catch (err) {

        console.log(
            err.response?.data || err.message
        );
    }
}

test();