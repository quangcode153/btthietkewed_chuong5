function ktrSNT(x){
    if(x<2) return false;
    if(x===2) return true;
    for(let i=2;i*i<=x;i++){
        if(x%i==0) return false;
    }
    return true;
}
function inSNT(n){
      for(let i=2;i<n;i++){
          if(ktrSNT(i)) console.log(i);
      }
}
let a=parseInt(prompt("nhap n:"));
console.log("nhung so nguyen to nho hon n la:");
inSNT(a);