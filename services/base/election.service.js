// Models/base/room.service.js
const { ElectionModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getElectionBy = (data, connection) => ElectionModel.getElectionBy(data, connection)
Task.getElectionById = (data, connection) => ElectionModel.getElectionById(data, connection)
Task.insertElection = (data, connection) => ElectionModel.insertElection(data, connection)
Task.updateElectionById = (data, connection) => ElectionModel.updateElectionById(data, connection)
Task.deleteElectionById = (data, connection) => ElectionModel.deleteElectionById(data, connection)
module.exports = Task
