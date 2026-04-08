<!-- // ================================
// 1️⃣ Comparison Operators (So sánh)
// ================================
{ $arrayElemAt: [ <mảng>, <vị trí> ] }

// $eq – bằng
{ status: { $eq: "pending" } }   // Lấy task có status = "pending"

// $ne – khác
{ status: { $ne: "completed" } } // Lấy task chưa hoàn thành

// $gt – lớn hơn
{ score: { $gt: 5 } }            // score > 5

// $gte – lớn hơn hoặc bằng
{ score: { $gte: 5 } }           // score >= 5

// $lt – nhỏ hơn
{ score: { $lt: 10 } }           // score < 10

// $lte – nhỏ hơn hoặc bằng
{ score: { $lte: 10 } }          // score <= 10

// ================================
// 2️⃣ Logical Operators (Logic)
// ================================

// $and – tất cả điều kiện đúng
{ $and: [ { status: "pending" }, { priority: "high" } ] }

// $or – chỉ cần 1 điều kiện đúng
{ $or: [ { status: "pending" }, { priority: "high" } ] }

// $not – phủ định điều kiện
{ status: { $not: { $eq: "completed" } } }

// $nor – tất cả điều kiện đều sai
{ $nor: [ { status: "completed" }, { priority: "low" } ] }

// ================================
// 3️⃣ Array Operators (Mảng)
// ================================

// $in – nằm trong danh sách
{ status: { $in: ["pending", "in-progress"] } }

// $nin – không nằm trong danh sách
{ status: { $nin: ["completed"] } }

// $all – mảng phải chứa tất cả phần tử
{ tags: { $all: ["node", "js"] } }

// $size – số phần tử trong mảng
{ tags: { $size: 2 } }

// ================================
// 4️⃣ Element Operators (Kiểm tra field)
// ================================

// $exists – kiểm tra field có tồn tại hay không
{ dueDate: { $exists: true } }

// $type – kiểm tra kiểu dữ liệu
{ dueDate: { $type: "date" } }

// ================================
// 5️⃣ Evaluation Operators (Tìm kiếm)
// ================================

// $regex – tìm chuỗi theo pattern
{ title: { $regex: "report" } }

// $options – thêm tùy chọn cho regex (i = không phân biệt hoa thường)
{ title: { $regex: "report", $options: "i" } }

// $text – tìm kiếm full-text (cần tạo index trước)
{ $text: { $search: "report" } }

// $expr – so sánh giữa các field trong document
{ $expr: { $gt: ["$score", "$minScore"] } }

// ================================
// 6️⃣ Update Operators (Cập nhật)
// ================================

// $set – gán giá trị mới cho field
{ $set: { status: "completed" } }

// $inc – tăng giá trị số
{ $inc: { count: 1 } }

// $push – thêm phần tử vào mảng
{ $push: { tags: "new" } }

// $pull – xoá phần tử khỏi mảng
{ $pull: { tags: "old" } }

// ================================
// 7️⃣ Aggregation Pipeline (QUAN TRỌNG)
// ================================

// $match – lọc dữ liệu giống như find()
{ $match: { status: "pending" } }

// $group – gom nhóm theo field và tính toán
{ 
  $group: { 
    _id: "$status", 
    total: { $sum: 1 } 
  } 
}

// $sort – sắp xếp dữ liệu (1: tăng, -1: giảm)
{ $sort: { total: -1 } }

// $limit – giới hạn số lượng kết quả
{ $limit: 3 }

// $project – chọn field và tạo field mới
{
  $project: {
    total: 1,
    completed: 1,
    rate: { $multiply: [ { $divide: ["$completed", "$total"] }, 100 ] }
  }
}

// $addFields – thêm field mới nhưng giữ nguyên dữ liệu cũ
{
  $addFields: {
    rate: { $multiply: [ { $divide: ["$completed", "$total"] }, 100 ] }
  }
}

// $unwind – tách mỗi phần tử trong mảng thành 1 document riêng
{ $unwind: "$tags" }

// $lookup – join với collection khác (thay cho populate)
{
  $lookup: {
    from: "categories",
    localField: "category",
    foreignField: "_id",
    as: "categoryInfo"
  }
}

// ================================
// 8️⃣ Toán tử tính toán (IMPORTANT)
// ================================

// $sum – tính tổng hoặc đếm (khi dùng = 1)
{ $sum: 1 }

// $cond – câu lệnh if-else trong MongoDB
{
  $cond: [
    { $eq: ["$status", "completed"] },
    1,
    0
  ]
}

