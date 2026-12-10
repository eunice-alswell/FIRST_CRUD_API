const User = require('../models/userModel')

const userFields = ['username', 'email', 'password']

const serializeUser = (user) => {
    const result = user.toObject()
    delete result.password
    return result
}

const sendError = (res, error) => {
    if (error.name === 'ValidationError' || error.name === 'CastError' || error.code === 11000) {
        const warnings = {}

        if (error.errors) {
            Object.keys(error.errors).forEach((field) => {
                warnings[field] = error.errors[field].message
            })
        }

        if (error.code === 11000) {
            const fields = error.keyPattern || error.keyValue || {}
            Object.keys(fields).forEach((field) => {
                warnings[field] = `that ${field} is already registered`
            })
        }

        if (error.name === 'CastError') {
            warnings[error.path] = 'Invalid value'
        }

        return res.status(400).json({ message: 'Invalid user data', warnings })
    }

    console.error('User request failed:', error)
    return res.status(500).json({ message: 'An unexpected error occurred' })
}

const userCtrl = {}

userCtrl.createUser = async (req, res) => {
    try {
        const newUser = new User(req.body || {})
        const result = await newUser.save()
        return res.status(201).json({
            message: 'Your account has been created',
            user: serializeUser(result)
        })
    } catch (error) {
        return sendError(res, error)
    }
}

userCtrl.getUserDetails = async (req, res) => {
    const username = req.query.username
    if (!username) {
        return res.status(400).json({ message: 'A username query parameter is required' })
    }

    try {
        const user = await User.findOne({ username })
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        return res.status(200).json({
            message: 'User found',
            user: serializeUser(user)
        })
    } catch (error) {
        return sendError(res, error)
    }
}

userCtrl.UpdateUserDetail = async (req, res) => {
    const updates = {}
    userFields.forEach((field) => {
        if (Object.prototype.hasOwnProperty.call(req.body || {}, field)) {
            updates[field] = req.body[field]
        }
    })

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: 'At least one user field must be provided' })
    }

    try {
        const user = await User.findById(req.params.id)
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        user.set(updates)
        const result = await user.save()
        return res.status(200).json({
            message: 'User updated successfully',
            user: serializeUser(result)
        })
    } catch (error) {
        return sendError(res, error)
    }
}

userCtrl.deleteUserDetails = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id)
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        return res.status(200).json({ message: 'Your account has been deleted' })
    } catch (error) {
        return sendError(res, error)
    }
}

module.exports = userCtrl
