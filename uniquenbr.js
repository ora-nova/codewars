function findUnique(numbers) {
let obj={};
    let num=0;
    for (let num of numbers){
if(obj[num]){
  obj[num]++;
}else{
    obj[num]=1;
}
    }

    for (let nm in obj){
        if(obj[nm]===1){
            num=Number(nm);
        }
    }
 return num;
}
console.log(findUnique([ 3, 5, 5, 4, 4, 3, 2, 2, 9 ]))
console.log(findUnique([ 2, 2, 5, 5, 4, 3, 3, 1, 1 ]))
console.log(findUnique([ 1, 4, 4, 5, 5, 3, 3, 2, 2 ]))