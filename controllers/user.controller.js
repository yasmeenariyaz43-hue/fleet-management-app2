const supabase = require('../config/supabase');

exports.signup = async (req, res) => {
    const { name, email, password, role } = req.body;
    
    // Role validation
    const validRoles = ['customer', 'owner', 'driver'];
    if (!validRoles.includes(role)) {
        return res.status(400).json({ message: "Invalid role provided" });
    }

    const { data, error } = await supabase
        .from('users')
        .insert([{ name, email, password, role }])
        .select();

    if (error) return res.status(400).json({ message: error.message });
    res.status(201).json(data);
};
