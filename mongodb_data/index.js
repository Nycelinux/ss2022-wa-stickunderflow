var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://docker:mongopw@mongodb:10125";

MongoClient.connect(url, (err, db) => {
    if (err) throw err;
    var dbo = db.db("fhe");
    dbo.createCollection("students", (err, res) => {
        if (err) throw err;
        console.log("Collection created!");
        db.close();
    });
}); 
