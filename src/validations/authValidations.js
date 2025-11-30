const { z } = require("zod");

exports.RegisterSchema = z.object({
    name: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(6),
});

exports.LoginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});
