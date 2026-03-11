const validUrlPrefixes = ['/', '/index.html'];
const https = require('https'); //NO I18N
const fs = require('fs'); //NO I18N
const path = require('path'); //NO I18N
// const cookie = require('cookie'); //NO I18N
const fetch = require('node-fetch'); //NO I18N

const httpsAgent = new https.Agent({
    rejectUnauthorized: false, // To skip validation
});

const options = {
    key: fs.readFileSync('cert/key.pem'), //NO I18N
    cert: fs.readFileSync('cert/cert.pem') //NO I18N
};

// -----

// const serverDomain = 'pali-u18-64-1:8444'; //NO I18N
const serverDomain = 'pali:8444'; //NO I18N
// const serverDomain = 'esakki-9804:8444';

const server = https.createServer(options, (req, res) => {
    const { url, method, headers } = req;
    const cookies = parseCookies(headers['cookie']); //NO I18N
    if (url.includes('/api/fetch_cofig_data')) {//NO I18N
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            body_data = body.split("&_url_=");//NO I18N
            if (method == 'GET') {
                body_data = url.split("?")[1].split("_url_=");//NO I18N
            }
            req_data_send(body_data[1], res, body_data[0], method, cleanHeaders(headers));
            return;
        })
        return;
    }
    // -----

    const mimeTypes = {
        '.html': 'text/html', //NO I18N
        '.js': 'application/javascript', //NO I18N
        '.css': 'text/css', //NO I18N
        '.svg': 'image/svg+xml', //NO I18N
        '.png': 'image/png', //NO I18N
        '.ttf': 'font/ttf', //NO I18N
        '.webmanifest': 'application/manifest+json', //NO I18N
        '.mp4': 'video/mp4', //NO I18N
        '.webm': 'video/webm', //NO I18N
        '.ogv': 'video/ogg', //NO I18N
        '.mp3': 'audio/mpeg', //NO I18N
        '.ogg': 'audio/ogg', //NO I18N
        '.wav': 'audio/wav', //NO I18N
    };
    const staticPrefixes = [
        { prefix: '/src/', extensions: ['.html'] }, //NO I18N
        { prefix: '/js/', extensions: ['.js'] }, //NO I18N
        { prefix: '/css/', extensions: ['.css'] }, //NO I18N
        { prefix: '/assets/images/', extensions: ['.svg', '.png'] }, //NO I18N
        { prefix: '/assets/fonts/', extensions: ['.ttf'] }, //NO I18N
        { prefix: '/assets/videos/', extensions: ['.mp4', '.webm', '.ogv'] }, //NO I18N
        { prefix: '/assets/audios/', extensions: ['.mp3', '.ogg', '.wav'] }, //NO I18N
        { prefix: '/favicon_io/', extensions: ['.png', '.webmanifest'] }, //NO I18N
    ];
    for (const { prefix, extensions } of staticPrefixes) {
        if (url.startsWith(prefix) && extensions.some(ext => url.endsWith(ext))) {
            const filePath = path.join(__dirname, url);
            const ext = extensions.find(ext => url.endsWith(ext));
            return serveFile(filePath, mimeTypes[ext], res);
        }
    }
    if (validUrlPrefixes.includes(url) || startsWithAny(url, validUrlPrefixes)) {
        return serveFile(path.join(__dirname, 'index.html'), 'text/html', res); //NO I18N
    }
    res.writeHead(404, { 'Content-Type': 'text/plain' }); //NO I18N
    res.end('404 Not Found'); //NO I18N
});

// -- -----

const PORT = 443;
const args = process.argv.slice(2);
server.listen(PORT, () => {
    if (args[0] == "-o") {
        (async () => {
            const open = await import('open'); //NO I18N
            open.default(`https://om.localzoho.com:${PORT}`);
        })();
    }
    log(`server started & listening at - https://om.localzoho.com:${PORT}\n`, "warn") //NO I18N
});

// -- utils

const serveFile = (filePath, contentType, res) => {
    try {
        const data = fs.readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': contentType }); // NO I18N
        res.end(data);
    } catch (err) {
        if (err.code === 'ENOENT') { // NO I18N
            console.error(`File not found: ${filePath}`);
            res.writeHead(404, { 'Content-Type': 'text/plain' }); // NO I18N
            res.end('404 Not Found'); // NO I18N
        } else {
            console.error(`Error reading file: ${filePath}`, err);
            res.writeHead(500, { 'Content-Type': 'text/plain' }); // NO I18N
            res.end('500 Internal Server Error'); // NO I18N
        }
    }
};

const parseCookies = (cookieHeader) => {
    if (!cookieHeader) return {};
    return cookieHeader.split(';').reduce((cookies, cookie) => {
        const [key, value] = cookie.trim().split('=');
        cookies[key] = decodeURIComponent(value);
        return cookies;
    }, {});
};

function cleanHeaders(headers) {
    const headersToRemove = ['referer', 'sec-fetch-site', 'sec-fetch-mode', 'sec-fetch-dest', 'host', 'sec-ch-ua-platform', 'sec-ch-ua-mobile', 'user-agent', 'sec-ch-ua']; //NO I18N
    headersToRemove.forEach(header => { delete headers[header]; });
    if (headers['authorization']) { delete headers['cookie']; } //NO I18N
    if (headers['content-type'] == "text/plain;charset=UTF-8") { //NO I18N
        headers['content-type'] = "application/x-www-form-urlencoded"; //NO I18N
    }
    return headers;
}

function req_data_send(externalAPIUrl, res, body_val, method, headers) {
    req_data = {
        method: method, agent: httpsAgent,
        headers: headers,
    };
    if (method == 'POST') { //NO I18N
        req_data['body'] = body_val; //NO I18N
    }
    if (method == 'GET') {
        externalAPIUrl = externalAPIUrl + "?" + body_val; //NO I18N
    }
    external_req_handler(externalAPIUrl, res, req_data)
    return;
}

async function external_req_handler(externalAPIUrl, res, req_data) {
    try {
        const apiResponse = await fetch(
            externalAPIUrl,
            req_data
        );
        if (!apiResponse.ok) {
            console.error(`Error fetching data: ${apiResponse.statusText} | ${externalAPIUrl}`);
            res.writeHead(apiResponse.status, { 'Content-Type': 'application/json' }); //NO I18N
            res.end(JSON.stringify({ error: 'Failed to fetch data.' })); //NO I18N
            return;
        }
        const responseBody = await apiResponse.json();
        res.writeHead(200, { 'Content-Type': 'application/json' }); //NO I18N
        res.end(JSON.stringify(responseBody));

    } catch (error) {
        console.error(`Error in ${externalAPIUrl} : ${error.message}`);
        console.log("Error:", error)
        res.end(JSON.stringify({ error: 'Internal Server Error' }));        //NO I18N
    }
}
// ----

const startsWithAny = (url, prefixes) => prefixes.some(prefix => url.startsWith(prefix));

function log(message, type = "info") { //NO I18N
    // "warn", "error"
    const timestamp = new Date().toISOString();
    console[type](`[${timestamp}] ${message}`);
}
