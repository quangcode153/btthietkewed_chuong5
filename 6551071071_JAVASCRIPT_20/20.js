let now = new Date();
let gio=now.getHours();
let phut=now.getMinutes();
let giay=now.getSeconds();
let ngay=now.getDate();
let thang=now.getMonth()+1;
let nam=now.getFullYear();
alert(`ngày: ${ngay}/${thang}/${nam} giờ: ${gio}:${phut}:${giay}`);

