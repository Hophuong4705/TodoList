import express from "express";
import Task from "../models/task.js";
import generic from "../controllers/generic.js";
import * as taskCtrl from "../controllers/taskController.js";
import * as taskCtl from "../controllers/test.js";


const router = express.Router();

// --- Nhóm 1: CRUD cơ bản ---
router.post("/", generic.create(Task));
router.get("/all", generic.getAll(Task));
router.put("/:id", generic.update(Task));
router.delete("/:id", generic.delete(Task));


router.get("/user/:userId", taskCtrl.getTaskUser);          // 1. Task của user A
router.get("/priority-high", taskCtrl.getTaskPriority);    // 2. Task ưu tiên cao
router.get("/pending", taskCtrl.getTaskPending);           // 3. Task chưa hoàn thành
router.get("/search", taskCtrl.getTaskReport);             // 4. Tìm từ khóa "report"
router.get("/sort-due", taskCtrl.sortTask);                // 5. Sắp xếp theo hạn
router.get("/overdue", taskCtrl.getOverdueTasks);          // 6. Quá hạn chưa xong
router.get("/filter-special", taskCtrl.filterTask);        // 7. Học tập + High priority
router.get("/display-name", taskCtrl.displayTask);         // 8. Task kèm tên Category
router.get("/stat-status", taskCtrl.countTaskStatus);      // 9. Thống kê theo trạng thái
router.get("/top-categories", taskCtrl.searchTopCategory); // 10. Top 3 category
router.get("/user-rate", taskCtrl.proportionUser);         // 11. Tỷ lệ hoàn thành mỗi user
router.get("/most-created-month", taskCtrl.searchTaskCreat);// 12. Tháng tạo nhiều task nhất
router.get("/late-completed", taskCtrl.deadlineTask);      // 13. Hoàn thành sau deadline
router.get("/average-time", taskCtrl.timeTBTask);          // 14. Thời gian trung bình
router.get("/getTask", taskCtrl.countTaskUser);

router.get("/getOverdue", taskCtl.testTask);
router.get("/getCompleted", taskCtl.userTask);

export default router;