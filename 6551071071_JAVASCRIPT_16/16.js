let HinhTru={
    radius:10,
    height:15
}
const pi=3.14;
let v=pi*HinhTru.radius**2*HinhTru.height;
alert(`thong tin hinh tru la
    r:${HinhTru.radius}cm
    chieu cao:${HinhTru.height}cm
    the tinh hinh tru sau la:${v}cm^3
    `);
HinhTru.height=30;
let Stp=2*pi*HinhTru.radius*(HinhTru.radius+HinhTru.height);
alert(`dien tich toan phan cua hinh tru sau khi thay doi chieu tu 15->30 la:${Stp}`);