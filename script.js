// Fix cứng 1 danh sách sinh viên
const students = [
  {
    id: 1,
    name: "Nguyen Van A",
    age: 21,
    className: "C001",
  },
  {
    id: 2,
    name: "Nguyen Van B",
    age: 22,
    className: "C002",
  },
  {
    id: 3,
    name: "Le Van Nam",
    age: 23,
    className: "C003",
  },
];
//2 .// Hàm hiển thị danh sách sinh viên
function displayStudents() {
  //Lấy phần tử HTML
  let studentList = document.getElementById("studentList");
  //Clear HTML
  studentList.innerHTML = "";
  //Duyệt mang foreach
  students.forEach(function (student, index) {
    //Tạo tr
    let tr = document.createElement("tr");
    tr.innerHTML = `
    <td class ="col">${student.name}</td>
    <td class ="col">${student.age}</td>
    <td class ="col">${student.className}</td>
    <td class ="action">
    <button class ="btn-edit">Sửa</button>
    <button onclick ="deleteStudent (${index})" class ="btn-delete">Xoá</button>
    </td>
    `;
    // Gán thẻ tr vào trong thẻ tbody
    studentList.appendChild(tr);
  });
}
displayStudents();
function handleCreateStudent() {
  // Lấy phần tử HTML
  let name = document.getElementById("name").value;
  let age = document.getElementById("age").value;
  let className = document.getElementById("className").value;
  //so sánh
  if (name && age && className) {
    // Tạo đối tượng sinh viên mới lấy từ Form
    let newStudent = {
      id: Date.now(),
      name,
      age,
      className,
    };
    // Tiến hành thêm dữ liệu vào mảng
    students.push(newStudent);
    // Render lại dữ liệu mới nhất ra ngoài giao diện
    displayStudents();
    // Clear giá trị trong input
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("className").value = "";
  } else {
    alert("Vui lòng điền đủ dữ liệu");
  }
}
//Hàm xoá
function deleteStudent(index) {
  students.splice(index, 1);
  // Render lại dữ liệu mới nhất ra ngoài giao diện
  displayStudents();
}
// Hàm tìm kiếm sinh viên theo tên
function handleSearchStudent(event) {
  //   Lấy ra giá trị trong input và chuyển đổi về dạng viết hoa
  let newSearch = event.target.value.toLowerCase();
  //   Lấy giá trị từ input để tìm kiếm trong mảng
  let filterStudents = students.filter(function (student) {
    return student.name.toLowerCase().includes(newSearch);
  });
  displayStudents(filterStudents);
}
