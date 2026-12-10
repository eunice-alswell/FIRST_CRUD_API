const assert = require('assert')
const User = require('../src/models/userModel')
const userController = require('../src/controllers/userController')

const response = () => ({
    statusCode: 200,
    status(code) {
        this.statusCode = code
        return this
    },
    json(body) {
        this.body = body
        return this
    }
})

const userDocument = (values) => ({
    ...values,
    toObject() {
        return { ...values }
    },
    set(updates) {
        Object.assign(values, updates)
    },
    async save() {
        return this
    }
})

const run = async () => {
    const originalSave = User.prototype.save
    const originalFindOne = User.findOne
    const originalFindById = User.findById
    const originalFindByIdAndDelete = User.findByIdAndDelete

    try {
        User.prototype.save = async function () {
            return userDocument({
                _id: 'user-id',
                username: this.username,
                email: this.email,
                password: this.password
            })
        }

        const createdResponse = response()
        await userController.createUser({
            body: { username: 'sampleuser', email: 'sample@example.com', password: 'secret' }
        }, createdResponse)
        assert.strictEqual(createdResponse.statusCode, 201)
        assert.strictEqual(createdResponse.body.user.password, undefined)

        User.findOne = async (query) => {
            assert.deepStrictEqual(query, { username: 'sampleuser' })
            return userDocument({ _id: 'user-id', username: 'sampleuser', password: 'hashed' })
        }
        const readResponse = response()
        await userController.getUserDetails({ query: { username: 'sampleuser' } }, readResponse)
        assert.strictEqual(readResponse.statusCode, 200)
        assert.strictEqual(readResponse.body.user.password, undefined)

        User.findById = async (id) => {
            assert.strictEqual(id, 'user-id')
            return userDocument({ _id: id, username: 'sampleuser', email: 'sample@example.com' })
        }
        const updateResponse = response()
        await userController.UpdateUserDetail({
            params: { id: 'user-id' },
            body: { email: 'updated@example.com', ignored: true }
        }, updateResponse)
        assert.strictEqual(updateResponse.statusCode, 200)
        assert.strictEqual(updateResponse.body.user.email, 'updated@example.com')
        assert.strictEqual(updateResponse.body.user.ignored, undefined)

        User.findByIdAndDelete = async (id) => {
            assert.strictEqual(id, 'user-id')
            return { _id: id }
        }
        const deleteResponse = response()
        await userController.deleteUserDetails({ params: { id: 'user-id' } }, deleteResponse)
        assert.strictEqual(deleteResponse.statusCode, 200)
    } finally {
        User.prototype.save = originalSave
        User.findOne = originalFindOne
        User.findById = originalFindById
        User.findByIdAndDelete = originalFindByIdAndDelete
    }
}

run().catch((error) => {
    console.error(error)
    process.exitCode = 1
})
