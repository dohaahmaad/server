const express = require('express')
const mongoose = require('mongoose')
const cors =require('cors')
require('dotenv').config()

const app = express()

app.use(express.json())
app.use(cors())


mongoose.connect(process.env.MONGODB)

const studentSchema = new mongoose.Schema({
    name: String,
    email:String
})

const Student = mongoose.model('student', studentSchema)


app.post('/students', async (req,res) =>{

    const student = new Student(req.body);
await student.save();
res.json(student)

});


app.get('/students', async (req,res) =>{
    const students = await Student.find();

res.json(students);

})
app.put('/students/:id', async (req,res) =>{
    const students = await Student.findByIdAndUpdate(req.params.id, req.body, {new:true})

res.json(students)

})
app.delete('/students/:id', async (req,res) =>{
await Student.findByIdAndDelete(req.params.id)

res.json({message:'student deleted'})

})


app.listen(process.env.PORT,()=>console.log('the server is running'))