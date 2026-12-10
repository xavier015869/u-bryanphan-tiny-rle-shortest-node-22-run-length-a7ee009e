F=require('fs'),d=F.readdirSync('/input')[0]
F.writeFileSync('/output/'+d.slice(0,-3)+'.out',F.readFileSync('/input/'+d,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
