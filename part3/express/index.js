require('dotenv').config()
const express = require("express");
// const cors = require('cors')

const app = express();
// app.use(cors())
const { phonebook, createPhonebook, getPhonebooks: phonebooks, getPhonebookByID } = require('./models/phonebook.js')
const morgan = require('morgan')

morgan.token('body', req => JSON.stringify(req.body))

app.use(express.json());
app.use(morgan('tiny :body'))
app.use(morgan('dev'))
app.use(express.static('dist'))

{/*3.1: Phonebook backend step 1
Implement a Node application that returns a hardcoded list of phonebook entries from the address http://localhost:3001/api/persons.

Data: */}
// let phonebook = [
//   {
//     id: "1",
//     name: "Arto Hellas",
//     number: "040-123456",
//   },
//   {
//     id: "2",
//     name: "Ada Lovelace",
//     number: "39-44-5323523",
//   },
//   {
//     id: "3",
//     name: "Dan Abramov",
//     number: "12-43-234345",
//   },
//   {
//     id: "4",
//     name: "Mary Poppendieck",
//     number: "39-23-6423122",
//   },
// ];

app.get("/api/persons", async (_req, res) => {
  const phoneBooks = await phonebooks()
  console.log("phonebooks mainjs", JSON.stringify(phoneBooks))
  res.json(phoneBooks);
});
{/*3.2: Phonebook backend step 2
Implement a page at the address http://localhost:3001/info that looks roughly like this:

The page has to show the time that the request was received and how many entries are in the phonebook at the time of processing the request. */}
app.get("/info", async (_req, res) => {
  const entries = await phonebooks();
  const entriesCount = entries.length
  const time = new Date();
  console.log(time);
  res.send(
    `
    <h1>Phonebook has info for ${entriesCount} people</h1>
    <p>${time}</p>
    `,
  );
});


// 3.3: Phonebook backend step 3
// Implement the functionality for displaying the information for a single phonebook entry. The url for getting the data for a person with the id 5 should be http://localhost:3001/api/persons/5

// If an entry for the given id is not found, the server has to respond with the appropriate status code.

app.get("/api/persons/:id", async (req, res) => {
  const id = req.params.id
  console.log(id)
  const phoneBook = await getPhonebookByID(id)
  console.log(phoneBook)
  if (!phoneBook) return res.status(404).send({ error: "person does not exist" })

  res.json(phoneBook)

})


{/*
  3.4: Phonebook backend step 4
Implement functionality that makes it possible to delete a single phonebook entry by making an HTTP DELETE request to the unique URL of that phonebook entry.

Test that your functionality works with either Postman or the Visual Studio Code REST client. */}

app.delete("/api/persons/:id", async (req, res) => {
  const id = req.params.id
  // console.log(id)
  // const isExist = phonebook.find(e => e.id === id)
  // console.log("isExist", isExist)
  // if (!isExist) return res.status(404).end()
  phonebook = phonebooks.filter(e => e.id !== id)
  console.log("phonebook", phonebook)

  res.status(204).end()

})


{/**3.5: Phonebook backend step 5
Expand the backend so that new phonebook entries can be added by making HTTP POST requests to the address http://localhost:3001/api/persons.

Generate a new id for the phonebook entry with the Math.random function. Use a big enough range for your random values so that the likelihood of creating duplicate ids is small. */}

{/*3.6: Phonebook backend step 6
Implement error handling for creating new entries. The request is not allowed to succeed, if:

The name or number is missing
The name already exists in the phonebook
Respond to requests like these with the appropriate status code, and also send back information that explains the reason for the error, e.g.:

{ error: 'name must be unique' }*/}


app.post("/api/persons", async (req, res) => {
  // const id = Math.random().toString(36).substr(2, 9);
  const { name, number } = req.body
  const missing = [];

  if (!name) missing.push("name");
  if (!number) missing.push("number");

  if (missing.length > 0) {
    return res.status(400).json({
      error: `missing value(s): ${missing.join(", ")}`
    });
  }
  // Check for duplicate name
  // if (await phonebooks().some(p => p.name === name)) {
  //   return res.status(400).json({
  //     error: "name must be unique"
  //   });
  // }
  // const newPhoneBook = {
  //   id,
  //   name,
  //   number
  // }

  const created = await createPhonebook(name, number)
  console.log(" created phonebook", created)
  res.json(created)
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () =>
  console.log("app is running on port", PORT)
);

// 