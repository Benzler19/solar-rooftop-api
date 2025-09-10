// Models/base/room.service.js
const { SubordinateModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubordinateBy = (data, connection) => SubordinateModel.getSubordinateBy(data, connection)
Task.getSubordinateById = (data, connection) => SubordinateModel.getSubordinateById(data, connection)
Task.insertSubordinate = (data, connection) => SubordinateModel.insertSubordinate(data, connection)
Task.updateSubordinateById = (data, connection) => SubordinateModel.updateSubordinateById(data, connection)
Task.deleteSubordinateById = (data, connection) => SubordinateModel.deleteSubordinateById(data, connection)
module.exports = Task
