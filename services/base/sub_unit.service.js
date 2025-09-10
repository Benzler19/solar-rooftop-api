// Models/base/room.service.js
const { SubUnitModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubUnitBy = (data, connection) => SubUnitModel.getSubUnitBy(data, connection)
Task.getSubUnitById = (data, connection) => SubUnitModel.getSubUnitById(data, connection)
Task.insertSubUnit = (data, connection) => SubUnitModel.insertSubUnit(data, connection)
Task.updateSubUnitById = (data, connection) => SubUnitModel.updateSubUnitById(data, connection)
Task.deleteSubUnitById = (data, connection) => SubUnitModel.deleteSubUnitById(data, connection)
module.exports = Task
