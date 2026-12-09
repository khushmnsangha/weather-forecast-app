
const http = require("http");

const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);

    // GET request with query parameters
  
if (req.method === "GET" && url.pathname.startsWith("/weather/")) {

    const city = url.pathname.split("/")[2];

    res.end(`Getting weather for ${city}`);
}


    // POST request with request body
    else if (req.method === "POST" && url.pathname === "/favorites") {

        let body = "";

        req.on("data", (chunk) => {
            body = body + chunk;
        });

        req.on("end", () => {
            const cityData = JSON.parse(body);

            console.log(cityData);

            res.end(`Favourite city saved: ${cityData.city}`);
        });
    }

    else {
        res.statusCode = 404;
        res.end("Route not found");
    }

});

server.listen(5001, () => {
    console.log("Server running on port 5001");
});
