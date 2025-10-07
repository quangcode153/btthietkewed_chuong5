let a=parseInt(prompt("nhap so nhi phan ban muon doi sang thap phan"));
let n=0;
let test=a;
while(test>0){
    n++;
    test=Math.floor(test/10);
}
let i=0;
test=a;
let thapPhan=0;
while(test>0){
    if(test%10===1) thapPhan+=2**i;
    i++;
    test=Math.floor(test/10);
}
console.log(`vay so nhi phan ${a} chuyen qua thap phan la: ${thapPhan}`);