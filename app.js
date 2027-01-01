import express from 'express'
import mongoose from 'mongoose'
import { Registermodel } from "./mongodb/register.js"
import bcrypt from "bcrypt";

const app = express()
const port = 3000

const mongoDB = "mongodb://localhost:27017/"
await mongoose.connect(mongoDB)


app.set("view engine", "ejs");
app.set("views", "./frontend/views");


app.use(express.urlencoded({ extended: true }));
app.use(express.static("./frontend/public"))

app.post("/register", async (req, res) => {
  const username = req.body.Username
  const email = req.body.Useremail
  const password = req.body.Userpassword


  const alreaystore = await Registermodel.findOne({ useremail: email })

  if (!alreaystore) {
    const encyptpss = await bcrypt.hash(password, 10)

    const userdatastore = new Registermodel({
      username: username,
      useremail: email,
      password: encyptpss
    })

    await userdatastore.save()

    res.status(201).json({
      message: "user add database successfully"
    })

  }

  res.status(401).json({
    message: "user already database me store hai"
  })


})


app.post("/login", async (req, res) => {
  const email = req.body.email
  const password = req.body.password

  const findUser = await Registermodel.findOne({ useremail: email })

  if (findUser) {

    const passwordMatch = await bcrypt.compare(password, findUser.password)

    if (email === findUser.useremail && passwordMatch) {
      res.status(200).json({ message: "user match" })
    } else {
      res.status(401).json({ message: "password incorrect" })
    }
  } else {
    res.status(400).json({ message: "user not found" })
  }
})

app.post("/forget", async (req, res) => {

  const email = req.body.Useremail
  const dataFetch = await Registermodel.findOne({ useremail: email })

  if (dataFetch) {
    res.status(200).json({ message: "user found for password change" })
  } else {
    res.status(401).json({ message: "user not found for password" })
  }

})

app.post("/forget/password-update", async (req, res) => {

  const email = req.body.Useremail
  const hashedPassword = await bcrypt.hash(req.body.Userpassword, 10);

  const dataFetch = await Registermodel.findOneAndUpdate(
    { useremail: email },
    { $set: { password: hashedPassword } },
    { new: true }
  );

  res.status(201).json({message:"password updated"})
})

app.get('/', (req, res) => {
  res.render("login")
})


app.get("/register", (req, res) => {
  res.render("register")
})

app.get("/forget", (req, res) => {
  res.render("forget")
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})