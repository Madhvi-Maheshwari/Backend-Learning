const express = require('express');
const app = express();
const path = require('path')

// npm i cookie-parser
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname, 'public')))   // sarii static files ko dhundhne ke liye public folder mei jana pdega like css javascripts // ayega pura path
// setup ejs as a view engine
app.set('view engine','ejs');


app.get(`/`,function(req,res){
    res.render("index"); // file should be prensent in folder views 
    
})



// EJS -> like html but different : npm i ejs


// console.log(__dirname+"/public");

//dynamic routing -  hum log kai brr kch routes dekhte h unmei sirf ek hissa change hota h
// - sbse phle browser pr jao  , url likho jo chahiye press enter , ab us url route ko create kriye , response bhejiye kch bhi
// ab usi url ko agr dynamic bnana h toh realise karo konsa part dynamic hai aur uss part ke aage route mei : lga do


app.get('/profile/:username',function(req,res){ 
     // req.params ka mtlb jiska aage : h   
    res.send(`welcome , ${req.params.username}`)
})

app.get('/profile/:username/:age',function(req,res){
    
    res.send(`welcome , ${req.params.username} of age ${req.params.age}`)
})



app.listen(3000, function(){
    console.log("clear proof");
    
});
