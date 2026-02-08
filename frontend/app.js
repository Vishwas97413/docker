const express = require('express');
const app = express();

app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.send(`
        <form action="http://localhost:5000/submit" method="POST">
            Name: <input name="name" /><br>
            Age: <input name="age" /><br>
            <button type="submit">Send</button>
        </form>
    `);
});

app.listen(3000, () => console.log("Frontend running"));
