import mysqlDb from '../config/mysqldb.js';
import bcrypt from 'bcrypt';
const registerUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }

    // Email already exists check
    const checkQuery = "SELECT * FROM users WHERE email = ?";
    mysqlDb.query(checkQuery, [email], async (err, results) => {
        if (err) {
            console.error("Error checking user existence:", err);
            return res.status(500).json({ message: "Error checking user existence", error: err });
        }

        if (results.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }

        try {
            const hashedPassword = await bcrypt.hash(password, 10);
            const query = "INSERT INTO users (email, password) VALUES (?, ?)";
            mysqlDb.query(query, [email, hashedPassword], (err, results) => {
                if (err) {
                    return res.status(500).json({ message: "Error registering user", error: err });
                }
                return res.status(201).json({ message: "User registered successfully" });
            });
        } catch (hashError) {
            console.error("Error hashing password:", hashError);
            return res.status(500).json({ message: "Error processing request", error: hashError });
        }
    });
};

const loginUser = async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    const query = "SELECT * FROM users WHERE email = ?";
    mysqlDb.query(query, [email], async (err, results) => {
        if (err) {
            console.error("Error fetching user:", err);
            return res.status(500).json({ message: "Error fetching user", error: err });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }
        const user = results[0];
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }
        return res.status(200).json({ message: "Login successful", user: { id: user.id, email: user.email } });
    });
};

export { registerUser, loginUser };