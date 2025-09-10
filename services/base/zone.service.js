// Models/base/room.service.js
const { ZoneModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getZoneBy = (data, connection) => ZoneModel.getZoneBy(data, connection)
Task.getZoneById = (data, connection) => ZoneModel.getZoneById(data, connection)
Task.getZoneByDropdown = (data, connection) => ZoneModel.getZoneByDropdown(data, connection)

module.exports = Task
