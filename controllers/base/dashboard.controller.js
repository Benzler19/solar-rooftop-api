const { DashboardService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getDashboardBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await DashboardService.getDashboardBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.insertDashboard = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await DashboardService.insertDashboard(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})


Task.updateDashboardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DashboardService.updateDashboardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

Task.deleteDashboardById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        const result = await DashboardService.deleteDashboardById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task