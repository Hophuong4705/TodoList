import Task from "../models/task.js";
import Category from "../models/categories.js";

// 1. Lấy tất cả task của user A
export const getTaskUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const tasks = await Task.find({ user: userId }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 2. Lấy các task có mức ưu tiên cao
export const getTaskPriority = async (req, res) => {
    try {
        const tasks = await Task.find({ priority: "high" }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 3. Lấy các task chưa hoàn thành (Gộp cả pending và in-progress)
export const getTaskPending = async (req, res) => {
    try {
        const tasks = await Task.find({ status: { $ne: "completed" } }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 4. Tìm các task chứa từ khóa “report”
export const getTaskReport = async (req, res) => {
    try {
        const { keyword } = req.query;
        const tasks = await Task.find({ title: { $regex: keyword || "report", $options: "i" } }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 5. Sắp xếp task theo hạn gần nhất
export const sortTask = async (req, res) => {
    try {
        const tasks = await Task.find().sort({ dueDate: 1 }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 6. Lấy các task quá hạn nhưng chưa hoàn thành
export const getOverdueTasks = async (req, res) => {
    try {
        const tasks = await Task.find({
            dueDate: { $lt: new Date() },
            status: { $ne: "completed" }
        }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 7. Lọc task thuộc category “Học tập” và priority “high”
export const filterTask = async (req, res) => {
    try {
        const cate = await Category.findOne({ name: /Học Tập/i });
        if (!cate) return res.status(404).json({ message: "Category 'Học Tập' not found" });
        const tasks = await Task.find({ category: cate._id, priority: "high" }).populate("user category");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 8. Hiển thị task kèm tên category (Đã bao gồm trong .populate)
export const displayTask = async (req, res) => {
    try {
        const tasks = await Task.find().populate("category", "name");
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 9. Thống kê số task theo trạng thái
export const countTaskStatus = async (req, res) => {
    try {
        const stats = await Task.aggregate([{ $group: { _id: "$status", total: { $sum: 1 } } }]);
        res.json(stats);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 10. Tìm top 3 category có nhiều task nhất
export const searchTopCategory = async (req, res) => {
    try {
        const result = await Task.aggregate([
            { $group: { _id: "$category", total: { $sum: 1 } } },
            { $sort: { total: -1 } },
            { $limit: 3 },
            { $lookup: { from: "categories", localField: "_id", foreignField: "_id", as: "cateInfo" } }
        ]);
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 11. Tính tỷ lệ hoàn thành task của từng user
export const proportionUser = async (req, res) => {
    try {
        const data = await Task.aggregate([
            {
                $group: {
                    _id: "$user",
                    total: { $sum: 1 },
                    completed: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } }
                }
            },
            { $project: { rate: { $multiply: [{ $divide: ["$completed", "$total"] }, 100] }, total: 1, completed: 1 } }
        ]);
        res.json(data);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 12. Tìm tháng có nhiều task được tạo nhất
export const searchTaskCreat = async (req, res) => {
    try {
        const tasks = await Task.aggregate([
            { $group: { _id: { month: { $month: "$createdAt" }, year: { $year: "$createdAt" } }, count: { $sum: 1 } } },
            { $sort: { count: -1 } },
            { $limit: 1 }
        ]);
        res.json(tasks);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 13. Tìm các task hoàn thành sau deadline
export const deadlineTask = async (req, res) => {
    try {
        const result = await Task.find({
            status: "completed",
            $expr: { $gt: ["$completedAt", "$dueDate"] }
        });
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

// 14. Tính thời gian trung bình hoàn thành một task
export const timeTBTask = async (req, res) => {
    try {
        const result = await Task.aggregate([
            { $match: { status: "completed", completedAt: { $exists: true } } },
            { $project: { duration: { $subtract: ["$completedAt", "$createdAt"] } } },
            { $group: { _id: null, avgTimeMs: { $avg: "$duration" } } }
        ]);
        res.json(result);
    } catch (err) { res.status(500).json({ error: err.message }); }
};
// # 15. Tìm các task có độ ưu tiên "medium" HOẶC "high" và phải thuộc Category "Công Việc"
export const searchTaskSpecial = async (req, res) => {
    try {
        const category = await Category.findOne({ name: "Công Việc" });
        
        if (!category) {
            return res.status(404).json({ message: "Không tìm thấy danh mục 'Công Việc'" });
        }

        const data = await Task.find({
            category: category._id,
            priority: { $in: ["medium", "high"] }
        }).populate("category user");

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

//16. Tìm các task có tiêu đề (title) bắt đầu bằng chữ "Làm" (không phân biệt hoa thường)
export const searchTitle = async(req, res) =>{
    try{
        const data = await Task.find({
            title: { $regex: "Làm", $options: "i" }
        });

        if(data.length === 0){
            return res.status(404).json({message: "Not Found!"})
        };
        res.json(data);

    }catch(err){
        res.status(500).json({error: err.message});
    }
};

//# 17. Lấy danh sách Task được tạo trong vòng 7 ngày gần đây
export const getTaskDySeven = async (req, res) => {
  try {
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    const data = await Task.find({
      dueDate: { $gte: sevenDaysAgo }
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// # 18. Đếm số lượng task của từng User (Hiển thị: Tên User và Số lượng task)
export const countTaskUser = async(req, res) =>{
    try{
        const data = await Task.aggregate([
            {
                $group: {
                    _id: "$user",
                    total: {$sum: 1}
                }
            },
            {
                $lookup:{
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "userDetails"

                }
            },
            {
                $project: {
                    _id: 0,                  // Ẩn cái ID đi cho đẹp
                    totalTasks: 1,           // Giữ lại số lượng task
                    username: { $arrayElemAt: ["$userDetails.username", 0] }
                }
            }
        ]);
        res.json(data);
    }catch(err){
        res.status(500),json({error: err.message});
    }

};