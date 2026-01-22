const express=require('express');
app=express();
// function validage(age)
// { 
//  if(age>=14)
//  {
//     return true ;
//  }
//  else 
//  {
//     return false ;
//  }
// } using the conditonal statement we can use the middle ware
function valid(req,res,next )
{
    const age=req.query.age;
    if(age>=14)
    {
        next();
    }
    else{
        res.json({
            msg:"you are not allowed to ride"
        })
    }
}
app.use(valid);
app.get('/ride1',function (req,res){
    res.json({
        msg:"you have riden ride 1"
    })
})
app.get('ride2',function (req,res){
    res.json({
        msg:"you have riden ride 2"
    })
})
app.listen(3000);

console.log("server is running on port 3000");
