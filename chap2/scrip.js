//node.js is not a programming lang , not a technology , not a framework , not a library , not software 
// it is javascript runtime environment
// steps  - > node init ; node scrip.js
// const fs = require('fs');
// fs.writeFile("heyy.txt","ydyhjdssd",function(err){  //create file and write the data
//     if(err) console.error(err);
//     else console.log("done");
    
// })


// fs.appendFile("heyy.txt","hi Iam Madhvi",function(err){ // likhe hue mei aage add kariye
//     if(err) console.error(err);
//     else console.log("done");
    
// })

// fs.rename("heyy.txt","hello.txt",function(err){
//     if(err) console.error(err);
//     else console.log("done");
    
    
// })


// fs.copyFile("hello.txt","./copy/copy.txt",function(err){
//     if(err) console.error(err.message);
//     else console.log("done");
    
    
// })

// fs.unlink("hello.txt",function(err){ // for removing the file
//     if(err) console.error(err.message);
//     else console.log("done");
    
    
// })

// fs.rmdir("./copy",{recursive:true},function(err){
//     if(err) console.error(err);
//     else console.log("removed");
    
    
// }) // we can remove blank folder bydefault instead of using rmdir we can use rm

//read , creation


//http and https 
//protocol - > rules 
//internet pe kch bhi krne ke liye rules bnaye gye h unke dwara jinhone internet bnaya h , ab un rules ko follow krna zaruri h aur wo rules follow ho isiliye wo os mei preinstalled aate h 
// http - protocol -  this is a protocol jisko follo krwe bina aap internet pe nh kch bhej skte ho nah kch mnga skte ho


const http = require('http');
const server = http.createServer(function(req,res){
    res.send("hello world");
})
server.listen(3000);