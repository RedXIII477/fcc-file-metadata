var express = require('express');
var cors = require('cors');
require('dotenv').config()

var app = express();

app.use(cors());
app.use('/public', express.static(process.cwd() + '/public'));

app.get('/', function (req, res) {
  res.sendFile(__dirname + '/index.html');
});




const port = process.env.PORT || 3000;
app.get('/style.css', (req, res) => res.sendFile(__dirname + '/style.css'));
require('./routes')(app);

app.listen(port, function () {
  console.log('Your app is listening on port ' + port)
});
