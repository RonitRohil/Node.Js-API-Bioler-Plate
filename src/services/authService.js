const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");
const { RegisterSchema, LoginSchema } = require("../validations/authValidations");

const db = new PrismaClient();

exports.register = async (data) => {
    const parsed = RegisterSchema.parse(data);

    const exists = await db.user.findUnique({ where: { email: parsed.email } });
    if (exists) throw new Error("Email already registered.");

    const hashed = await bcrypt.hash(parsed.password, 10);

    const user = await db.user.create({
        data: { email: parsed.email, name: parsed.name, password: hashed },
    });

    return { status: true, message: "User registered", user: { id: user.id, email: user.email, name: user.name } };
};

exports.login = async (data) => {
    const parsed = LoginSchema.parse(data);

    const user = await db.user.findUnique({ where: { email: parsed.email } });
    if (!user) throw new Error("Invalid credentials");

    const match = await bcrypt.compare(parsed.password, user.password);
    if (!match) throw new Error("Invalid credentials");

    const token = generateToken(user.id);

    return { status: true, message: "Login successful", token };
};
