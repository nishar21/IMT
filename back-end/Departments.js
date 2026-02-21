const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Nishar-2005',  // Ensure this is correct
    database: 'workmanagement'
});

db.connect(err => {
    if (err) {
        console.error('❌ Database connection failed:', err.message);
    } else {
        console.log('✅ Connected to MySQL database');
    }
});

app.post('/departments/:heading',(req,res)=>{
    const department = req.body;
    console.log(department)
    db.query("select * from devices where department= ?",[department],(err, result)=>{
        if (err) return res.json(err,"failed") 
        return res.json(result)
    })
})

const PORT = 5004;
app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);
});