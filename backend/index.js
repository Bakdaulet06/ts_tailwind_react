import express from "express"
const app = express()
const PORT = 3001

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Hello")
})

app.get("/ping", (req, res) => {
    res.json({message: "pong"})
})

app.listen(PORT, () => {
    console.log(`http://localhost:${PORT}`)
})