const { authJwt } = require("../../middlewares");
const { ZoneController } = require('../../controllers');

module.exports = function (app) {
    app.post('/zone/getZoneBy', authJwt.verifyToken, ZoneController.getZoneBy);
    app.post('/zone/getZoneById', authJwt.verifyToken, ZoneController.getZoneById);
    app.post('/zone/getZoneByDropdown', authJwt.verifyToken, ZoneController.getZoneByDropdown);
};
