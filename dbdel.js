const {MongoClient}=require("mongodb")
const path="mongodb://127.0.0.1:27017"
const dbname="employee"
const colname="details"
try{
    const client=new MongoClient(path)
    client.connect()//connection mongodb and node
    console.log("connection success")
    //const inp={sno:2}
    //const dataset=client.db(dbname).collection(colname).deleteOne(inp)
    //dataset.then((result)=>{
       // console.log("sucessfully deleted",result)
       const inp={mark:{$lt:80}}
       const dataset=client.db(dbname).collection(colname).deleteMany(inp)
       dataset.then((result)=>{
        console.log("sucessfully deleted",result)

       })
    
}
catch{
    console.log("error")
}