const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/', function (req, res) {
    res.send('app is working')
});

app.get('/home', function (req, res) {
    res.render('homepage.ejs', { language: 'JavaScript' })
});

const students = [
    {
        id: 1,
        name: 'Husain'
    },
    {
        id: 2,
        name: 'Ahmad'
    },
    {
        id: 3,
        name: 'Sara'
    },
    {
        id: 4,
        name: 'Taha'
    }
]

app.get('/students', function (req, res) {
    res.render('student-list.ejs', { students: students })
});

app.get('/students/:id', function (req, res) {
    let foundStudent
    students.forEach((oneStudent) => {
        if (oneStudent.id == req.params.id) {
            foundStudent = oneStudent
        }
    })

    console.log(req.params.id)
    res.render('student-details.ejs', foundStudent)
});




app.listen(3000, function () {
    console.log('app is working')
});