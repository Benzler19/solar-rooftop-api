const { authJwt } = require("../../middlewares");
const { ContactController } = require('../../controllers');

module.exports = function (app) {
    app.post('/contact/getContactBy', authJwt.verifyToken, ContactController.getContactBy);
    app.post('/contact/getContactById', authJwt.verifyToken, ContactController.getContactById);
    app.post('/contact/insertContact', authJwt.verifyToken, ContactController.insertContact);
    app.post('/contact/updateContactById', authJwt.verifyToken,  ContactController.updateContactById);
    app.post('/contact/deleteContactById', authJwt.verifyToken, ContactController.deleteContactById);
};
