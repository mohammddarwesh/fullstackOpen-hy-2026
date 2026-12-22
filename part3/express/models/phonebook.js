const mongoose = require('mongoose')

// mongoose.set('strict', false)

const url = process.env.MONGODB_URI

console.log("connecting to the DB")

mongoose.connect(url, { family: 4 })
    .then(() => console.log("connected to the db succleffly"))
    .catch(error => console.log('error connecting to MongoDB:', error.message))

const phonebookSchema = mongoose.Schema({
    name: String,
    number: String,
})
phonebookSchema.set('toJSON', {
    transform: (_document, returnedObject) => {
        returnedObject.id = returnedObject._id.toString()
        delete returnedObject._id
        delete returnedObject.__v
    }
})
const phonebook = mongoose.model('phonebook', phonebookSchema)

async function createPhonebook(name, number) {

    const PhoneBook = new phonebook({
        name, number
    })
    const newPhoneBook = await PhoneBook.save()
    console.log(`added ${name} number ${number} to phonebook`)
    return newPhoneBook
}

const getPhonebooks = async () => {
    const phonebooks = await phonebook.find({})
    // console.log('phonebook:', phonebooks)
    return phonebooks
}
async function getPhonebookByID(id) {
    const phonebookByID = await phonebook.findById(id)
    console.log('phonebook:', phonebookByID)
    return phonebookByID
}

module.exports = { phonebook, createPhonebook, getPhonebooks, getPhonebookByID }