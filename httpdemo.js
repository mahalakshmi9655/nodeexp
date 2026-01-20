var http=require("http")
console.log("module ok")
http.createServer((req,res)=>{
    res.end("Welcome to http server")
}).listen(9655)
console.log("port listening..9655")
