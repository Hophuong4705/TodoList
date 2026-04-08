const generic = {
    
    create: (Model) => async (req, res) => {
        try {
            const data = await Model.create(req.body);
            res.status(201).json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    update: (Model) => async (req, res) => {
        try {
            const { id } = req.params;
            const data = await Model.findByIdAndUpdate(id, req.body, { new: true });
            if (!data) return res.status(404).json({ message: "Not found" });
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    delete: (Model) => async (req, res) => {
        try {
            const { id } = req.params;
            const data = await Model.findByIdAndDelete(id);
            if (!data) return res.status(404).json({ message: "Not found" });
            res.json({ message: "Deleted successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },

    getAll: (Model) => async (req, res) => {
        try {
            const data = await Model.find().populate("user category");
            res.json(data);
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    },
};

export default generic;