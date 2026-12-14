f=require('fs')
n=f.readdirSync('/input')[0]
f.mkdirSync('/output',{recursive:true})
f.writeFileSync('/output/'+n.slice(0,-2)+'out',(f.readFileSync('/input/'+n)+'').replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))