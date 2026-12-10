import bcrypt from "bcryptjs";
import User from "../model/User.js";

const ensureAdminUser = async () => {
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!email || !password) {
        return;
    }

    const existing = await User.findOne({ email });
    if (existing) {
        if (existing.role !== "admin") {
            existing.role = "admin";
            await existing.save();
            console.log(`Promoted existing user ${email} to admin`);
        }
        return;
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);
    await User.create({
        name: "Admin",
        email,
        department: "Administration",
        age: 30,
        password: hashedPassword,
        role: "admin"
    });
    console.log(`Seeded admin user: ${email}`);
};

export default ensureAdminUser;
