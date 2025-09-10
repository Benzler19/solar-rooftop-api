const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
Task.getContactBy = function getContactBy(data, connection) {
  return new Promise((resolve, reject) => {
    
    let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_contact AS tb1 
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
Task.insertContact = function insertContact(data, connection) {
    return new Promise((resolve, reject) => {
        let contact_id = uuidv4()
      let sql = `INSERT INTO ${db["base"]}.tb_contact SET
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
  
  Task.getContactById = function getContactById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT *
      FROM ${db["base"]}.tb_contact AS tb 
      WHERE contact_id = ${connection.escape(data.contact_id)}`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      });
    });
  };

  Task.updateContactById = function updateContactById(data, connection) {
    console.log('data', data)
    return new Promise((resolve, reject) => {
      let sql = `UPDATE ${db["base"]}.tb_contact SET 
          name = ${connection.escape(data.name)},
          subject = ${connection.escape(data.subject)},
          phonenum = ${connection.escape(data.phonenum)},
          email = ${connection.escape(data.email)},
          detail = ${connection.escape(data.detail)},
          status = ${connection.escape(data.status)},
          update_date = now(),
          update_by = ${connection.escape(data.update_by)}
          WHERE contact_id = ${connection.escape(data.contact_id)}`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  }

  Task.deleteContactById = function deleteContactById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `DELETE FROM ${db["base"]}.tb_contact WHERE contact_id = '${data.contact_id}'`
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