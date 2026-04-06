require('dotenv').config()
let express = require('express');
let mongoose = require('mongoose');

async function main() {
    let connection = await mongoose.connect(process.env.MONGO_URL)
    console.log("database connected")
}
main().catch(err => console.error("DB connection failed:", err));

let app = express();

app.use(express.json());

let apiRouter = require('./src/api.route');
app.use("/api", apiRouter);

app.listen(3000, () => {
    console.log("server is running");
})

// viewer: secret12345
// admin: secret123
// analyst: secret123