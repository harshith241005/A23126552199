const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3lpbmFoYXJzaGl0aHNhaS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk3NjYwLCJpYXQiOjE3ODIxOTY3NjAsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmM2U5MGViOC04MjNkLTQ5MzAtOTI1NC03ZDNiMDQ0ZDg5ZDUiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwic3ViIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4In0sImVtYWlsIjoiYm95aW5haGFyc2hpdGhzYWkuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwicm9sbE5vIjoiYTIzMTI2NTUyMTk5IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4IiwiY2xpZW50U2VjcmV0IjoiaFJ2Rkt6QWNkQkZBZXV1eCJ9.Yg75p_Zwn5p0d89MknX9TwM_GuA_kxHXAEOOmnGHRDE";

async function test() {

    try {

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/depots",
            {
                headers: {
                    Authorization: `Bearer ${TOKEN}`
                }
            }
        );

        console.log(response.data);

    } catch (err) {

        console.log(err.response?.data);
    }
}

test();