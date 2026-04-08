/*
========================================
MONGOOSE CHEAT SHEET (NodeJS + MongoDB)
========================================
Thư viện: mongoose
Dùng trong: Node.js + Express
*/
// populate: tạo đường dẫn với các document với nhau. Nó có liên kết 1 document, nhiều document, các đối tượng (object) đơn giản, các đối tượng lồng nhau hoặc là trả tất cả các đối tượng trong 1 lần truy vấn.

1. req.params (Route Parameters)
Khái niệm: Là dữ liệu được gắn trực tiếp vào đường dẫn URL dưới dạng các biến số.
Mục đích: Thường được dùng để định danh một tài nguyên cụ thể (như lấy thông tin của một user, xóa một bài viết dựa vào ID).

Định dạng URL: https://yourdomain.com/users/123 (Ở đây 123 là một param).

Cách nhận trong Express: Bạn phải định nghĩa tên param trong route bằng dấu hai chấm :.

Cách dùng:

JavaScript
// Định nghĩa route có chứa param ':id'
app.get('/users/:id', (req, res) => {
    // Client gọi: GET /users/123
    const userId = req.params.id; 
    
    console.log(userId); // Kết quả: "123"
    res.send(`Đang lấy thông tin của user có ID là: ${userId}`);
});
2. req.query (Query Strings)
Khái niệm: Là dữ liệu được đính kèm ở cuối URL, bắt đầu bằng dấu chấm hỏi ? và các cặp key-value được nối với nhau bằng dấu &.
Mục đích: Thường được dùng để lọc (filter), tìm kiếm (search), sắp xếp (sort) hoặc phân trang (pagination) trên một tập hợp dữ liệu.

Định dạng URL: https://yourdomain.com/users?role=admin&age=25

Cách nhận trong Express: Không cần định nghĩa trước trong route. Express tự động parse chuỗi sau dấu ? thành một object.

Cách dùng:

JavaScript
// Route lấy danh sách users chung chung
app.get('/users', (req, res) => {
    // Client gọi: GET /users?role=admin&age=25
    const role = req.query.role; // "admin"
    const age = req.query.age;   // "25"
    
    res.send(`Lấy danh sách user với role: ${role} và tuổi: ${age}`);
});
3. req.body (Request Body)
Khái niệm: Là dữ liệu được gửi kèm bên trong "thân" (body) của HTTP Request. Nó không hiển thị trên URL.
Mục đích: Dùng để gửi dữ liệu lớn, phức tạp (như object, mảng, file) hoặc dữ liệu nhạy cảm (password, thông tin thẻ). Thường đi kèm với các method POST, PUT, PATCH (khi bạn muốn tạo mới hoặc cập nhật dữ liệu).

Định dạng: Thường là JSON, Form Data, hoặc XML.

Cách nhận trong Express: Express không tự đọc được body. Bạn BẮT BUỘC phải dùng middleware (như express.json()) để parse dữ liệu trước khi route chạy.

Cách dùng:

JavaScript
// Cấu hình middleware để đọc được JSON body
app.use(express.json()); 

app.post('/users', (req, res) => {
    // Client gửi request POST với body là JSON: { "username": "teo", "password": "123" }
    const username = req.body.username;
    const password = req.body.password;
    
    // Lưu vào database...
    res.send(`Đã tạo user ${username} thành công!`);
});


// =====================
// CREATE (Tạo dữ liệu)
// =====================

// save() - lưu document mới
const user = new User({ name: "A", age: 20 });
await user.save();

// create() - tạo nhanh
await User.create({
  name: "B",
  age: 25
});

// insertMany() - thêm nhiều document
await User.insertMany([
  { name: "C", age: 30 },
  { name: "D", age: 35 }
]);


// =====================
// READ (Lấy dữ liệu)
// =====================

// find() - lấy tất cả
const users = await User.find();

// findOne() - lấy 1 document
const user = await User.findOne({ name: "A" });

// findById() - tìm theo _id
const user = await User.findById("65fa123456");

// countDocuments() - đếm số lượng
const count = await User.countDocuments();

// exists() - kiểm tra tồn tại
const exists = await User.exists({ name: "A" });


// =====================
// UPDATE (Cập nhật)
// =====================

// updateOne() - update 1 record
await User.updateOne(
  { name: "A" },
  { age: 28 }
);

// updateMany() - update nhiều record
await User.updateMany(
  { age: 20 },
  { status: "active" }
);

// findByIdAndUpdate()
await User.findByIdAndUpdate(
  "65fa123456",
  { age: 40 },
  { new: true }
);

// findOneAndUpdate()
await User.findOneAndUpdate(
  { name: "A" },
  { age: 50 }
);


// =====================
// DELETE (Xóa)
// =====================

// deleteOne()
await User.deleteOne({ name: "A" });

// deleteMany()
await User.deleteMany({ age: 10 });

// findByIdAndDelete()
await User.findByIdAndDelete("65fa123456");

// findOneAndDelete()
await User.findOneAndDelete({ name: "A" });


// =====================
// QUERY NÂNG CAO
// =====================

// sort() - sắp xếp
await User.find().sort({ age: -1 });

// limit() - giới hạn số record
await User.find().limit(10);

// skip() - bỏ qua record (pagination)
await User.find().skip(10);

// select() - chọn field
await User.find().select("name age");

// populate() - join collection
await Post.find().populate("user_id");

// lean() - trả object thuần
await User.find().lean();


// =====================
// VÍ DỤ CONTROLLER API
// =====================

// GET ALL
export const getUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};


// CREATE
export const createUser = async (req, res) => {
  const newUser = new User(req.body);
  const saved = await newUser.save();
  res.json(saved);
};


// UPDATE
export const updateUser = async (req, res) => {
  const updated = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};


// DELETE
export const deleteUser = async (req, res) => {
  await User.deleteOne({ _id: req.params.id });
  res.json({ message: "Deleted" });
};

save()
create()

find()
findOne()
findById()

findByIdAndUpdate()

deleteOne()
deleteMany()