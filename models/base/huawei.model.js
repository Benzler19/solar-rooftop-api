const db = require("../../configs/db.json")
const { v4: uuidv4 } = require('uuid');
const mTools = require("../../role/tools")
const stationUUIDHelper = require("../../role/check-station")
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
Task.getHuaweiInverterBy = function getHuaweiInverterBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_inverter AS tb1 
                WHERE true 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiDetailTodayBy = function getHuaweiDetailTodayBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_detail_day AS tb1 
                WHERE true 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiById = function getHuaweiById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT *
      FROM ${db["base"]}.tb_huawei AS tb 
      WHERE huawei_id = ${connection.escape(data.huawei_id)}`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        });
    });
};

Task.getHuaweiMeterBy = function getHuaweiMeterBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                  FROM ${db["base"]}.tb_meter AS tb1 
                  WHERE true 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiTodayBy = function getHuaweiTodayBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                  FROM ${db["base"]}.tb_today AS tb1 
                  WHERE true 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiStationBy = function getHuaweiStationBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                  FROM ${db["base"]}.tb_station AS tb1 
                  WHERE true 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiMonthBy = function getHuaweiMonthBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `
            SELECT 
            tb1.* 
            FROM ${db["base"]}.tb_month AS tb1 
            WHERE 1 
            `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiMapBy = function getHuaweiMapBy(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `
           	SELECT 
            tb1.*,
            tb2.active_power AS active_power_inverter,
            tb3.active_power AS active_power_meter,
            tb3.meter_status
                FROM ${db["base"]}.tb_station AS tb1 
            LEFT JOIN ${db["base"]}.tb_inverter AS tb2 ON tb1.station_code = tb2.station_code
            LEFT JOIN ${db["base"]}.tb_meter AS tb3 ON tb1.station_code = tb3.station_code
                WHERE 1
            `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiElecBy = function getHuaweiElecBy(data, connection) {
    var str = "";
    if (data.zone) {
        str = `AND tb4.zone = "${data.zone}"`;
    }
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT
         tb4.zone,
        FORMAT(SUM(tb2.active_power), 3) AS total_power_inverter,
        FORMAT(SUM(tb3.active_power) / -1000, 3) AS total_power_meter,
        FORMAT(AVG(tb2.active_power), 3) AS avg_inverter_power,
        FORMAT(AVG(tb3.active_power) / -1000, 3) AS avg_meter_power,
        FORMAT(SUM(tb2.active_power) + (SUM(tb3.active_power) / -1000), 3) AS total_combined_power,
        FORMAT(AVG(tb2.active_power) + AVG(tb3.active_power) / -1000, 3) AS total_avg_power
        FROM ${db["base"]}.tb_station AS tb1
        LEFT JOIN ${db["base"]}.tb_inverter AS tb2 ON tb1.station_code = tb2.station_code
        LEFT JOIN ${db["base"]}.tb_meter AS tb3 ON tb1.station_code = tb3.station_code
        LEFT JOIN ${db["base"]}.tb_zone AS tb4 ON tb1.district = tb4.district
        WHERE tb3.meter_status = 1 ${str}
        GROUP BY tb4.zone;
        `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiByZone = function getHuaweiElecBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str = "";
        if (data.zone) {
            if (Array.isArray(data.zone)) {
                const zones = data.zone.map(zone => `"${zone}"`).join(', ');
                str = `AND tb4.zone IN (${zones})`;
            } else {
                str = `AND tb4.zone = "${data.zone}"`;
            }
        }
        let sql = `
        SELECT tb4.zone, tb1.station_code, tb1.station_name, tb1.district, tb3.meter_status, tb2.dev_id AS dev_id_inverter, tb3.dev_id AS dev_id_meter,
        FORMAT(CASE WHEN tb3.meter_status = 1 THEN tb2.active_power ELSE 0 END, 3) AS inverter_power,
        FORMAT(CASE WHEN tb3.meter_status = 1 THEN tb3.active_power / -1000 ELSE 0 END, 3) AS meter_power,
        FORMAT(SUM(CASE WHEN tb3.meter_status = 1 THEN tb2.active_power ELSE 0 END) + SUM(CASE WHEN tb3.meter_status = 1 THEN tb3.active_power / -1000 ELSE 0 END), 3) AS total_power
        FROM ${db["base"]}.tb_station AS tb1 
        LEFT JOIN ${db["base"]}.tb_inverter AS tb2 ON tb2.station_code = tb1.station_code
        LEFT JOIN ${db["base"]}.tb_meter AS tb3 ON tb3.station_code = tb1.station_code
        LEFT JOIN ${db["base"]}.tb_zone AS tb4 ON tb4.district = tb1.district
        WHERE 1 ${str}
        GROUP BY tb4.zone, tb1.station_code, tb1.station_name, tb1.district, tb3.meter_status, inverter_power, meter_power, dev_id_inverter, dev_id_meter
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

Task.getHuaweiInverterById = function getHuaweiInverterById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_inverter AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiMeterById = function getHuaweiMeterById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_meter AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiMonthById = function getHuaweiMonthById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_month AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiTodayById = function getHuaweiTodayById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_today AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiDetailTodayById = function getHuaweiDetailTodayById(data, connection) {
    return new Promise((resolve, reject) => {

        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_detail_day AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} 
                `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiHistoryById = function getHuaweiHistoryById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_history AS tb1 
                WHERE dev_id_meter = ${connection.escape(data.dev_id_meter)} 
                AND dev_id_inverter = ${connection.escape(data.dev_id_inverter)}`;

        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
}

Task.getHuaweiStationById = function getHuaweiStationById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT tb1.* 
                FROM ${db["base"]}.tb_station AS tb1 
                WHERE station_code = ${connection.escape(data.station_code)} `;

        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
}

