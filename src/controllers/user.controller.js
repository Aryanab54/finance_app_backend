let bcrypt = require('bcryptjs');
let jwt = require('jsonwebtoken');
let User = require('../../models/users');

let register = async (req, res) => {
    let { name, email, password, role } = req.body;

    let existing = await User.findOne({ email });
    if (existing) return res.status(409).json("Email already registered");

    let hashed = await bcrypt.hash(password, 10);
    let user = await User.create({ name, email, password: hashed, role });

    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
}

let login = async (req, res) => {
    let { email, password } = req.body;

    let user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");

    if (user.status === "inactive") return res.status(403).json("Account is inactive");

    let match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json("Invalid credentials");

    let token = jwt.sign({ id: user._id, role: user.role, email: user.email }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.json({ token });
}

let getUsers = async (req, res) => {
    let users = await User.find().select("-password");
    res.json(users);
}

let updateUser = async (req, res) => {
    let { id } = req.params;
    let { role, status } = req.body;

    let user = await User.findByIdAndUpdate(id, { role, status }, { new: true }).select("-password");
    if (!user) return res.status(404).json("User not found");

    res.json(user);
}

module.exports = { register, login, getUsers, updateUser };
