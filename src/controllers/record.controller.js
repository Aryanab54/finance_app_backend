let Record = require('../../models/transaction');
let paginate = require('../../utils/pagination');

let createRecord = async (req, res) => {
    let { amount, type, category, date, note } = req.body;

    let record = await Record.create({ amount, type, category, date, note, user: req.user.id });
    res.status(201).json(record);
}

let getRecords = async (req, res) => {
    let { type, category, startDate, endDate } = req.query;
    let { limit, skip, page } = paginate(req.query);

    let filter = { user: req.user.id };
    if (type) filter.type = type;
    if (category) filter.category = category;
    if (startDate || endDate) {
        filter.date = {};
        if (startDate) filter.date.$gte = new Date(startDate);
        if (endDate) filter.date.$lte = new Date(endDate);
    }

    let [records, total] = await Promise.all([
        Record.find(filter).sort({ date: -1 }).skip(skip).limit(limit),
        Record.countDocuments(filter)
    ]);

    res.json({ total, page, limit, records });
}

let updateRecord = async (req, res) => {
    let { id } = req.params;

    let record = await Record.findOneAndUpdate({ _id: id, user: req.user.id }, req.body, { new: true });
    if (!record) return res.status(404).json("Record not found");

    res.json(record);
}

let deleteRecord = async (req, res) => {
    let { id } = req.params;

    let record = await Record.findOneAndDelete({ _id: id, user: req.user.id });
    if (!record) return res.status(404).json("Record not found");

    res.json("Record deleted");
}

module.exports = { createRecord, getRecords, updateRecord, deleteRecord };
