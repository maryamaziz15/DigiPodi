//traversal used for searching,sorting,filtering in arrays
const num=[5,8,7,2,1,6];

for(let i=0; i<num.length; i++){
    console.log(num[i]);
}
console.log("----------for of loop----------");

for(let n of num){
    console.log(n);
}

console.log("----------")
num.forEach((b,i,j) => {
    console.log(b, i, j);
})

console.log("---------------")

//for even numbr in an array
for (let n of num){
    if(n%2===0){
        console.log(n);
    }
}

for (let n of num){
    console.log(n**2);
}

const prices =[120,3400,500,200,780,700]

for (let p of prices){
    if(p>500){
        console.log(p);
    }
}
console.log("----------")
//apply discount of 5% on all prices
for(let p of prices){
    let dis= p-(p*5/100);
    console.log(dis);
}