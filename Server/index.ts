import express from 'express' // searches nodemodules for 'express', imports express from package.json

const PORT = 3000 //real constants are all uppercase. This one specifically is used as a constant variable
const SERVER = "localhost"

const app = express();// allows users to call the function
//Whenever you make variables in js or ts, name it const. Only if you can't use const, use let. If you cant use const, use var.

//Magic strings and magic numbers: Whenever you see one, see how to get away from that situation.
//For example, using app.listen(3000, () =>) instead of app.listen(PORT, ())
app.get('/', (_req, res) => {
    res.send('Hello World!')
}).get("/suny", (_req, res) => {
    res.send("Hello SUNY!")
})

app.listen(PORT, () => {
    console.log(`Server is running on port http://${SERVER}:${PORT}`)
})

//npm run dev
//Run this command in the terminal to start the server. Any changes made to the code will automatically reset the terminal.

//npm run build
//Run this command in the terminal to build the project. This will create a dist folder with the compiled JavaScript code.

//tsconfig file made using chat

//To ignore a parameter. use an underscrore before it