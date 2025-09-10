const db = require("../../configs/db.json")

const Task = function (task) {
  this.task = task.task
}
Task.getZoneBy = function getZoneBy(data, connection) {
  return new Promise((resolve, reject) => {
    
    let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_zone AS tb1 
                WHERE 1 
                ORDER BY tb1.zone_table_uuid ASC`
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}
  
  Task.getZoneById = function getZoneById(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT tb1.district
      FROM ${db["base"]}.tb_zone AS tb1
      WHERE zone = ${connection.escape(data.zone)}
      ORDER BY tb1.zone_table_uuid ASC`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      });
    });
  };

  Task.getZoneByDropdown = function getZoneByDropdown(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT tb1.zone, tb1.district, tb2.station_code, tb2.station_name
      FROM ${db["base"]}.tb_zone AS tb1
      LEFT JOIN tb_station AS tb2 ON tb2.district = tb1.district`
      connection.query(sql, (err, res) => {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      });
    });
  };

  module.exports = Task