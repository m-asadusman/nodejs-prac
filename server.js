// const http = require('http');

// const server = http.createServer((req, res) => {
//     const url = req.url;

//     if (url === '/') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.end(`
//             <!DOCTYPE html>
//             <html lang="en">
//             <head>
//                 <meta charset="UTF-8">
//                 <meta name="viewport" content="width=device-width, initial-scale=1.0">
//                 <title>Home</title>

//                 <style>
//                     body {
//                         font-family: Arial, sans-serif;
//                         background: #f4f4f4;
//                         text-align: center;
//                         margin: 0;
//                         padding: 0;
//                     }

//                     header {
//                         background: #333;
//                         color: #fff;
//                         padding: 15px 0;
//                     }

//                     nav a {
//                         color: #fff;
//                         margin: 0 15px;
//                         text-decoration: none;
//                         font-weight: bold;
//                     }

//                     nav a:hover {
//                         text-decoration: underline;
//                     }

//                     .home {
//                         color: #979797;
//                     }

//                     .container {
//                         padding: 50px;
//                     }

//                     h1 {
//                         color: #333;
//                     }

//                     p {
//                         color: #555;
//                     }
//                 </style>
//             </head>

//             <body>
//                 <header>
//                     <nav>
//                         <a class="home" href="/">Home</a>
//                         <a href="/about">About</a>
//                         <a href="/contact">Contact</a>
//                     </nav>
//                 </header>

//                 <div class="container">
//                     <h1>Welcome to the Home Page</h1>
//                     <p>This is a simple Node.js website.</p>
//                 </div>
//             </body>
//             </html>
//         `);

//     } else if (url === '/about') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.end(`
//             <!DOCTYPE html>
//             <html lang="en">
//             <head>
//                 <meta charset="UTF-8">
//                 <meta name="viewport" content="width=device-width, initial-scale=1.0">
//                 <title>About</title>

//                 <style>
//                     body {
//                         font-family: Arial, sans-serif;
//                         background: #f4f4f4;
//                         text-align: center;
//                         margin: 0;
//                         padding: 0;
//                     }

//                     header {
//                         background: #333;
//                         color: #fff;
//                         padding: 15px 0;
//                     }

//                     nav a {
//                         color: #fff;
//                         margin: 0 15px;
//                         text-decoration: none;
//                         font-weight: bold;
//                     }

//                     nav a:hover {
//                         text-decoration: underline;
//                     }

//                     h1 {
//                         color: #333;
//                     }

//                     p {
//                         color: #555;
//                     }

//                     .about {
//                         color: #979797;
//                     }

//                     .container {
//                         padding: 50px;
//                     }
//                 </style>
//             </head>

//             <body>
//                 <header>
//                     <nav>
//                         <a href="/">Home</a>
//                         <a class="about" href="/about">About</a>
//                         <a href="/contact">Contact</a>
//                     </nav>
//                 </header>

//                 <div class="container">
//                     <h1>About Us</h1>
//                     <p>This website is built using Node.js without any frameworks.</p>
//                     <p>It demonstrates basic routing and server creation.</p>
//                 </div>
//             </body>
//             </html>
//         `);

//     } else if (url === '/contact') {
//         res.writeHead(200, { 'Content-Type': 'text/html' });
//         res.end(`
//             <!DOCTYPE html>
//             <html lang="en">
//             <head>
//                 <meta charset="UTF-8">
//                 <meta name="viewport" content="width=device-width, initial-scale=1.0">
//                 <title>Contact</title>

//                 <style>
//                     body {
//                         font-family: Arial, sans-serif;
//                         background: #f4f4f4;
//                         text-align: center;
//                         margin: 0;
//                         padding: 0;
//                     }

//                     header {
//                         background: #333;
//                         color: #fff;
//                         padding: 15px 0;
//                     }

//                     nav a {
//                         color: #fff;
//                         margin: 0 15px;
//                         text-decoration: none;
//                         font-weight: bold;
//                     }

//                     nav a:hover {
//                         text-decoration: underline;
//                     }

//                     h1 {
//                         color: #333;
//                     }

//                     .contact {
//                         color: #979797;
//                     }

//                     .container {
//                         padding: 50px;
//                     }

//                     input, textarea {
//                         width: 250px;
//                         padding: 10px;
//                         margin: 10px 0;
//                     }

//                     button {
//                         padding: 10px 20px;
//                         background: #333;
//                         color: #fff;
//                         border: none;
//                         cursor: pointer;
//                     }
//                 </style>
//             </head>

//             <body>
//                 <header>
//                     <nav>
//                         <a href="/">Home</a>
//                         <a href="/about">About</a>
//                         <a class="contact" href="/contact">Contact</a>
//                     </nav>
//                 </header>

//                 <div class="container">
//                     <h1>Contact Us</h1>

//                     <form>
//                         <input type="text" name="name" placeholder="Your Name" required><br>
//                         <input type="email" name="email" placeholder="Your Email" required><br>
//                         <textarea name="message" rows="5" placeholder="Your Message" required></textarea><br>
//                         <button type="submit">Send Message</button>
//                     </form>
//                 </div>
//             </body>
//             </html>
//         `);

//     } else {
//         res.writeHead(404, { 'Content-Type': 'text/plain' });
//         res.end('404: Page not found');
//     }
// });

// server.listen(3000, '127.0.0.1', () => {
//     console.log('Server is running');
// });

//////////////

// const fs = require('fs')
// const http = require('http')

// const server = http.createServer((req,res)=>{
//     const readable = fs.createReadStream('./chunks.txt')
//     readable.pipe(res)
// })

// server.listen(5000)

/////////////

// const express = require("express");
// const app = express();


// app.get("/",(req , res)=>{
//   res.send("<h1>Home Page</h1>")
// })

// app.get("/about" , (req,res)=>{
//     res.send("<h1>About Page</h1>")
// })

// app.get("/contact" , (req,res)=>{
//   res.send("<h1>Contact Page</h1>")
// })

// app.get("/orders", (req, res)=>{
//     const item = req.query.item
//     const qty = req.query.qty

//     res.send(`Order: ${item}, Quantity: ${qty}`);
// })

// app.get("/products/:id", (req,res)=>{
//     res.send(`Product: ${req.params.id}`)
// })

// app.listen(5000)


