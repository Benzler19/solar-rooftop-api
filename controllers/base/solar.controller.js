const { SolarService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getSolarBy = (req, res) => req.useConnectionSolar(async (connection, success, error) => {
    try {
        const result = await SolarService.getSolarBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getSolarDeviceBy = (req, res) => req.useConnectionSolar(async (connection, success, error) => {
    try {
        const result = await SolarService.getSolarDeviceBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getSolarById = (req, res) => req.useConnectionSolar(async (connection, success, error) => {
    try {
        const result = await SolarService.getSolarById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})



module.exports = Task
