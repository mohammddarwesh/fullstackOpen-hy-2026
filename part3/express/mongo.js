const mongoose = require('mongoose')

mongoose.set('strictQuery', false)

const arLength = process.argv.length

if (arLength < 3) {
  console.log('give password as argument')
  process.exit(1)
}

const password = process.argv[2]

const MONGODB_URI = `mongodb+srv://coloneleagel_db_user:${password}@cluster0.mk8osmo.mongodb.net/phonebook?retryWrites=true&w=majority&appName=Cluster0`

const phonebookSchema = new mongoose.Schema({
  name: String,
  number: String,
})

const Phonebook = mongoose.model('Phonebook', phonebookSchema)

const createPhonebook = async (name, number) => {
  const phonebook = new Phonebook({
    name,
    number,
  })

  await phonebook.save()
  console.log(`added ${name} number ${number} to phonebook`)
}

const getPhonebook = async () => {
  const phonebooks = await Phonebook.find({})
  console.log('phonebook:')
  phonebooks.forEach((entry) => {
    console.log(`${entry.name} ${entry.number}`)
  })
}

;(async () => {
  await mongoose.connect(MONGODB_URI, { family: 4 })

  if (arLength === 5) {
    const name = process.argv[3]
    const number = process.argv[4]
    await createPhonebook(name, number)
  } else {
    await getPhonebook()
  }

  await mongoose.connection.close()
})().catch(async (error) => {
  console.error('Error:', error.message)
  await mongoose.connection.close()
  process.exit(1)
})
