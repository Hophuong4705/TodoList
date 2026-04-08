import Task from "../models/task.js";
import Category from "../models/categories.js";

// Lấy các task quá hạn nhưng chưa hoàn thành

export const testTask = async(req, res)=>{
    try{
        const data = await Task.find({
            status: {$in: ["pending", "in-progress"]},
            dueDate: {$lt: new Date()}
        });
        res.json(data);
    }catch(err){
        res.status(500).json({error: err.message});
    }
};


export const userTaskBest = async (req, res) => {
    try {
        const data = await Task.aggregate([
            // Bước 1: Chỉ lấy những task đã hoàn thành
            {
                $match: { status: "completed" }
            },
            {
                $group: {
                    _id: "$user",
                    totalCompleted: { $sum: 1 }
                }
            },
            {
                $match: { totalCompleted: { $gt: 5 } }
            },
            {
                $lookup: {
                    from: "users",
                    localField: "_id",
                    foreignField: "_id",
                    as: "info"
                }
            },
            {
                $project: {
                    _id: 0,
                    totalCompleted: 1,
                    username: { $arrayElemAt: ["$info.username", 0] }
                }
            }
        ]);

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
