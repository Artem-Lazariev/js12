let user = {
    hobby: '',
    premium: true,
}

const { hobby, premium } = user;
user = {
    ...user,
    hobby: 'skydiving',
    premium: false,
    mood: 'happy',
};
for (let key in user){
    console.log(key,":",user[key])
}
function countProps({name,age,city}) {
    return {name,age,city}.length;
}

const user2 = { name: "Ivan", age: 25, city: "Kyiv" };
console.log(countProps(user2));
function findBestEmployee(employees) {
    const { Anna: e1, Ivan: e2, Petro: e3 } = employees;
    const bestSalary = Math.max(e1, e2, e3);

    const [n1, n2, n3] = Object.keys(employees);

    const bestName = [n1, n2, n3][[e1, e2, e3].indexOf(bestSalary)];

    return bestName;
}

const team = {
    Anna: 29,
    Ivan: 35,
    Petro: 18
};

console.log(findBestEmployee(team)); // Ivan
function countTotalSalary(employees) {
    let total = 0;
    const { Anna: e1, Ivan: e2, Petro: e3 } = employees;
    for (const salary of [e1,e2,e3]) {
        total += salary;
    }

    return total;
}
const salaries = {
    Anna: 1000,
    Ivan: 1500,
    Petro: 1200
};

console.log(countTotalSalary(salaries));
function getAllPropValues(arr, prop) {
    const result = [];
    for (const { [prop]: value } of arr) { 
        result.push(value);
    }
    return result;
}


const products = [
    { name: "apple", price: 30 },
    { name: "banana", price: 20 },
    { name: "orange", price: 25 }
];

console.log(getAllPropValues(products, "name"));
function calculateTotalPrice(allProducts, productName) {
    return allProducts
        .filter(({ name }) => name === productName) // деструктуризація в filter
        .reduce((total, { price, quantity }) => total + price * quantity, 0); // деструктуризація в reduce
}


const shop = [
    { name: "apple", price: 30, quantity: 2 },
    { name: "banana", price: 20, quantity: 5 },
    { name: "apple", price: 30, quantity: 3 }
];

console.log(calculateTotalPrice(shop, "apple"));
