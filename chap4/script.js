// express js is npm package - framework
//manages everything from receiving the request and giving the response
// framework - flow btata h ki kis flow mei work krna h pr individuality humari hogi means hum kya use kr rhe h 
//library - tools 


const express = require('express')
const app = express() // express as a function

//routing
// routes create krna - domain ke bdd ka part sb route hota h 
// ex -  youtube.com/profile --> here "/profile" is route


// app.get(route, requestHandler){} // here requestHandler is a middleware


//one way of writting middlewares
app.use(function (req,res,next) {  //url se phle ye chlega
    console.log('middleware chala');
    next();//request ko aage forward kr deta h
    
})

//second way of writiing middleware


app.get('/',function(req,res){    
    res.send('Champion mera anuj')
})

app.get('/profile',function(req,res){    
    res.send('Champion mere coachhh')
})

app.listen(3000)

// install nodemon -g // taki hume server brr brr nh start krna pade
//nodemon filepath

//middleware - routes ke phle lgta h middleware - agr hum koi kaam route se phle krwana chahte h tb hum use krte h middleware
// jb bhi server request accept krta h whn se route ke beech phchne tk agr aapp us request ko beech mei rokte ho and kch perform krte ho toh ye element middleware khlata h


//error handling
//error chlane ke liye
app.get('/madhvi',function(req,res,next){
    return next(new Error("something went wrong")) // show on console
})
app.use((err,req,res,next)=>{ // yehh sse last mei lgate h 
    console.log(err.stack);
    res.status(500).send('Something broke!') // show on browser
    
})




