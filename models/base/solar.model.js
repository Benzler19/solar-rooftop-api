// models/base/solar.model.js
const db = require("../../configs/solar.db.json");

const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getSolarBy = function getSolarBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.datetime,
        tb2.project_id,
        tb2.device_lat,
        tb2.device_lng,
        tb3.project_name
        FROM ${db["base"]}.lampdata AS tb1 
        LEFT JOIN ${db["base"]}.devices AS tb2 ON tb1.Node_ID = tb2.project_id
        LEFT JOIN ${db["base"]}.projects AS tb3 ON tb1.Node_ID = tb3.project_id
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getSolarDeviceBy = function getSolarDeviceBy(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.project_id,
        tb1.device_id,
        tb1.device_lat,
        tb1.device_lng,
        CASE 
          WHEN SUBSTRING(tb3.datetime, 12, 2) = '24' 
          THEN CONCAT(
          DATE_FORMAT(DATE_ADD(STR_TO_DATE(SUBSTRING(tb3.datetime, 1, 10), '%Y-%m-%d'), INTERVAL 1 DAY), '%Y-%m-%d'),
          ' 00:00:00'
        )
        ELSE tb3.datetime
        END AS datetime
        FROM ${db["base"]}.devices AS tb1
        INNER JOIN (
          SELECT Node_ID, datetime
          FROM ${db["base"]}.lampdata
          GROUP BY Node_ID
        ) AS tb3 ON tb1.project_id = tb3.Node_ID
        `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getSolarById = function getSolarById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT * FROM ${db["base"]}.lampdata AS tb1 
        WHERE tb1.id = 
        ${connection.escape(data.id)}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

module.exports = Task;
