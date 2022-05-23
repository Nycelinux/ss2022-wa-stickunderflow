const express = require('express')

/*
* REST Api A
*/

const appRestA = express()
const portRestA = 10121

const result = [
    {
        id: "1",
        title: "title 1",
        text: "lora ipsum",
        userId: "1",
        tags: ["test", "warum"]
    },
    {
        id: "2",
        title: "title 2",
        text: "ipsum lora",
        userId: "3",
        tags: ["hae", "was"]
    }
]

appRestA.get('/v1/posts', (req, res) => {
	res.send(JSON.stringify(result))
})

appRestA.use(express.static('static'))

appRestA.get('*', (req, res) => {
	res.send('API A')
})

appRestA.listen(portRestA, () => {
	console.log(`Express Server A laeuft auf localhost an Port ${portRestA}`)
})


/*
* REST Api B
*/

const appRestB = express()
const portRestB = 10122

const exampleComments = [
    {
        id: "1",
        title: "commenttitle 1",
        text: "warum",
        userId: "3",
        postId: "1",
        upVoteUserIds: [],
        downVoteUserIds: []
    },
    {
        id: "2",
        title: "commenttitle 2",
        text: "warum",
        userId: "2",
        postId: "1",
        upVoteUserIds: [],
        downVoteUserIds: []
    },
    {
        id: "3",
        title: "commenttitle 3",
        text: "warum",
        userId: "1",
        postId: "1",
        upVoteUserIds: [],
        downVoteUserIds: []
    },
    {
        id: "4",
        title: "commenttitle 4",
        text: "warum",
        userId: "2",
        postId: "1",
        upVoteUserIds: [],
        downVoteUserIds: []
    }
]

appRestB.get('/v1/comments', (req, res) => {
	if (req.query.postId) {
		res.send(JSON.stringify(exampleComments));
	} else {
		res.writeHead(400, "no PostId given", {'content-type' : 'text/plain'});
		res.end("Enter postId next Time");
	}
	res.send(JSON.stringify(exampleComments))
})

appRestB.use(express.static('static'))

appRestB.get('*', (req, res) => {
	res.send('API B')
})


appRestB.listen(portRestB, () => {
	console.log(`Express Server B laeuft auf localhost an Port ${portRestB}`)
})

/*
* REST Api C
*/

const appRestC = express()
const portRestC = 10123

appRestC.get('/v1/add', (req, res) => {
	if (!isNaN(req.query.number1) && !isNaN(req.query.number2)) {
		let result = parseInt(req.query.number1) + parseInt(req.query.number2);
		res.send(JSON.stringify({ result: result }));
	} else {
		res.writeHead(400, "Sorry, those arent numbers", {'content-type' : 'text/plain'});
		res.end("Enter numbers next Time");
	}
})

appRestC.use(express.static('static'))

appRestC.get('*', (req, res) => {
	res.send('API C')
})

appRestC.listen(portRestC, () => {
	console.log(`Express Server C laeuft auf localhost an Port ${portRestC}`)
})
