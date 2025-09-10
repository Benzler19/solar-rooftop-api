// Models/base/room.service.js
const { SubordinateScoreModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getSubordinateScoreBy = (data, connection) => SubordinateScoreModel.getSubordinateScoreBy(data, connection)
Task.getSubordinateScoreById = (data, connection) => SubordinateScoreModel.getSubordinateScoreById(data, connection)
Task.insertSubordinateScore = (data, connection) => SubordinateScoreModel.insertSubordinateScore(data, connection)
Task.updateSubordinateScoreById = (data, connection) => SubordinateScoreModel.updateSubordinateScoreById(data, connection)
Task.deleteSubordinateScoreById = (data, connection) => SubordinateScoreModel.deleteSubordinateScoreById(data, connection)
module.exports = Task
