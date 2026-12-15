const add=(a,b)=>{
    return a+b;
}

const subtract=(a,b)=>{
    return a-b;
}

<<<<<<< HEAD
const multiply=(a,b)=>{
    return a*b;
=======
const divide=(a,b)=>{
    if(b===0){
        return "Cannot divide by zero";
    }
    return a/b;
>>>>>>> 2f0d2f9 (add index.js and new division feature in new dividion branch)
}

add(5,3);
add(10,15);
subtract(20,5);
multiply(4,6);