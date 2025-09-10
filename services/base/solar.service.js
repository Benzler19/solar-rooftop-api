// Models/base/room.service.js
const { SolarModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSolarBy = (data, connection) => SolarModel.getSolarBy(data, connection)
Task.getSolarDeviceBy = (data, connection) => SolarModel.getSolarDeviceBy(data, connection)
Task.getSolarById = (data, connection) => SolarModel.getSolarById(data, connection)

module.exports = Task