Task.getHuaweiReportZoneById = function getHuaweiReportZoneById(data, connection) {
    return new Promise((resolve, reject) => {
        let str = "";
        if (data.zone) {
            if (Array.isArray(data.zone)) {
                const zones = data.zone.map(zone => `"${zone}"`).join(', ');
                str = `AND tb5.zone IN (${zones})`;
            } else {
                str = `AND tb5.zone = "${data.zone}"`;
            }
        }
        let sql = `
        SELECT 
        tb1.create_date,
        tb5.zone,
        SUM(tb1.active_power_meter) AS sum_meter,         
        SUM(tb1.active_power_inverter) AS sum_inverter,  
        SUM(tb1.sum_active_power) AS sum_power,       
        tb5.district
        FROM solar_rooftop_db.tb_history AS tb1
        LEFT JOIN solar_rooftop_db.tb_inverter AS tb2 ON tb1.dev_id_inverter = tb2.dev_id
        LEFT JOIN solar_rooftop_db.tb_meter AS tb3 ON tb1.dev_id_meter = tb3.dev_id
        LEFT JOIN solar_rooftop_db.tb_station AS tb4 ON tb2.station_code = tb4.station_code
        LEFT JOIN solar_rooftop_db.tb_zone AS tb5 ON tb4.district = tb5.district
        WHERE 1 ${str}
        GROUP BY tb1.create_date, tb5.zone, tb5.district
        ORDER BY tb1.create_date
        `
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err })
            } else {
                resolve({ data: res, require: true })
            }
        })
    })
}

Task.getHuaweiHistoryMonthly = function getHuaweiHistoryMonthly(data, connection) {
    let start_date = new Date(data.start_month);
    let end_date = new Date(data.end_month);
    let start_month = ("0" + (start_date.getMonth() + 1)).slice(-2);
    let end_month = ("0" + (end_date.getMonth() + 1)).slice(-2);
    let start_year = start_date.getFullYear()
    let end_year = end_date.getFullYear()
    const start_format = `'${start_month}-${start_year}'`
    const end_format = `'${end_month}-${end_year}'`
    return new Promise((resolve, reject) => {
        let sql = `SELECT  DATE_FORMAT(DATE(tb1.create_date), '%d') AS date, DATE_FORMAT(STR_TO_DATE(tb1.create_ref, '%m/%d/%Y, %r'), '%m-%Y') AS month, 
                FORMAT(tb1.self_use_power, 3) AS self_use_power, 
                FORMAT(tb1.buy_power, 3) AS buy_power, 
                FORMAT(tb1.use_power, 3) AS use_power, tb2.unit, FORMAT(tb1.self_use_power * tb2.unit, 2) AS save_money,
                FORMAT((tb1.buy_power/24) * tb2.unit, 2) AS electric_bill
                FROM ${db["base"]}.tb_month AS tb1
                LEFT JOIN tb_station as tb2 on tb2.station_code = tb1.station_code 
                WHERE tb1.station_code = ${connection.escape(data.station_code)} 
                AND DATE_FORMAT(STR_TO_DATE(tb1.create_ref, '%m/%d/%Y, %r'), '%m-%Y') >= ${start_format} AND DATE_FORMAT(STR_TO_DATE(tb1.create_ref, '%m/%d/%Y, %r'), '%m-%Y') <= ${end_format} 
                ORDER BY tb1.create_date ASC`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
}

module.exports = Task