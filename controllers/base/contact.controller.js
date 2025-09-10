const { ContactService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getContactBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ContactService.getContactBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.insertContact = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await ContactService.insertContact(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

Task.getContactById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ContactService.getContactById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.updateContactById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ContactService.updateContactById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteContactById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await ContactService.deleteContactById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task