// array : [1,2,3,4,5,"hey",true,{},[]];

var arr = [1,2,3,4];
arr.forEach(function(val){
    console.log(val+" hello")
})

var ans = arr.map(function(val){
    return val+12;
})


console.log(ans);

ans.forEach(function(val){
    console.log(val);
    
})

var newarr = arr.filter(function(val){
    if(val > 3){return true;}
    else return false;
})
console.log(newarr);


//return first ocuuring if found the val it will break
var ans = arr.find(function(val){
    if(val===7) return val;
})

console.log(ans);

//arr.indexOf(12) return -1 because it doesn't exist this function can work on console

var obj  = {
    name:"hskj",
    age:46
}
console.log(obj['name']);
console.log(obj.name);

//for not change the value we can freez
Object.freeze(obj)

// var blob = await fetch(`https://randomuser.me/api/`);
// var res= await blob.json();
// console.log(res);

//jo bhi code async nature ka ho usee sidestack mei bhej do auro jo bhi sync ka ho usee chlao , jb bhi mai stack khali ho jaye mtlb sync khtm ho jaye check karo async cmplt hua h ya nhi if ho gya usee main stack mei lao aur chla do

async function abcd(){
    var blob = await fetch(`https://randomuser.me/api/`)
    var res = await blob.json();
    console.log(res);
    
    console.log(res.results[0]);
    console.log(res.results[0].name);
    
}
abcd();