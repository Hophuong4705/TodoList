npm install express
npm install mongoose
npm install cors
npm install dotenv
npm run dev

# 15. Tìm các task có độ ưu tiên "medium" HOẶC "high" và phải thuộc Category "Công Việc"
(Gợi ý: Sử dụng $or kết hợp với $and hoặc đơn giản là dùng $in cho priority)
GET http://localhost:3000/api/tasks/filter-priority-job

# 16. Tìm các task có tiêu đề (title) bắt đầu bằng chữ "Làm" (không phân biệt hoa thường)
(Gợi ý: Sử dụng Regex ^Làm)
GET http://localhost:3000/api/tasks/search-prefix?keyword=Làm

# 17. Lấy danh sách Task được tạo trong vòng 7 ngày gần đây
(Gợi ý: So sánh createdAt với new Date() - 7 days)
GET http://localhost:3000/api/tasks/recent

PHẦN 2: THỐNG KÊ NÂNG CAO (AGGREGATION)
# 18. Đếm số lượng task của từng User (Hiển thị: Tên User và Số lượng task)
(Gợi ý: $group theo user, sau đó $lookup sang bảng users để lấy tên)
GET http://localhost:3000/api/tasks/count-by-user

# 19. Tìm User "siêng năng" nhất (Người có số lượng task status: "completed" nhiều nhất)
(Gợi ý: $match completed trước, sau đó $group, $sort và $limit: 1)
GET http://localhost:3000/api/tasks/top-productive-user

# 20. Tính tổng số Task theo từng mức độ ưu tiên (High, Medium, Low) trong một Category cụ thể
(Gợi ý: $match theo categoryId trước, sau đó $group theo priority)
GET http://localhost:3000/api/tasks/stats-priority/{id_category}

# 21. Liệt kê các Category "trống" (Những category chưa có task nào được gán vào)
(Gợi ý: Sử dụng $lookup từ categories sang tasks và lọc những mảng kết quả có độ dài bằng 0)
GET http://localhost:3000/api/categories/empty

PHẦN 3: LOGIC THỜI GIAN & DEADLINE
# 22. Tìm các task có hạn chót (dueDate) rơi vào tuần tới
(Gợi ý: Tính toán khoảng thời gian từ now đến now + 7 days)
GET http://localhost:3000/api/tasks/due-next-week

# 23. Phân loại Task theo thời gian hoàn thành: "Nhanh" (< 1 tiếng), "Vừa" (1-5 tiếng), "Chậm" (> 5 tiếng)
(Gợi ý: Dùng $project tính hiệu completedAt - createdAt, sau đó dùng $switch hoặc $cond để gán nhãn)
GET http://localhost:3000/api/tasks/speed-analysis