// $divide – phép chia
{ $divide: [10, 2] } // = 5

// $multiply – phép nhân
{ $multiply: [5, 10] } // = 50

// $round – làm tròn số
{ $round: [2.3456, 2] } // = 2.35

// $subtract – phép trừ
{ $subtract: [10, 3] } // = 7

// $add – cộng
{ $add: [5, 3] } // = 8

// ================================
// 9️⃣ Ví dụ tổng hợp
// ================================

db.tasks.aggregate([
  { $match: { status: { $ne: "deleted" } } },

  {
    $group: {
      _id: "$user",
      total: { $sum: 1 },
      completed: {
        $sum: {
          $cond: [
            { $eq: ["$status", "completed"] },
            1,
            0
          ]
        }
      }
    }
  },

  {
    $project: {
      total: 1,
      completed: 1,
      rate: {
        $multiply: [
          { $divide: ["$completed", "$total"] },
          100
        ]
      }
    }
  },

  { $sort: { rate: -1 } },
  { $limit: 5 }
]) -->

<!-- {
  $lookup: {
    from: "categories",           // 1. Kết nối tới bảng nào?
    localField: "category",       // 2. Tên trường chứa ID ở bảng hiện tại (Task)
    foreignField: "_id",          // 3. Tên trường ID ở bảng đích (Category)
    as: "category_detail"         // 4. Đặt tên cho mảng kết quả trả về
  }
} -->

<!-- // loc -->
<!-- { 
  $match: { 
    status: "completed", 
    priority: "high" 
  } 
} -->

<!-- 1. Ý nghĩa của $project
Bạn dùng $project khi muốn:

Chỉ lấy một vài trường (ví dụ: chỉ lấy title và status).

Ẩn trường _id (mặc định nó luôn hiện).

Đổi tên trường (ví dụ: đổi fullName thành name).

Tính toán hoặc xử lý dữ liệu (ví dụ: tính tổng = giá * số lượng).

2. Cách dùng cơ bản (Bật/Tắt trường)
Trong $project:

1: Hiển thị trường đó.

0: Ẩn trường đó.

Ví dụ: Bạn chỉ muốn lấy Tiêu đề và Trạng thái, ẩn ID.

JavaScript
{
  $project: {
    _id: 0,      // 0 là ẩn đi
    title: 1,    // 1 là hiện ra
    status: 1
  }
}
3. Cách dùng nâng cao (Xử lý dữ liệu)
Đây là lúc $project trở nên cực kỳ mạnh mẽ.

a. Đổi tên trường
Bạn muốn lấy giá trị của username nhưng hiển thị dưới cái tên là nguoi_dung.

JavaScript
{
  $project: {
    nguoi_dung: "$username", // Dùng dấu $ để lấy giá trị của trường đó
    title: 1
  }
}
b. Tạo trường mới từ tính toán
Giả sử bạn có price và quantity, bạn muốn tạo trường total.

JavaScript
{
  $project: {
    item: 1,
    total: { $multiply: ["$price", "$quantity"] } // Nhân giá với số lượng
  }
}
c. Xử lý mảng (Rất hay dùng với $lookup)
Như ở câu #18, $lookup trả về một mảng userDetails. Bạn dùng $project để bốc phần tử đầu tiên ra cho gọn:

JavaScript
{
  $project: {
    ten_nhan_vien: { $arrayElemAt: ["$userDetails.username", 0] },
    totalTasks: 1
  }
}
4. Ví dụ tổng quát trong Code
Hãy xem cách nó thay đổi kết quả trả về trong Postman:

JavaScript
const data = await Task.aggregate([
    { $match: { priority: "high" } },
    { 
        $project: {
            _id: 0,                         // Ẩn ID loằng ngoằng
            cong_viec: "$title",            // Đổi 'title' thành 'cong_viec'
            muc_do: "$priority",            // Đổi 'priority' thành 'muc_do'
            ngay_tao: { $dateToString: { format: "%d-%m-%Y", date: "$createdAt" } } // Định dạng lại ngày
        }
    }
]);
Kết quả nhận được sẽ rất sạch sẽ:

JSON
[
  {
    "cong_viec": "Thi Final NodeJS",
    "muc_do": "high",
    "ngay_tao": "07-04-2026"
  }
]
Tóm lại cho dễ nhớ:
$match: Chọn Hàng (Bản ghi nào thỏa mãn?).

$project: Chọn Cột (Thông tin nào muốn hiện?). -->