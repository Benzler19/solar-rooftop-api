const { authJwt } = require("../../middlewares");
const { DashboardController } = require('../../controllers');

module.exports = function (app) {
    app.post('/dashboard/getDashboardBy', authJwt.verifyToken, DashboardController.getDashboardBy);
    app.post('/dashboard/getDashboardById', authJwt.verifyToken, DashboardController.getDashboardById);
    app.post('/dashboard/insertDashboard', authJwt.verifyToken, DashboardController.insertDashboard);
    app.post('/dashboard/updateDashboardById', authJwt.verifyToken,  DashboardController.updateDashboardById);
    app.post('/dashboard/deleteDashboardById', authJwt.verifyToken, DashboardController.deleteDashboardById);
};
