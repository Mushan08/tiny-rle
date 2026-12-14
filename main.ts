d=require('fs'),e=d.readdirSync('/input')[0],
d.writeFileSync('/output/'+e.replace(/in$/,'out'),(d.readFileSync('/input/'+e)+'').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
