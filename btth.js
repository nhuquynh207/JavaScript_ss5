let books = ["Nha Gia Kim", "Dac Nhan Tam", "Tuan Lam Viec 4 Gio"];
let choice;
do {
    choice = +prompt(
            "----------- MENU ------------\n" +
            "1. Hiển thị sách\n" +
            "2. Thêm sách mới\n" +
            "3. Mượn sách\n" +
            "4. Cập nhật sách\n" +
            "5. Sắp xếp\n" +
            "0.Thoát\n"+
            "Vui lòng nhập lựa chọn của bạn (1-5)"
        );

    switch (choice) {
        case 1:
            console.log(`=> Danh sách hiện tại(${books.length} cuốn)`);
            
            for (let i = 0; i < books.length; i++) {
                console.log(`${i+1}. ${books[i]}`);              
            }
            alert("Xem menu trong console")
            break;
        case 2:
            let newBook =prompt("Nhập tên cuốn sách mới:");
            books.push(newBook);
            alert("Đã thêm thành công!");
            break;
        case 3:
            let borrowBook = prompt("Nhập tên sách muốn mượn:");
            let findBook = books.indexOf(borrowBook) ;
            if(findBook !== -1){
                alert("Đã cho mượn sách");
                books.splice(findBook,1);
            }else{
                alert("Không có sách này trong kho")
            }
            break;

        case 4:
            let oldBook = prompt("Nhập tên sách cũ cần sửa");
            let indexBook = books.indexOf(oldBook);
            if (indexBook !== -1) {
                let updateBook = prompt ("Đã tìm thấy cuốn sách,nhập tên mới cho cuốn sách:");
                books[indexBook]=updateBook;
                alert("Cập nhật tên mới thành công");
            } else {
                alert("Sách không tồn tại");
            }
            break;
        case 5:
            let bookSort = books.sort();
            console.log(bookSort);
            
            alert("Đã sắp xếp");
            break;

        case 0:
            alert("Thoát chương trình");
            break;    
        default:
            alert("Số vừa nhập không hợp lệ !!!")
            break;
    }

} while (choice !==0);