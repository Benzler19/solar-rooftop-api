const { authJwt } = require("../../middlewares");
const { ProjectController } = require('../../controllers');

module.exports = function (app) {
    app.post('/project/getProjectBy', authJwt.verifyToken, ProjectController.getProjectBy);
    app.post('/project/getProjectById', authJwt.verifyToken, ProjectController.getProjectById);
    app.post('/project/insertProject',  authJwt.verifyToken, ProjectController.insertProject);
    app.post('/project/updateProjectById', authJwt.verifyToken,  ProjectController.updateProjectById);
    app.post('/project/deleteProjectById', authJwt.verifyToken, ProjectController.deleteProjectById);
};
