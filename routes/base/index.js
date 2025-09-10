module.exports = (app) => {
    require('./base.routes')(app)
    require('./contact.route')(app)
    require('./project.routes')(app)
    require('./huawei.route')(app)
    require('./zone.route')(app)
    require('./solar.route')(app)
}