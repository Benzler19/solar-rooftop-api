const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getDashboardBy = function getDashboardBy(data, connection) {
  return new Promise((resolve, reject) => {
    
    let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_dashboard AS tb1 
                WHERE true 
                ORDER BY create_date ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.insertDashboard = function insertDashboard(data, connection) {
  return new Promise((resolve, reject) => {
      let contact_id = uuidv4()
    let sql = `INSERT INTO ${db["base"]}.tb_dashboard SET
               contact_id = ${connection.escape(contact_id)},
               name = ${connection.escape(data.name)},
               subject = ${connection.escape(data.subject)},
               phonenum = ${connection.escape(data.phonenum)},
               email = ${connection.escape(data.email)},
               detail = ${connection.escape(data.detail)},
               status = ${connection.escape(data.status)},
               create_date = now()
               `;

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { contact_id }, require: true });
      }
    });
  });
};

Task.updateDashboardById = function updateDashboardById(data, connection) {
  console.log('data', data)
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_dashboard SET 
        name = ${connection.escape(data.name)},
        subject = ${connection.escape(data.subject)},
        phonenum = ${connection.escape(data.phonenum)},
        email = ${connection.escape(data.email)},
        detail = ${connection.escape(data.detail)},
        status = ${connection.escape(data.status)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE dashboard_id = ${connection.escape(data.dashboard_id)}`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
Task.deleteDashboardById = function deleteDashboardById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_dashboard WHERE dashboard_id = '${data.contact_id}'`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task
