
const express = require('express')
const app = express()
const mysql = require('mysql')

const sql = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'kp',
    // port : 3307 , 08 default 3306
})

sql.connect((error) => {
    if(error) throw error
    console.log("Connection success");
})

app.get('/', (req, res) => {


    var qry = `SELECT * FROM account`

    sql.query(qry , (error , data) => {
        if(error) throw error

        res.render('form.ejs' , {data})
    })

})

app.get('/createData', (req, res) => {

    const {name , surname} = req.query

    var qry = `INSERT INTO account (name , surname) VALUES ('${name}' , '${surname}')`

    sql.query(qry , (error) => {
        if(error) throw error
        console.log("Data enter success");
    })



    res.redirect('/')

})

app.get('/deleteData/:deleteId', (req, res) => {
    const id = req.params.deleteId

    var qry = `DELETE FROM account WHERE id='${id}'`

    sql.query(qry , (error) => {
        if(error) throw error
        console.log("Data delete success");
    })

    res.redirect('/')
})

app.get('/updateData/:updateId', (req, res) => {

    const id = req.params.updateId

    var qry = `SELECT * FROM account WHERE id='${id}'`


    sql.query(qry , (error , editData) => {
        if(error) throw error
        console.log(editData);    
        res.render('edit.ejs',{editData})
    })
    



})


app.get('/editData',(req,res)=>{
    const {id,name,surname}=req.query
    var qry=   `update account set name='${name}' ,surname='${surname}' where id=${id}`
    sql.query(qry,(error)=>{
        if(error) throw error
        console.log("data update  success")
        res.redirect('/')
    })
})



app.listen(3000)

