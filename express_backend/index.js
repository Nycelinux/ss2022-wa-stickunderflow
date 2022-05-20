const express = require('express')

/*
* REST Api A
*/

const appRestA = express()
const portRestA = 10121

appRestA.get('/route2', (req, res) => {
	res.send('Alternative zu A')
})

appRestA.use(express.static('static'))

appRestA.get('*', (req, res) => {
	res.send('API A')
})

// appRestA.get('/static', (req,res)=> {
// 	const pathToFile = path.join(__dirname, 'static', 'html', 'static_html.html')
// 	console.log(pathToFile)
// 	res.sendFile(pathToFile)

appRestA.listen(portRestA, () => {
	console.log(`Express Server A laeuft auf localhost an Port ${portRestA}`)
})


/*
* REST Api B
*/

const appRestB = express()
const portRestB = 10122

appRestB.get('/route2', (req, res) => {
	res.send('Alternative zu B')
})

appRestB.use(express.static('static'))

appRestB.get('*', (req, res) => {
	res.send('API B')
})

// appRestB.get('/static', (req,res)=> {
// 	const pathToFile = path.join(__dirname, 'static', 'html', 'static_html.html')
// 	console.log(pathToFile)
// 	res.sendFile(pathToFile)

appRestB.listen(portRestB, () => {
	console.log(`Express Server B laeuft auf localhost an Port ${portRestB}`)
})

/*
* REST Api C
*/

const appRestC = express()
const portRestC = 10123

appRestC.get('/route2', (req, res) => {
	res.send('Alternative zu C')
})

appRestC.use(express.static('static'))

appRestC.get('*', (req, res) => {
	res.send('API C')
})

// appRestC.get('/static', (req,res)=> {
// 	const pathToFile = path.join(__dirname, 'static', 'html', 'static_html.html')
// 	console.log(pathToFile)
// 	res.sendFile(pathToFile)

appRestC.listen(portRestC, () => {
	console.log(`Express Server C laeuft auf localhost an Port ${portRestC}`)
})