var a=require('himu')
a.createserver((req,res)=>{
    res.write("hello server")
    res.end()
}).listen(3000,()=>{
    console,log("server running,open browser")
})                        
