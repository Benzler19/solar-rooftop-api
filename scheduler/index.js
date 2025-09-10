const loginScheduler = require('./login.scheduler');

const initSchedulers = () => {
  loginScheduler.scheduleTask();
};

module.exports = {
  initSchedulers,
};
