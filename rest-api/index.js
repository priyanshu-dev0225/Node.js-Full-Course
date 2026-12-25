const express = require("express");

const app = express();

const PORT = 8000;

const users = require("./MOCK_DATA.json");

const fs = require("fs");
const { json } = require("stream/consumers");

app.use(express.urlencoded({extended: true})); // middleware

app.get('/', (req, res) => {
    res.send("This is my Home Page!");
});

app.get('/user', (req, res) => {
    const html = `<ul>
    ${users.map((user) => `<li>${user.first_name}</li>`).join("")}
    </ul>`
    return res.send(html);
});

app.get('/api/user', (req, res) => {
   return res.json(users);
});

app.get('/api/user/:id', (req, res) => {
    const id = Number(req.params.id);
    const user = users.find((user) => user.id === id);
    return res.json(user);
});

app.post('/api/user/save', (req, res) => {
    const body = req.body;
    users.push({...body, id: users.length + 1});
    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err, result) => {
            return res.json({status: "success", id: users.length})
    })
    
});

app.delete('/api/user/delete/:id', (req, res) => {
   const id = Number(req.params.id);
   const index = users.findIndex((user) => user.id === id);
   users.splice(index, 1);
   fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        return res.send("Delete User successfully");
    });
  
})

app.put('/api/user/update/:id', (req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    const index = users.findIndex((user) => user.id === id);

    users[index] = { ...body, id };

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        return res.send("User updated successfully");
    });
});

app.patch('/api/user/update/:id', (req, res) => {
    const id = Number(req.params.id);
    const body = req.body;
    const index = users.findIndex((user) => user.id === id);

    users[index] = { ...users[index], ...body, id };

    fs.writeFile("./MOCK_DATA.json", JSON.stringify(users), (err) => {
        return res.send("User updated successfully");
    });
});

app.listen(PORT, () =>{
    console.log(`Server run on Port ${PORT}`);
});