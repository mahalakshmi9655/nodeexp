const {MongoClient}=require("mongodb")
const path="mongodb://127.0.0.1:27017"
const dbname="employee"
const colname="details"
try{
    const client=new MongoClient(path)
    client.connect()//connection mongodb and node
    console.log("connection success")
    const inp=[{sno:4,sname:"lakshmi",mark:60,result:"fail"},{sno:5,sname:"niranjana",mark:"90",result:"pass"},{sno:6,sname:"anjalai",mark:88,result:"pass"},]
    const dbset=client.db(dbname).collection(colname).insertMany(inp)
    dbset.then((result)=>{
    console.log("sucessfully inserted",result)

})
}

catch{
    console.log("error!!!!!")
}