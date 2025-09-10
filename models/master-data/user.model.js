// models/base/user.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const saltRounds = 10;
const bcrypt = require("bcrypt");


const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
Task.getUserBy = function getUserBy(data, connection) {
  let str_repass = "";
  if (data.username != "" && data.username != null) {
    str_repass += `AND username = ${connection.escape(data.username)}`;
  }
  return new Promise((resolve, reject) => {
    let sql = `
    SELECT 
    tb1.*,
    tb2.role_name
    FROM ${db["base"]}.tb_user AS tb1
    LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
    where 1
    ${str_repass}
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

Task.getUserById = function getUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
        SELECT 
        tb1.*,
        tb2.role_name
        FROM ${db["base"]}.tb_user AS tb1
        LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
        WHERE tb1.user_id = 
        ${connection.escape(data.user_id)}`;

    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertUser = function insertUser(data, connection) {
  return new Promise((resolve, reject) => {
    const user_id = uuidv4();
    bcrypt.hash(data.password, saltRounds, function (err, hashedPassword) {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        let sql = `INSERT INTO ${db["base"]}.tb_user SET 
                    user_id = ${connection.escape(user_id)}, 
                    username = ${connection.escape(data.username)}, 
                    password = ${connection.escape(hashedPassword)}, 
                    first_name = ${connection.escape(data.first_name)}, 
                    last_name = ${connection.escape(data.last_name)}, 
                    role_id = ${connection.escape(data.role_id)},
                    station_code = ${connection.escape(data.station_code)}
                    `;
        connection.query(sql, function (err, res) {
          if (err) {
            reject({ data: [], require: false, err: err });
          } else {
            resolve({ data: [], require: true });
          }
        });
      }
    });
  });
};

Task.checkLogin = function checkLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `
               SELECT 
                tb1.user_id,
                tb1.username,
                tb1.password,
                tb1.first_name,
                tb1.last_name,
                tb1.role_id,
                tb1.station_code,
                tb4.zone,
                tb4.district,
                tb5.dev_id AS dev_id_meter,
                tb6.dev_id AS dev_id_inverter
                FROM ${db["base"]}.tb_user AS tb1 
                LEFT JOIN ${db["base"]}.tb_role AS tb2 ON tb1.role_id = tb2.role_id
                LEFT JOIN ${db["base"]}.tb_station AS tb3 ON tb1.station_code = tb3.station_code
                LEFT JOIN ${db["base"]}.tb_zone AS tb4 ON tb3.district = tb4.district
                LEFT JOIN ${db["base"]}.tb_meter AS tb5 ON tb1.station_code = tb5.station_code
                LEFT JOIN ${db["base"]}.tb_inverter AS tb6 ON tb1.station_code = tb6.station_code
                WHERE username = ${connection.escape(data.username)};
              `
    connection.query(sql, function (err, res) {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        if (res.length === 0) {
          resolve({ data: [], require: false, err: "User not found" })
        } else {
          const hashedPassword = res[0].password
          bcrypt.compare(data.password, hashedPassword, function (err, match) {
            if (err) {
              reject({ data: [], require: false, err: err })
            } else if (!match) {
              resolve({ data: [], require: false, err: "Incorrect password" })
            } else {
              res[0].password = "อยากขาวทักแชท"
              resolve({ data: res, require: true })
            }
          })
        }
      }
    })
  })
}

Task.updateUserById = function updateUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let str_repass = "";
    if (data.password != "" && data.password != null) {
      let newPass = bcrypt.hashSync(data.password, saltRounds);
      str_repass += `password = ${connection.escape(newPass)},`;
    }

    let sql = `
      UPDATE ${db["base"]}.tb_user SET 
      username = ${connection.escape(data.username)}, 
      ${str_repass}
      first_name = ${connection.escape(data.first_name)}, 
      last_name = ${connection.escape(data.last_name)},
      role_id = ${connection.escape(data.role_id)},
      station_code = ${connection.escape(data.station_code)}
      WHERE user_id = ${connection.escape(data.user_id)}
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


Task.deleteUserById = function deleteUserById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_user WHERE user_id = ${connection.escape(data.user_id)}`;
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