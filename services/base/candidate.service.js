// Models/base/room.service.js
const { CandidateModel } = require("../../models")

const Task = function (task) {
  this.task = task.task
}

Task.getCandidateBy = (data, connection) => CandidateModel.getCandidateBy(data, connection)
Task.getCandidateById = (data, connection) => CandidateModel.getCandidateById(data, connection)
Task.insertCandidate = (data, connection) => CandidateModel.insertCandidate(data, connection)
Task.updateCandidateById = (data, connection) => CandidateModel.updateCandidateById(data, connection)
Task.deleteCandidateById = (data, connection) => CandidateModel.deleteCandidateById(data, connection)
module.exports = Task
