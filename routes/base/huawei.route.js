const { authJwt } = require("../../middlewares");
const { HuaweiController } = require('../../controllers');

module.exports = function (app) {
    app.post('/huawei/getHuaweiBy', authJwt.verifyToken, HuaweiController.getHuaweiBy);
    app.post('/huawei/getHuaweiInverterBy', authJwt.verifyToken, HuaweiController.getHuaweiInverterBy);
    app.post('/huawei/getHuaweiDetailTodayBy', authJwt.verifyToken, HuaweiController.getHuaweiDetailTodayBy);
    app.post('/huawei/getHuaweiMeterBy', authJwt.verifyToken, HuaweiController.getHuaweiMeterBy);
    app.post('/huawei/getHuaweiTodayBy', authJwt.verifyToken,  HuaweiController.getHuaweiTodayBy);
    app.post('/huawei/getHuaweiById', authJwt.verifyToken, HuaweiController.getHuaweiById);
    app.post('/huawei/getHuaweiMonthBy', authJwt.verifyToken, HuaweiController.getHuaweiMonthBy);
    app.post('/huawei/getHuaweiMapBy', authJwt.verifyToken, HuaweiController.getHuaweiMapBy);
    app.post('/huawei/getHuaweiElecBy', authJwt.verifyToken, HuaweiController.getHuaweiElecBy);
    app.post('/huawei/getHuaweiStationBy', authJwt.verifyToken, HuaweiController.getHuaweiStationBy);
    app.post('/huawei/getHuaweiByZone', authJwt.verifyToken, HuaweiController.getHuaweiByZone);
    app.post('/huawei/getHuaweiInverterById', HuaweiController.getHuaweiInverterById);
    app.post('/huawei/getHuaweiMeterById', HuaweiController.getHuaweiMeterById);
    app.post('/huawei/getHuaweiMonthById', HuaweiController.getHuaweiMonthById);
    app.post('/huawei/getHuaweiTodayById', HuaweiController.getHuaweiTodayById);
    app.post('/huawei/getHuaweiDetailTodayById', HuaweiController.getHuaweiDetailTodayById);
    app.post('/huawei/getHuaweiHistoryById', HuaweiController.getHuaweiHistoryById);
    app.post('/huawei/getHuaweiStationById', HuaweiController.getHuaweiStationById);
    app.post('/huawei/getHuaweiPowerById', HuaweiController.getHuaweiPowerById);
    app.post('/huawei/getHuaweiReportZoneById', HuaweiController.getHuaweiReportZoneById);
    app.post('/huawei/getHuaweiHistoryMonthly', HuaweiController.getHuaweiHistoryMonthly);
};
