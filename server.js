// console.log('server file is running');
// function add(a, b) {
//     return a + b;
// }

const { json } = require("express");

// var sum = add(10, 600);  
// console.log(sum);
// const express = require('express');
// const app = express();
// app.listen(3030, () => {
//     console.log('Server is running on port 3000');
// })
// app.get('/', (req, res) => {
//     res.send('Hello from Express server!');
// });


// function callback(){
//     console.log('callback function called');
// }
// const add = (a, b, cb) => {
//     const sum = a + b;
//     cb();
//     return sum;
// }
// add (100, 20, callback);

// const add = function(a, b){
//     var result = a + b;
//     console.log('The sum is:', result);
//     return result;
// }
// add(10, 20 , function(){
//     console.log('The add function was called');
// }); 
// add(50, 70, function(){
//     console.log('Another add function call');
// });



// var fs = require('fs');
// var os = require('os');
// var user = os.userInfo();
// console.log(user);
// console.log(user.username);
// fs.appendFile('greetings.txt','Hello' + user.username + '!\n', () => {
//     console.log('File created');
//     console.log(os.platform());
//     console.log(os.uptime());
//     console.log(os.arch()); 
//     console.log(os.totalmem());
//     console.log(os.freemem());
// })

// end of lector 4 
// 
// const notes = require('./notes.js');
// var _ = require('lodash');
// console.log('server file is running');
// var  age = notes.age;
// var result = notes.addNumber(age, 10);
// console.log(result);
// console.log(age);  

// var data = ["person", "cat", "dog", 1,2,3,4,'name',age,'2'];
// var uniqueData = _.uniq(data);
// console.log(result => {
//     _.filter([1,2,3,4,5,5.6], num => num % 2 === 0);
// })
// console.log(uniqueData);



// Lectur 5 start date 08-01-2026
//json to object
// const jsonString = '{"name":"John", "age":30, "city":"New York"}';
// const jsonobject = JSON.parse(jsonString);
// console.log(jsonobject.name); 

//object to json
// const object = { name: "Jane", age: 25, city: "Los Angeles" };
// const jsonStr = JSON.stringify(object);
// console.log(jsonStr);
// Lectur 5 end date 08-01-2026


// Now crete a api and sever using express js


const express = require('express');
const app = express();
const db = require('./db');
require('dotenv').config();
const bodyParser = require('body-parser');
app.use(bodyParser.json());
const Person = require('./models/person');
const Menu = require('./models/menu');
app.get('/', function (req, res) {
    res.send('Hello World from Express!');
});
app.get('/Burger', function (req, res) {
    res.send('Hello Burger from Express!');
});
app.get('/Pizza', function (req, res) {
    var customizeed_Pizza  ={
        name: 'Pepperoni Pizza',
        size: 'Large',
        toppings: ['Pepperoni', 'Mushrooms', 'Onions'],
    }
    res.send('Hello Pizza from Express!, \n' + JSON.stringify(customizeed_Pizza));
});
const personRoutes = require('./routes/personroutes');
const menuRoutes = require('./routes/menuroutes');
app.use('/person', personRoutes);
app.use('/menu', menuRoutes);


app.get('/Momos', function (req, res) {
    res.send('Hello Momos from Express!');
});
const PORT = process.env.PORT || 3000;
app.listen(PORT, function () {
    console.log(`Server is running on port ${PORT}`);
});




