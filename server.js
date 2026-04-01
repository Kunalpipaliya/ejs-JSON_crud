const express = require('express')
const app = express()
const fs =require('fs')
const students = [
    { id: 1, name: "Kunal", course: 'Fullstack Development' },
    { id: 2, name: "Tushar", course: 'UI/UX Designer' },
    { id: 3, name: 'Meet', course: 'UI/UX Designer' }
]
let setData=[]
const readFile=fs.readFileSync('data.json','utf-8')
if(readFile!==''){
    setData=JSON.parse(readFile)
}
app.get('/', (req, res) => {
    // const name = "John"
    // const hobbies = ['drawing', 'traveling', 'movies']

    // res.render('index.ejs', { name, hobbies })

    res.render('form.ejs',{setData})
})

app.get('/students', (req, res) => {

    res.render('students.ejs', { students })
})

app.get('/api/students', (req, res) => {
    res.json(students)
})


app.get('/api/students/:id', (req, res) => {
    const userID = parseInt(req.params.id)
    const student=students.find((s)=>s.id===userID)

    if(!student)
    {
        res.send('student not found')
    }
    res.send(student)

})

app.get('/createData',(req,res)=>{
    const data=req.query
    console.log(data);
    setData.push(data)
    fs.writeFileSync('data.json',JSON.stringify(setData))
    res.redirect('/')
})


app.listen(3000)