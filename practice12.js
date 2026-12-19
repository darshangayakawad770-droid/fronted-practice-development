// let fact=1
// let n=5
// for(let i=1;i<=n;i++){
//     fact=fact*i;
//     console.log(fact)
// }

// let i=1;
// let n=10;
// let sum=0;
// while(i<=n){
//     sum=sum+i;
//     i++;
// }    
// console.log("sum of n natural num",sum)

// let num=153
// let sum=0
// let rem=0
// let temp=num
// while(num !=0){
//     rem=num%10;
//     sum=sum + rem*rem*rem
//     num=Math.floor(num/10) 

// }
// if(sum==temp){
//     console.log("Armstrong number")

// }
// else{
//     console.log("not Armstrong number")
// }

let n=121
let rev=0
let digit=0
let temp=n
while(num>0){
    digit=n%10;
    rev=rev*10+digit
    n=Math.floor(n/10) 

}
if(temp==rev){
    console.log("palindrome")

}
else{
    console.log("not palindrome")
}