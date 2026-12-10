const {Router} = require('express')

const router = Router()

const {
    createUser,
    getUserDetails,
    UpdateUserDetail,
    deleteUserDetails
} = require('../controllers/userController')


// Create an account.
router.post('/api/user/new',createUser)

// Find an account by username.
router.get('/api/user/username',getUserDetails)

// Update or delete an account by its MongoDB id.
router.put('/api/user/update/:id',UpdateUserDetail)

router.delete('/api/user/delete/:id',deleteUserDetails)

module.exports = router