// Models/base/room.service.js
const { DashboardModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getDashboardBy = (data, connection) => DashboardModel.getDashboardBy(data, connection)
Task.getDashboardById = (data, connection) => DashboardModel.getDashboardById(data, connection)
Task.insertDashboardt = (data, connection) => DashboardModel.insertDashboard(data, connection)
Task.updateDashboardById = (data, connection) => DashboardModel.updateDashboardById(data, connection)
Task.deleteDashboardById = (data, connection) => DashboardModel.deleteDashboardById(data, connection)

module.exports = Task
