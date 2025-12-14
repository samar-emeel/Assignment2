// const fs = require("node:fs");
// const path = require("node:path")
// const filepath =path.resolve("./big.txt")
// const readStream =fs.createReadStream(filepath,{encoding:"utf-8"})
// readStream.on('data',(chunk)=>{
//     console.log("===================");
//     console.log({chunk})
//     console.log("=========================");
// })


readStream.on("end",()=>{
    console.log("===================");
    console.log({message:"end"});
    readStream.read()
    console.log("===================");
})
readStream.on("error",()=>{
    console.log("===================");
    console.log({message:"error"});
    readStream.read()
    console.log("===================");})



// const fs = require("node:fs");
// const path = require("node:path")
// const filepath =path.resolve("./source.txt")
// const destfile = path.resolve("./dest.txt")
// const readStream =fs.createReadStream(filepath,{encoding:"utf-8"})
// const writeStream = fs.createWriteStream(destpath)
// readStream.on('data',(chunk)=>{
//     console.log("===================");
//     console.log({chunk})
//     writeStream.write(chunk)
//     console.log("=========================");
// })


// consr{createGzip}= require("node:zlib")
// const fs = require("node:fs");
// const path = require("node:path");
//     const { createGzip } = require("node:zlib");
// const filepath =path.resolve("./data.txt")
// const destZIPpath= path.resolve("./dest.txt.gz")
// const zip = createGzip()
// const readStream =fs.createReadStream(filepath,{encoding:"utf-8"})
// const writeStream = fs.createWriteStream(destpath)
// const writeZip = fs.createWriteStream(destZIPpath)
// readStream.pipe(zip).pipe(writeZipStream)
// readStream.on('data',(chunk)=>{
//     console.log("===================");
//     console.log({chunk})
//     writeStream.write(chunk)
//     console.log("=========================");
// })

    




const fs=require("node:fs")
const http =require ("node:http")
let port=3000;
const server=http.createServer((req,res)=>{
 const {url,method}=req;
console.log({method,url});
if (email Exists&& method==="POST") {
    res.writeHead(200,('content-type:application/json'))
    res.write(JSON.stringify({message:"Email is already exists"}))
    res.end();}
})
        
    async function handlePatchUser(req, res, userId) {
    const updateFields = await getRequestBody(req);
    const users = await readUsers();
    
    if (!users[userId]) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ "message": "User ID not found." })); 
    }
    await writeUsers(users);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ "message": "User updated successfully." })); 
}
async function handleDeleteUser(req, res, userId) {
    const users = await readUsers();
    
    if (!users[userId]) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ "message": "User ID not found." }));
    }
    delete users[userId]; 
    
    await writeUsers(users);

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ "message": "User deleted successfully." }))}; 


    async function handleGetUsers(req, res) {
    const users = await readUsers();
    const userArray = Object.values(users)

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(userArray));
}


async function handleGetUserById(req, res, userId) {
    const users = await readUsers();
    const user = users[userId];
    
    if (!user) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        return res.end(JSON.stringify({ "message": "User not found." })); 
    }
    
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(user)); 
}




        readStrean.on('data',(chunk)=>{
            res.write(chunk)
        })
        readStrean.on('end',()=>{
            res.end()
})
server.listen(port,( ) =>{
    console.log('Server is running on port ::: ${port}');
    
})
server.on("error",(error)=>{
    console.log({error});
    if (error.code==="EADDRINUSE") {
       ++port; 
       server.listen(port,( ) =>{
    console.log('Server is running on port ::: ${port}');
       })
    }
       else{
        server.close()
        
       }
    










