let Record = require('../../models/transaction');
let mongoose = require('mongoose');

let getSummary = async (req, res) => {
    let userId = req.user.id;

    let result = await Record.aggregate([
        { $match: { user: new mongoose.Types.ObjectId(userId) } },
        {
            $group: {
                _id: "$type",
                total: { $sum: "$amount" }
            }
        }
    ]);

    let income = result.find(r => r._id === "income")?.total || 0;
    let expense = result.find(r => r._id === "expense")?.total || 0;

    res.json({ income, expense, balance: income - expense });
}

let getCategoryBreakdown = async (req, res) => {
    let userId = req.user.id;

    let result = await Record.aggregate([
        { $match: { user: new mongoose.Types.ObjectId(userId) } },
        {
            $group: {
                _id: { type: "$type", category: "$category" },
                total: { $sum: "$amount" }
            }
        },
        { $sort: { total: -1 } }
    ]);

    res.json(result);
}

let getMonthlyTrends = async (req, res) => {
    let userId = req.user.id;

    let result = await Record.aggregate([
        { $match: { user: new mongoose.Types.ObjectId(userId) } },
        {
            $group: {
                _id: {
                    year: { $year: "$date" },
                    month: { $month: "$date" },
                    type: "$type"
                },
                total: { $sum: "$amount" }
            }
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } }
    ]);

    res.json(result);
}

let getRecentActivity = async (req, res) => {
    let records = await Record.find({ user: req.user.id }).sort({ createdAt: -1 }).limit(10);
    res.json(records);
}

module.exports = { getSummary, getCategoryBreakdown, getMonthlyTrends, getRecentActivity };
