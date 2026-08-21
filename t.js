console.log('start');
var t=new Date()
var e=new Date(t);
e.setHours(21);
console.log(`${t}\n${e}`);
const diffInHours = (t - e) / (1000 * 60 * 60); 
console.log(`diffInHours ${diffInHours} ${e.getHours()}`);
console.log('end');