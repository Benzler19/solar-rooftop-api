const { authJwt } = require("../../middlewares");
const { SolarController } = require('../../controllers');

module.exports = function (app) {
    app.post('/solar/getSolarBy',  SolarController.getSolarBy);
    app.post('/solar/getSolarDeviceBy',  SolarController.getSolarDeviceBy);
    app.post('/solar/getSolarById', authJwt.verifyToken, SolarController.getSolarById);
    app.post('/solar/getSolarById', authJwt.verifyToken, SolarController.getSolarById);
};