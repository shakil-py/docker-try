const express = require('express');
const app = express();
const port = 3000;


// Homepage for hospital web app
app.get('/', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Hospital Management System</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f4f8fb; margin: 0; padding: 0; }
                .container { max-width: 600px; margin: 40px auto; background: #fff; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 32px; }
                h1 { color: #2a7ae2; text-align: center; margin-bottom: 24px; }
                ul { list-style: none; padding: 0; }
                li { margin: 16px 0; }
                a { display: block; background: #2a7ae2; color: #fff; text-decoration: none; padding: 12px 0; border-radius: 6px; text-align: center; font-size: 18px; transition: background 0.2s; }
                a:hover { background: #195ca6; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Hospital Management System</h1>
                <ul>
                    <li><a href="/patients">Patients</a></li>
                    <li><a href="/doctors">Doctors</a></li>
                    <li><a href="/appointments">Appointments</a></li>
                </ul>
            </div>
        </body>
        </html>
    `);
});

// Patients route

app.get('/patients', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Patients - Hospital Management</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f4f8fb; }
                .container { max-width: 500px; margin: 40px auto; background: #fff; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 32px; }
                h2 { color: #2a7ae2; text-align: center; }
                a { color: #2a7ae2; text-decoration: none; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Patients List</h2>
                <p>Feature coming soon...</p>
                <p><a href="/">&#8592; Back to Home</a></p>
            </div>
        </body>
        </html>
    `);
});

// Doctors route

app.get('/doctors', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Doctors - Hospital Management</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f4f8fb; }
                .container { max-width: 500px; margin: 40px auto; background: #fff; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 32px; }
                h2 { color: #2a7ae2; text-align: center; }
                a { color: #2a7ae2; text-decoration: none; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Doctors List</h2>
                <p>Feature coming soon...</p>
                <p><a href="/">&#8592; Back to Home</a></p>
            </div>
        </body>
        </html>
    `);
});

// Appointments route

app.get('/appointments', (req, res) => {
    res.send(`
        <html>
        <head>
            <title>Appointments - Hospital Management</title>
            <style>
                body { font-family: Arial, sans-serif; background: #f4f8fb; }
                .container { max-width: 500px; margin: 40px auto; background: #fff; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.1); padding: 32px; }
                h2 { color: #2a7ae2; text-align: center; }
                a { color: #2a7ae2; text-decoration: none; }
            </style>
        </head>
        <body>
            <div class="container">
                <h2>Appointments</h2>
                <p>Feature coming soon...</p>
                <p><a href="/">&#8592; Back to Home</a></p>
            </div>
        </body>
        </html>
    `);
});

app.listen(port, () => {
    console.log(`Webapp listening at http://localhost:${port}`);
});
