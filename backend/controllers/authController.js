const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const User = require("../models/User");
const AppError = require("../utils/AppError");

// REGISTER USER
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    // 1. Check required fields
    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !name.trim() ||
        !email.trim() ||
        !password
    ) {
        throw new AppError("All fields are required", 400);
    }

    // 2. Validate password length
    if (password.length < 6) {
        throw new AppError(
            "Password must contain at least 6 characters",
            400
        );
    }

    // 3. Normalize email
    const normalizedEmail = email.trim().toLowerCase();

    // 4. Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(normalizedEmail)) {
        throw new AppError("Invalid email format", 400);
    }

    // 5. Check whether user already exists
    const existingUser = await User.findOne({
        email: normalizedEmail
    });

    if (existingUser) {
        throw new AppError("Email already registered", 409);
    }

    // 6. Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 7. Create user in MongoDB
    const user = await User.create({
        name: name.trim(),
        email: normalizedEmail,
        password: hashedPassword
    });

    // 8. Send response
    res.status(201).json({
        message: "Registration successful",
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
};


// LOGIN USER
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    // 1. Validate required fields
    if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
    ) {
        throw new AppError(
            "Email and password are required",
            400
        );
    }

    // 2. Find user
    const user = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if (!user) {
        throw new AppError(
            "Invalid email or password",
            401
        );
    }

    // 3. Compare password
    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

    if (!isPasswordCorrect) {
        throw new AppError(
            "Invalid email or password",
            401
        );
    }

    // 4. Generate JWT
    const token = jwt.sign(
        { userId: user._id.toString() },
        process.env.JWT_SECRET,
        { expiresIn: "1h" }
    );

    // 5. Send response
    res.status(200).json({
        message: "Login successful",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
};


module.exports = {
    registerUser,
    loginUser
};