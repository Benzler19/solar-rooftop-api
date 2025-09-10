const { HuaweiService } = require('../../services')

const Task = function (task) {
    this.task = task.task
}

Task.getHuaweiBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiInverterBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiInverterBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiDetailTodayBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiDetailTodayBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})


Task.getHuaweiMeterBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiMeterBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiTodayBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiTodayBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiMonthBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiMonthBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiMapBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiMapBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiElecBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiElecBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiStationBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiStationBy(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiByZone = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiByZone(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiInverterById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiInverterById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiMeterById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiMeterById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiMonthById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiMonthById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiTodayById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiTodayById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiDetailTodayById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiDetailTodayById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiHistoryById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiHistoryById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiStationById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiStationById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiPowerById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiPowerById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiReportZoneById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiReportZoneById(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})

Task.getHuaweiHistoryMonthly = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await HuaweiService.getHuaweiHistoryMonthly(req.body, connection)
        success(result)
    } catch (err) {
        error(err)
    }
})


module.exports = Task 
