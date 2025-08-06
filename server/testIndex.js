const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
var path = require('path');
const app = express();
const pool = require('./config');
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.get('/status', (request, response) => response.json({ clients: clients.length }));

const PORT = 8080;

let clients = [];
let facts = [];

var server = app.listen('8080', 'node.rank2top.com', function () {
    var host = server.address().address
    var port = server.address().port
    console.log("Example app listening at https://%s:%s", host, port)
})

// ...

function eventsHandler(request, response, next) {
    const headers = {
        'Content-Type': 'text/event-stream',
        'Accept-Encoding': 'gzip',
        'Connection': 'keep-alive',
        'Cache-Control': 'no-cache'
    };
    response.writeHead(200, headers);

    pool.query('select deviceid,time,state,speed,breezer,sensor,connection,connection1 from device where id=1', (error1, result1) => {
        if (error1)
            throw error1;
        response.write(JSON.stringify(result1[0]));

    });

    const clientId = Date.now();

    const newClient = {
        id: clientId,
        response
    };

    clients.push(newClient);

    request.on('close', () => {
        console.log(`${clientId} Connection closed`);
        clients = clients.filter(client => client.id !== clientId);
    });
}

app.get('/addUsers', eventsHandler);

// ...

function sendEventsToAll(newFact) {
    clients.forEach(client => client.response.write(`${JSON.stringify(newFact)}`))
}

async function addFact(request, respsonse, next) {
    const newFact = request.body;
    facts.push(newFact);
    respsonse.json(newFact)
    pool.query('UPDATE device SET ? WHERE deviceid = ?', [request.body, request.body.deviceid], (error, result) => {
        if (error)
            throw error;
        return sendEventsToAll(request.body);

    });

}

app.post('/fact', addFact);

app.get('/hardware/:deviceid/:sensor/:connection/:connection1', function (req, res) {
    pool.query('UPDATE `device` SET `sensor`=?,`connection`=?,`connection1`=? where `deviceid`=?', [req.params.sensor, req.params.connection, req.params.connection1, req.params.deviceid], (error, result) => {
        if (error)
            throw error;
        res.json({ deviceid: req.params.deviceid, sensor: req.params.sensor, connection: req.params.connection, connection1: req.params.connection1 });
    });
})

app.get('/raw', function (req, res) {
    res.sendFile(path.join(__dirname + '/index.html'));

});


