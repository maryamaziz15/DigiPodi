const num=[6,4,7,9,2,0,1]

const evenNum=num.filter((n) => {
    return n%2===0; 
});
console.log(evenNum);

//filter no  greater than 5
const grtrNum=num.filter((n) =>{
    return n>5;
});
console.log(grtrNum);

const sqr=num.map((n) =>{
    return n**2;        
});
console.log(sqr);

const prices =[230,550,670,800,310,1200]
const gst=prices.map((p) =>{
    return p+(p*0.18);
});
console.log(gst);