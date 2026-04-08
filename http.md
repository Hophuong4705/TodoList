DANH SÁCH 14 CÂU TRUY VẤN (KÈM PHƯƠNG THỨC)

http://localhost:3000/api/auth/register
{
  "username": "userA",
  "email": "usera@fpt.edu.vn",
  "password": "123"
}

http://localhost:3000/api/auth/login
{
  "username": "userA",
  "password": "123"
}

# 1. Lấy tất cả task của user A
GET http://localhost:3000/api/tasks/user/69d4c07229777e6b6c4dc643

http://localhost:3000/api/tasks/getTask

# 2. Lấy các task có mức ưu tiên cao
GET http://localhost:3000/api/tasks/priority-high

# 3. Lấy các task chưa hoàn thành
GET http://localhost:3000/api/tasks/pending

# 4. Tìm các task chứa từ khóa “report”
GET http://localhost:3000/api/tasks/search?keyword=report

# 5. Sắp xếp task theo hạn gần nhất
GET http://localhost:3000/api/tasks/sort-due

# 6. Lấy các task quá hạn nhưng chưa hoàn thành
GET http://localhost:3000/api/tasks/overdue

# 7. Lọc task thuộc category “Học tập” và priority “high”
GET http://localhost:3000/api/tasks/filter-special

# 8. Hiển thị task kèm tên category
GET http://localhost:3000/api/tasks/display-name

# 9. Thống kê số task theo trạng thái
GET http://localhost:3000/api/tasks/stat-status

# 10. Tìm top 3 category có nhiều task nhất
GET http://localhost:3000/api/tasks/top-categories

# 11. Tính tỷ lệ hoàn thành task của từng user
GET http://localhost:3000/api/tasks/user-rate

# 12. Tìm tháng có nhiều task được tạo nhất
GET http://localhost:3000/api/tasks/most-created-month

# 13. Tìm các task hoàn thành sau deadline
GET http://localhost:3000/api/tasks/late-completed

# 14. Tính thời gian trung bình hoàn thành một task
GET http://localhost:3000/api/tasks/average-time