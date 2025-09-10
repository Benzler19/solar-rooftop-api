const { authJwt } = require("../../middlewares");

const {
  DeviceController,
  ElectionController,
  ZoneController,
  SubUnitController,
  SubordinateController,
  CandidateController,
  SubordinateScoreController,
  ContactController,
  ProjectController,
} = require("../../controllers");

module.exports = function (app) {
  //Device
  app.post("/device/getDeviceBy", authJwt.verifyToken, DeviceController.getDeviceBy);
  app.post("/device/getDeviceById", authJwt.verifyToken, DeviceController.getDeviceById);
  app.post("/device/insertDevice", authJwt.verifyToken, DeviceController.insertDevice);
  app.post("/device/updateDeviceById", authJwt.verifyToken, DeviceController.updateDeviceById);
  app.post("/device/deleteDeviceById", authJwt.verifyToken, DeviceController.deleteDeviceById);
  //deviceHistory

  //Contact
  app.post("/contact/getcontactBy",  ContactController.getContactBy);
  app.post("/contact/insertcontact", ContactController.insertContact);
  //ContactHistory
  app.post("/project/getprojectBy",  ProjectController.getProjectBy);
  app.post("/project/insertproject", ProjectController.insertProject);

};
