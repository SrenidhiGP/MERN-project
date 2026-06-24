import Admin from '../model/admin.js';

// Register Admin
const registerAdmin = async (req, res) => {
    try {
        console.log('Request Body:', req.body);

        const { username, email, password, confirmPassword } = req.body;

        if (!username || !email || !password || !confirmPassword) {
            return res.status(400).json({
                message: 'All fields are required',
            });
        }

        if (password !== confirmPassword) {
            return res.status(400).json({
                message: 'Passwords do not match',
            });
        }

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            return res.status(400).json({
                message: 'Admin already exists',
            });
        }

        const newAdmin = new Admin({
            username,
            email,
            password,
        });

        await newAdmin.save();

        res.status(201).json({
            message: 'Admin registered successfully',
            admin: {
                username,
                email,
            },
        });
    } catch (error) {
        console.error('Registration Error:', error);

        res.status(500).json({
            message: error.message,
        });
    }
};

// Login Admin
const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: 'Email and password are required',
            });
        }

        const admin = await Admin.findOne({ email });

        if (!admin) {
            return res.status(400).json({
                message: 'Admin not found',
            });
        }

        if (admin.password !== password) {
            return res.status(400).json({
                message: 'Invalid password',
            });
        }

        res.status(200).json({
            message: 'Admin logged in successfully',
        });
    } catch (error) {
        console.error('Login Error:', error);

        res.status(500).json({
            message: error.message,
        });
    }
};

export { registerAdmin, loginAdmin };