// Models/base/room.service.js
const { ContactModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getContactBy = (data, connection) => ContactModel.getContactBy(data, connection)
Task.getContactById = (data, connection) => ContactModel.getContactById(data, connection)
Task.insertContact = (data, connection) => ContactModel.insertContact(data, connection)
Task.updateContactById = (data, connection) =>ContactModel.updateContactById(data, connection)
Task.deleteContactById = (data, connection) => ContactModel.deleteContactById(data, connection)

module.exports = Task
