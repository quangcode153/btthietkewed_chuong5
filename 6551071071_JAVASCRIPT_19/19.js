let tienGoc=parseFloat(prompt("nhap so tien goc ban muon gui ngan hang(nghin dong):"));
let laiSuat=parseFloat(prompt("nhap lai suat hang nam(%):"));
let n=parseInt(prompt("nhap so nam ban gui tien vao ngan hang"));
let loi=(tienGoc/100*laiSuat)*n;
alert(`voi tien goc ban dau ${tienGoc} va lai suat ${laiSuat} thi loi sau ${n} nam la:${loi} nghin dong`);
