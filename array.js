// Cú pháp khai báo mảng
const numbers =[1,2,3,4,5,6];
console.log("Numbers:",numbers);

//Các thông tin cơ bản của mảng
//Cách lấy độ dài của mảng
console.log("Độ dài của mảng:",numbers.length);

//2.Indexx bắt đầu ở vị trí 0 và kết thúc ở vị trí:dộ dài mảng -1

//3.Cách truy xuất phaant tử trong mảng
console.log("Phần tử đầu tiên của mảng:",numbers[0]);

//4.Duyệt mảng
for (let i = 0; i < numbers.length; i++) {
    // i đại diện cho chỉ số của phần tử trong mảng
    // Giá trị của phần tử
    console.log("number:",numbers[i]);
    
}

// Các thao tác làm việc với mảng (CRUD)
//5.C:create (thêm phần tử vào mảng)
//5.1 .Thêm phần tử vào cuối mảng
numbers.push(7,8,9,10);
console.log("numbers sau khi push:",numbers);

//5.2 Thêm phần tử vào mảng
numbers.unshift(-1,0);
console.log("numbers sau khi unshirf: ",numbers);

//5.3. Chèn phần tử vào một vị trí chỉ định
numbers.splice(1,0,100);
console.log("Mang sau khi splice:",numbers);

// 6. R:read (duyêt mảng)

//7. U:update(cập nhật phần tử trong mảng)
numbers[1]= 200;
console.log("number sau khi cập nhật:",numbers);

// 8. Xóa phần tử trong mảng

// 8.1 Xóa phần tử ở đầu mảng
const firstNumberDelete = numbers.shift();
console.log("Phần tử vừa xóa là:",firstNumberDelete);

console.log("number sau khi shift:",numbers);

// 8.2. Xóa phân tử ở cuối mảng
const endNumberDelete = numbers.pop();
console.log("Phần tử vừa xóa là:",endNumberDelete);
console.log("numbers sau khi pop:",numbers);

// 8.3. Xóa phần tử ở vị trí chỉ định
numbers.splice(1,3);
console.log("numbers sau khi xóa tại ví trí 1:",numbers);

//9:Tìm kiếm phần tử
const resultSearch = numbers.includes(6);
console.log("resultSearch:",resultSearch);


// 10.Nối mảng
const firstArray = [1,2,3,4,5];
const secondArray = [6,7,8,9,10];
const thirdArrray =firstArray.concat(secondArray);
console.log("Mảng sau khi nối:",thirdArrray);

//Chuyển đổi từ chuỗi thành mảng
const fullName = "Nguyễn Văn Nam Khánh An Tâm";

const fullNameArray= fullName.split(" ");

console.log("Chuỗi sau khi chuyển đổi thành mảng:",fullNameArray.length -1);

//Chuyển đổi từ mảng sang chuỗi
const str = ["H","e","l","l","o"];
console.log(str.join(""));
