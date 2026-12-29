const express = require("express");

const app = express();

const port = 8000;

const mongoose = require("mongoose");

app.use(express.urlencoded({extended:true}));

mongoose.connect('mongodb://127.0.0.1:27017/priyanshu_db')
        .then(()=>console.log("MongoDB Successfully connected"))
        .catch((err) => console.log("Error: ", err));

const userSchema = new mongoose.Schema({
    first_name: {
        type: String,
        required: true
    },
    last_name: {
        type:String
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    gender: {
        type: String,
        enum: ['Male', 'Female']
    },
    company_name: {
        type:String,
        required: true,
    }
}, {timestamps:true});

const User = mongoose.model('user', userSchema);

app.get('/', (req, res) => {
    res.send("Hello World!");
});

app.get('/user', (req,res)=>{
    res.send("This is User");
});

app.post('/api/user/save', async(req, res) => {

    const body = req.body;

    if(!body.first_name || !body.last_name || !body.email){
        return res.status(400).json({"message": "All field required"});
    }

    const result = await User.create({
        first_name: body.first_name,
        last_name: body.last_name,
        email: body.email,
        gender: body.gender,
        company_name: body.company_name
    });

   
   return res.status(401).json(result);
});

app.get('/api/user', async (req, res) => {
    const users = await User.find({});
    return res.json(users);
});

app.get('/api/user/:id', async (req, res) => {
    const id = req.params.id;
    const user = await User.findById(id);
    return res.status(200).json(user);
});

app.put('/api/user/:id', async (req, res) => {
    const id = req.params.id;
    const body = req.body;

    const user = await User.findByIdAndUpdate(id, body, {
        new: true,
        runValidators: true
    });

    return res.status(200).json(user);
});

app.delete('/api/user/:id', async (req, res) => {
    const id = req.params.id;
   
    const user = await User.findByIdAndDelete(id);

    if(!user){
      return  res.status(404).json({"message": "User Not Find"});
    }
    return res.status(200).json({
        message: "User deleted successfully"
    });
});



app.listen(port, () => {console.log(`Server Started at port ${port}`)});