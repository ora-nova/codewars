function getLengthOfMissingArray(arrayOfArrays) {
    let Length=[];
    let num=0
for(let arr of arrayOfArrays){

Length.push(arr.length)
}
Length.sort((a,b)=>a-b)

for(let i=0; i<Length.length-1;i++){
    if(Length[i+1]!==Length[i]+1){
num=Length[i]+1;
    }
}
return num;
}
console.log(getLengthOfMissingArray([ [ 5, 2, 9 ], [ 4, 5, 1, 1 ], [ 1 ], [ 5, 6, 7, 8, 9 ]] ))
