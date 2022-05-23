var MongoClient = require('mongodb').MongoClient;
var url = "mongodb://docker:mongopw@localhost:10125/";
MongoClient.connect(url, function(err, db) {
  console.log("Connected to Database");
  if (err) throw err;
  var dbo = db.db("fhe");
  var myobj = { name: "Max Muster", address: "Platanenallee 23" };
  dbo.collection("students").insertOne(myobj, function(err, res) {
    if (err) throw err;
    console.log("1 document inserted");
    db.close();
  });
});
