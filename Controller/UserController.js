const User = require('../Models/UserModel');

const CreateUser = async (req, res) => {
  try {
    const { mobile, password } = req.body || {};

    if (!mobile || !password) {
      return res.status(400).json({
        message: 'mobile, password are required',
      });
    }

    const existingUser = await User.findOne({ where: { mobile } });

    if (existingUser) {
      return res.status(409).json({ message: 'Mobile number already registered' });
    }

    const newUser = await User.create({ mobile, password });
    res.status(201).json({
      message: 'Signup successful',
      user: {
        id: newUser.id,
        mobile: newUser.mobile,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user', error: error.message });
  }
};

const LoginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body || {};

    if (!mobile || !password) {
      return res.status(400).json({
        message: 'mobile, password are required',
      });
    }

    const user = await User.findOne({ where: { mobile, password } });

    if (!user) {
      return res.status(401).json({ message: 'Invalid mobile or password' });
    }

    return res.status(200).json({
      message: 'Login successful',
      user: {
        id: user.id,
        mobile: user.mobile,
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in user', error: error.message });
  }
};



module.exports = { CreateUser, LoginUser };

