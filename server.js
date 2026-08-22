// server.js
const fs = require('fs');

const { createServer } = require('node:http');

//const hostname = 'localhost';//'0.0.0.0';
const hostname = '0.0.0.0';
const port = 80;
count = 0
const atstart=new Date().toLocaleString()
const os = require('os');
var previousTime=new Date();
previousTime.setHours(previousTime.getHours()>21?9:previousTime.getHours()-12);
previousTime.setMinutes(0);

// Create the server instance and define the response logic
const server = createServer((req, res) => {

  count++
  console.log(count+') '+req.headers.host+" "+(new Date().toLocaleString())    )

try {
    // Answer a GET request to the homepage
    if (req.method === 'GET' && req.url === '/') {
        //res.writeHead(200, { 'Content-Type': 'application/json' });
        //res.end(JSON.stringify({ message: "Hello! This is a native HTTP response." }));
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');
        res.end(`Hello World from Server-Side JavaScript ${count}! Started at ${atstart}\n`);
    } 
    else if (req.method === 'GET' && req.url.toString().startsWith('/files/')) {
        res.statusCode = 200;
        contentType='text/plain';
        if(req.url.toString().endsWith('.html')) contentType='text/html';
        else if(req.url.toString().endsWith('.js')) contentType='text/javascript';
        else if(req.url.toString().endsWith('.jpg')) contentType='image/jpeg';


        res.setHeader('Content-Type', contentType);
        const data = fs.readFileSync('files/'+req.url.toString().substring(7));
	res.end(data);
    }
    else if (req.method === 'GET' && req.url === '/pill') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        const nowTime=new Date();
        const diffInHours = (nowTime - previousTime)/ (1000 * 60 * 60);

	var color='yellow';
        if (diffInHours<12){
          // early
          color='yellow';
          if (diffInHours<0) setPreviousTime();
	} else if (diffInHours<16) {
          // in time
	  setPreviousTime();
          color='green';
        } else {
          // late
	  setPreviousTime()
          color='red';
        }
        res.end(`{"diffInHours":"${diffInHours.toFixed(0)}",\n"previousTime":"${previousTime}",\n"nowTime":"${nowTime}",\n"color":"${color}"}\n`);
    } 
    else if (req.method === 'GET' && req.url === '/mem') {
        res.statusCode = 200;
        res.setHeader('Content-Type', 'text/plain');

        res.end(memoryStats());
    } 
    // Answer a POST request and collect incoming data chunks
    else if (req.method === 'POST' && req.url === '/data') {
        let body = '';
        
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: "POST request answered",
                received: JSON.parse(body)
            }));
        });
    } 
    // Send a 404 response for any other URL paths
    else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: "Not Found" }));

    }

} catch (error){
  console.error(`Caught error: ${error.message}`);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(error));
}

  // console.log(req);
});

// memory stats
function memoryStats(){
answer='Memory:\n'

// Get free and total memory in bytes
const freeMemoryBytes = os.freemem(); 
const totalMemoryBytes = os.totalmem();

// Convert to Gigabytes (GB) for readability
const freeMemoryGB = (freeMemoryBytes / (1024 ** 3)).toFixed(2);
const totalMemoryGB = (totalMemoryBytes / (1024 ** 3)).toFixed(2);

answer+=(`Free System Memory: ${freeMemoryGB} GB\n`);
answer+=(`Total System Memory: ${totalMemoryGB} GB\n\n\n`);


const memoryInfo = process.memoryUsage();

// Convert heap metrics to Megabytes (MB)
const heapUsedMB = (memoryInfo.heapUsed / (1024 ** 2)).toFixed(2);
const heapTotalMB = (memoryInfo.heapTotal / (1024 ** 2)).toFixed(2);
const rssMB = (memoryInfo.rss / (1024 ** 2)).toFixed(2);

answer+=`Resident Set Size (Total Process RAM Allocated): ${rssMB} MB\n`;
answer+=`V8 Heap Allocated: ${heapTotalMB} MB\n`;
answer+=`V8 Heap Actually Used: ${heapUsedMB} MB\n`;

// Calculate estimated remaining heap space
const remainingHeapMB = (heapTotalMB - heapUsedMB).toFixed(2);
answer+=(`Available Remaining Heap Memory: ${remainingHeapMB} MB`);

answer+='\n\n';

return answer;
}

function setPreviousTime(){
          previousTime=new Date();
	  previousTime.setHours(previousTime.getHours()<21?9:21);
	  previousTime.setMinutes(0);
}

// Start listening for connections
server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

