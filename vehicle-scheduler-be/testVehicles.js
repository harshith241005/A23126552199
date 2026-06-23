const axios = require("axios");

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJib3lpbmFoYXJzaGl0aHNhaS4yMy5jc21AYW5pdHMuZWR1LmluIiwiZXhwIjoxNzgyMTk5MDM1LCJpYXQiOjE3ODIxOTgxMzUsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJkOTA0MGJjNy0yNDdiLTRjYmMtYmM5ZC1jNjg0MTBkNTZhYWEiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwic3ViIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4In0sImVtYWlsIjoiYm95aW5haGFyc2hpdGhzYWkuMjMuY3NtQGFuaXRzLmVkdS5pbiIsIm5hbWUiOiJib3lpbmEgaGFyc2hpdGggc2FpIiwicm9sbE5vIjoiYTIzMTI2NTUyMTk5IiwiYWNjZXNzQ29kZSI6Ik1UcXhhciIsImNsaWVudElEIjoiYjczOWY0YTQtZGE4My00MThlLTkwZWYtNzBjZWMzOTJmMjc4IiwiY2xpZW50U2VjcmV0IjoiaFJ2Rkt6QWNkQkZBZXV1eCJ9.zAb8MsjZJgOTPXjTe5PjAsTFDYU6ijR6mMgqoT855WA";

async function test() {

    try {

        const response = await axios.get(
            "http://4.224.186.213/evaluation-service/vehicles",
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

        console.log(err.response?.data);
    }

}

test();