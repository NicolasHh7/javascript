const num = [1,2,3,4,5,6]
const mult = num.map(function(number) {
    return number * 2;
});
console.log(mult)

const ages = [10,15,5,18,40,2]
const evenAges = ages.filter(function(age) {
    return age % 2 === 0;
});
console.log(evenAges)

const sumOfAges = ages.reduce(function(age, ac){
    return ac = ac + age;
}, 0);

console.log(sumOfAges)