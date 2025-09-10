const { ZoneService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getZoneBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ZoneService.getZoneBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getZoneById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ZoneService.getZoneById(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});
Task.getZoneByDropdown = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await ZoneService.getZoneByDropdown(req.body, connection);
        success(result);
    } catch (err) {
        error(err);
    }
});

module.exports = Task