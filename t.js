console.log('start');
var t=new Date()
var e=new Date(t);
e.setHours(21);
console.log(`${t}\n${e}`);
const diffInHours = (t - e) / (1000 * 60 * 60); 
console.log(`diffInHours ${diffInHours} ${e.getHours()}`);
console.log('end');
const originalDate = new Date();
const twelveHoursBefore = new Date(originalDate.getTime() - (20 * 60 * 60 * 1000));

console.log(originalDate);
console.log(twelveHoursBefore);


let rollingDate = new Date(); 

// Step 1: Update the variable (Do not wrap this in console.log!)
rollingDate.setHours(rollingDate.getHours() - 12); 

// Step 2: Use the updated variable
console.log(rollingDate.toString()); 
