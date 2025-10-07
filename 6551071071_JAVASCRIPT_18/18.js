let n=parseInt(prompt("nhap so n giai thua ban muon tinh:"));
function giaithua(n){
      if(n===0) return 1;
      return n*giaithua(n-1);
}
alert(`giai thua cua n la:${giaithua(n)}`);
