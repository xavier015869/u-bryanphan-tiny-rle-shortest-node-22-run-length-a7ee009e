f=require('fs'),i=f.readdirSync('/input')[0],s=(f.readFileSync('/input/'+i)+'').split('\n')
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(1,-1).map(x=>x.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n');
