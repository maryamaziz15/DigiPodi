const user={
    name: "Myym",
    email: "myym@gmail.com",
    password: "myym123"
}
console.log(user);
console.log(user.name);

user.address = "Lucknow";
console.log(user);

user.password= "myym456";
console.log(user);

console.log(Object.keys(user));
console.log(Object.values(user));

const smartphone={
    brand: "Apple",
    model: "Iphone 17",
    price: 120000,
    colors:['cosmic orange','white','blue']
};
console.log(smartphone.model);
console.log(smartphone.colors[0]);

smartphone.colors.push('green');
console.log(smartphone.colors);

//replace white with gray
smartphone.colors[1] = 'gray';
console.log(smartphone.colors);


const phonelist=[
    {
        brand: 'Apple',
        model: 'Iphone 17',
        price: 120000,
        colors: ['cosmic orange', 'white', 'blue']
    },
    {
        brand: 'Vivo',
        model: 't5',
        price: 35000,
        colors: ['black', 'off white']
    },
    {
        brand: 'Samsung',
        model: 's25',
        price: 150000,
        colors: ['black', 'gray', 'white']
    },
    {
        brand: 'Nothing',
        model: '3A',
        price: 30000,
        colors: ['black', 'white']
    },
    {
        brand: 'Google',
        model: 'Pixel 6',
        price: 60000,
        colors: ['red', 'white']
    },
];

console.log(phonelist.length);
console.log(phonelist[1].price);

//lst clr of lst phn
console.log(phonelist.at(-1).colors.at(-1));
