const express = require('express')

const app = express()
const port = 8080

app.get('/route2', (req, res) => {
	res.send('Alternative')
})

app.use(express.static('static'))

app.get('*', (req, res) => {
	res.send('FHE Express Tutorial')
})

// app.get('/static', (req,res)=> {
// 	const pathToFile = path.join(__dirname, 'static', 'html', 'static_html.html')
// 	console.log(pathToFile)
// 	res.sendFile(pathToFile)

app.listen(port, () => {
	console.log(`Express Server laeuft auf localhost an Port ${port}`)
})
