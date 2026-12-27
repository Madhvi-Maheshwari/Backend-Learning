//handle backend process of forms and making sure the daaaa comingg from any frontend library , framework , templating engines , we still handle it at the backend
//hum log kch bhi data frontend browser pr rkh skte h and jb bhi aap kch request backend pe karoge wo frontend pe saved data backend pe chla jayega

//cookie mtlb data jo aapke browser  or frontend pe saved h : a string which is given by server : used for authentication
 

//session  - tum server se connected ho wo jo process h  session h   : login to logout 

const express = require('express')
const app = express() 

/// tumne jo bheja tha plain text  par server ko mila blob which is not directly readable directly ab is cheej ko handle krna padega ki hum us blob ko wps se readable kr sake
app.use(express.json());
app.use(express.urlencoded({ extended: true}))

app.get('/',function(req,res){    
    res.send('Champion mera anuj')
})

app.get('/profile',function(req,res){    
    res.send('Champion mere coachhh')
})

app.listen(3000)
app.get('/madhvi',function(req,res,next){
    return next(new Error("something went wrong")) // show on console
})
app.use((err,req,res,next)=>{ // yehh sse last mei lgate h 
    console.log(err.stack);
    res.status(500).send('Something broke!') // show on browser
    
})


