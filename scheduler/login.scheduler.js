const cron = require("node-cron");
const mysql = require("mysql");
const axios = require('axios');
const db = require("../configs/db.json");
const { v4: uuidv4 } = require('uuid');

let xsfr_token
let data_hour = [];
let data_month = []
let data_todays = [];
let data_history_meter = [];
let data_history_inverter = [];

const setDataHour = (data) => {
  data_hour = data;
};
const setDataMonth = (data) => {
  data_month = data;
};
const setDataToday = (data) => {
  data_todays = data;
};
const setDataHistoryMeter = (data) => {
  data_history_meter = data;
};
const setDataHistoryInverter = (data) => {
  data_history_inverter = data;
};

// Create a MySQL connection pool
const pool = mysql.createPool({
  timezone: "+7:00",
  connectionLimit: 10,
  host: "183.88.214.11",
  user: "bigdata_dev",
  port: 3309,
  password: "Thaiakitech",
  database: db.base,
  charset: "utf8mb4",
  acquireTimeout: 3000,
  multipleStatements: true,
});

const scheduleTask = () => {
  cron.schedule("30 * * * *", async () => {
    const apiLogin = 'https://sg5.fusionsolar.huawei.com/thirdData/login';
    const headersLogin = {
      'xsrf-token': 'n-88th3x05iqpidcum7z87sati48iqdgeplcg67z5gmpph2oqrqpbv47jxbs2pdf3yuprvjzvwpchhsabtlcjwlho6ntld6nldheam6ls9vslc6mnw07tguorxrzs71gg6'
    };
    const bodyLogin = {
      userName: 'admindev',
      systemCode: '@dm1nt@Dev'
    };

    try {
      // Login to get the xsrf-token
      const loginResponse = await axios.post(apiLogin, bodyLogin, { headers: headersLogin });
      xsfr_token = loginResponse.headers['xsrf-token'];  //xsrf-token
      console.log('xsfr_token :>> ', xsfr_token);
      const headersDevice = {
        'xsrf-token': xsfr_token
      };
      console.log('------------------------------------------------------- Login -------------------------------------------------------')
      const apiDetailDay = 'https://sg5.fusionsolar.huawei.com/thirdData/getStationRealKpi';
      const bodyDetailDay = {
        stationCodes: 'NE=52601491'
      };

      const detailDayResponse = await axios.post(apiDetailDay, bodyDetailDay, { headers: headersDevice });
      console.log('------------------------------------------------------ Detail Day ------------------------------------------------------')
      const detailDay = detailDayResponse.data.data;
      console.log('detailDay :>> ', detailDay);
      pool.getConnection((err, connection) => {
        if (err) {
          console.error("Error getting MySQL connection:", err);
          return;
        }
        detailDay.forEach((item) => {
          const { total_power, day_power } = item.dataItemMap;
          const { stationCode } = item;
          console.log("Data to be updated DetailDay:", {
            total_power,
            day_power,
            stationCode
          });
          let sql = `
              UPDATE ${db["base"]}.tb_detail_day SET 
              total_power = ${mysql.escape(total_power)},
              day_power = ${mysql.escape(day_power)},
              create_date = now()
              WHERE station_code = ${connection.escape(stationCode)}
              `;
          connection.query(sql, (err, res) => {
            if (err) {
              console.error("Database update detail today failed:", err);
            } else {
              console.log("Database updated detail today successfully for devId:", stationCode);
            }
          });
        });
      });


      // Hour request
      // const collectTimeCurrent = Date.now().toString();
      // const apiDataHour = 'https://sg5.fusionsolar.huawei.com/thirdData/getKpiStationHour';
      // const bodyDataHour = {
      //   stationCodes: 'NE=52601491',
      //   collectTime: collectTimeCurrent
      // };
      // const hourResponse = await axios.post(apiDataHour, bodyDataHour, { headers: headersDevice });
      // const data = hourResponse.data.data;
      // setDataHour(data);

      // const now = new Date(); // Current time
      // const hoursAgo = new Date(now.getTime() - 8 * 60 * 60 * 1000);
      // if (Array.isArray(data_hour) && data_hour.length > 0) {
      //   pool.getConnection((err, connection) => {
      //     if (err) {
      //       console.error("Error getting MySQL connection:", err);
      //       return;
      //     }

      //     data_hour.forEach((item) => {
      //       const { use_power, buyPower, selfUsePower, reduction_total_co2 } = item.dataItemMap;
      //       const { stationCode, collectTime } = item;
      //       let hour_ID = uuidv4();
      //       const collectDate = new Date(collectTime);

      //       // Check if collectTime is within the past 8 hours
      //       if (collectTime >= hoursAgo.getTime() && collectTime <= now.getTime()) {
      //         console.log('count update');

      //         const thailandTime = new Intl.DateTimeFormat('en-US', {
      //           timeZone: 'Asia/Bangkok',
      //           year: 'numeric',
      //           month: '2-digit',
      //           day: '2-digit',
      //           hour: '2-digit',
      //           minute: '2-digit',
      //           second: '2-digit'
      //         }).format(collectDate);

      //         const sql = `
      //         INSERT INTO ${db["base"]}.tb_hour SET 
      //         hour_table_uuid = ${connection.escape(hour_ID)},
      //         station_code = ${connection.escape(stationCode)},
      //         use_power = ${connection.escape(use_power)},
      //         buy_power = ${connection.escape(buyPower)},
      //         self_use_power = ${connection.escape(selfUsePower)},
      //         co2 = ${connection.escape(reduction_total_co2)},
      //         collect_time = ${connection.escape(collectTime)},
      //         create_ref = ${connection.escape(thailandTime)},
      //         create_date = NOW()
      //       `;

      //         connection.query(sql, (err, res) => {
      //           if (err) {
      //             console.error("Database insert failed for collectTime:", collectTime, "Error:", err);
      //           } else {
      //             console.log("Database insertd successfully for collectTime:", collectTime);
      //           }
      //         });
      //       }
      //     });
      //     connection.release();
      //   });
      // } else {
      //   console.error("No data available or data is not an array. Data:", data_hour);
      // }

      //  Device 38 request
      const apiInverter = 'https://sg5.fusionsolar.huawei.com/thirdData/getDevRealKpi';
      const bodyInverter = {
        devIds: '1000000052601493',
        devTypeId: '38'
      };
      const inverterResponse = await axios.post(apiInverter, bodyInverter, { headers: headersDevice });
      const dataInverter = inverterResponse.data.data;
      console.log('------------------------------------------------------- Inverter -------------------------------------------------------')
      console.log('inverter :>> ', dataInverter);
      pool.getConnection((err, connection) => {
        if (err) {
          console.error("Error getting MySQL connection:", err);
          return;
        }
        dataInverter.forEach((item) => {
          const {
            devId,
            dataItemMap: {
              active_power,
              day_cap,
              total_cap
            }
          } = item;
          console.log("Data to be updated Inverter:", {
            devId,
            active_power,
            day_cap,
            total_cap
          });
          let sql = `
              UPDATE ${db["base"]}.tb_inverter SET 
              active_power = ${mysql.escape(active_power)},
              day_cap = ${mysql.escape(day_cap)},
              total_cap = ${mysql.escape(total_cap)},
              create_date = now()
              WHERE dev_id = ${connection.escape(devId)}`;
          connection.query(sql, (err, res) => {
            if (err) {
              console.error("Database update inverter failed:", err);
            } else {
              console.log("Database updated inverter successfully for devId:", devId);
            }
          });
        });
      });

      // Device 47 request
      const apiMeter = 'https://sg5.fusionsolar.huawei.com/thirdData/getDevRealKpi';
      const bodyMeter = {
        devIds: '1000000052601495',
        devTypeId: '47'
      };
      const meterResponse = await axios.post(apiMeter, bodyMeter, { headers: headersDevice });
      const dataMeter = meterResponse.data.data;

      console.log('------------------------------------------------------- Meter -------------------------------------------------------')
      console.log('meter :>> ', dataMeter);
      if (Array.isArray(dataMeter)) {
        pool.getConnection((err, connection) => {
          if (err) {
            console.error("Error getting MySQL connection:", err);
            return;
          }
          dataMeter.forEach((item) => {
            const {
              devId,
              dataItemMap: {
                active_power,
                meter_status
              }
            } = item;
            console.log("Data to be updated Meterr:", {
              devId,
              active_power,
              meter_status,
            });
            let sql = `
                      UPDATE ${db["base"]}.tb_meter SET 
                      active_power = ${mysql.escape(active_power)},
                      meter_status = ${mysql.escape(meter_status)},
                      create_date = now()
                      WHERE dev_id = ${connection.escape(devId)}`;

            connection.query(sql, (err, res) => {
              if (err) {
                console.error("Database update 47 failed:", err);
              } else {
                console.log("Database updated meter successfully for devId:", devId);
              }
            });
          });

          connection.release();
        });
      } else {
        console.error('Expected an array but got:', dataMeter);
      }
    } catch (error) {
      console.error('Error:', error.response ? error.response.data : error.message);
    }
  });

  cron.schedule("35 * * * *", async () => {
    const apiLogin = 'https://sg5.fusionsolar.huawei.com/thirdData/login';
    const headersLogin = {
      'xsrf-token': 'x-pgtgum45hgpdqnqkml6ocalc5jpe1j9cphk8fttelgqonxrwk73wjwk52mqkfxbyjxbtiknwircavxtdo90a1ibz08vtmrvw9cpgpihivtqqtck8aoju7z7svwupo8c9'
    };
    const bodyLogin = {
      userName: 'admindev',
      systemCode: '@dm1nt@Dev'
    };

    try {
      // Login to get the xsrf-token
      const loginResponse = await axios.post(apiLogin, bodyLogin, { headers: headersLogin });
      const xsfr_token = loginResponse.headers['xsrf-token'];  //xsrf-token
      console.log('xsfr_token :>> ', xsfr_token);
      const headerToday = {
        'xsrf-token': xsfr_token
      };

      // Today request
      const collectTimeCurrent = Date.now().toString();
      const apiDataToday = 'https://sg5.fusionsolar.huawei.com/thirdData/getKpiStationDay';
      const bodyDataToday = {
        stationCodes: 'NE=52601491',
        collectTime: collectTimeCurrent
      };
      const todayResponse = await axios.post(apiDataToday, bodyDataToday, { headers: headerToday });
      const dataToday = todayResponse.data.data;
      console.log('------------------------------------------------------- Today -------------------------------------------------------')
      console.log('dataToday :>> ', dataToday);
      setDataToday(dataToday);
      if (Array.isArray(data_todays) && data_todays.length > 0) {
        const groupedData = data_todays.reduce((acc, item) => {
          const { stationCode, collectTime } = item;
          if (!acc[stationCode] || acc[stationCode].collectTime < collectTime) {
            acc[stationCode] = item;
          }
          return acc;
        }, {});

        const filteredData = Object.values(groupedData);

        pool.getConnection((err, connection) => {
          if (err) {
            console.error("Error getting MySQL connection:", err);
            return;
          }

          filteredData.forEach((item) => {
            const { use_power, buyPower, selfUsePower, reduction_total_co2, inverter_power, ongrid_power } = item.dataItemMap;
            const { stationCode, collectTime } = item;
            const collectDate = new Date(collectTime);
            const thailandTime = collectDate.toLocaleString('en-US', { timeZone: 'Asia/Bangkok' });
            console.log("Data to be updated Today:", {
              stationCode,
              use_power,
              buyPower,
              selfUsePower,
              reduction_total_co2,
              inverter_power,
              ongrid_power,
              collectTime,
              thailandTime
            });
            const sql = `
              UPDATE ${db["base"]}.tb_today SET 
              use_power = ${connection.escape(use_power)},
              buy_power = ${connection.escape(buyPower)},
              self_use_power = ${connection.escape(selfUsePower)},
              co2 = ${connection.escape(reduction_total_co2)},
              inverter_power = ${connection.escape(inverter_power)},
              ongrid_power = ${connection.escape(ongrid_power)},
              collect_time = ${connection.escape(collectTime)},
              create_ref = ${connection.escape(thailandTime)},
              create_date = now()
              WHERE station_code = ${connection.escape(stationCode)}
            `;

            connection.query(sql, (err, res) => {
              if (err) {
                console.error("Database update Today failed for collectTime:", collectTime, "Error:", err);
              } else {
                console.log("Database updated Today successfully for stationCode:", stationCode);
              }
            });
          });

          connection.release();
        });
      } else {
        console.error("No data available or data is not an array. Data:", data_todays);
      }
    } catch (error) {
      console.error('Error:', error.response ? error.response.data : error.message);
    }
  });

  cron.schedule("0 19 * * *", async () => {
    const apiLogin = 'https://sg5.fusionsolar.huawei.com/thirdData/login';
    const headersLogin = {
      'xsrf-token': 'n-88th3x05iqpidcum7z87sati48iqdgeplcg67z5gmpph2oqrqpbv47jxbs2pdf3yuprvjzvwpchhsabtlcjwlho6ntld6nldheam6ls9vslc6mnw07tguorxrzs71gg6'
    };
    const bodyLogin = {
      userName: 'admindev',
      systemCode: '@dm1nt@Dev'
    };
  
    try {
      // Login to get the xsrf-token
      const loginResponse = await axios.post(apiLogin, bodyLogin, { headers: headersLogin });
      const xsfr_token = loginResponse.headers['xsrf-token'];  // xsrf-token
      console.log('xsfr_token :>> ', xsfr_token);
      const headersEveryday = {
        'xsrf-token': xsfr_token
      };
  
      // Month request
      const apiDataMonth = 'https://sg5.fusionsolar.huawei.com/thirdData/getKpiStationMonth';
      const collectTime = Date.now().toString();
      const bodyDataMonth = {
        stationCodes: 'NE=52601491',
        collectTime: collectTime
      };
  
      const monthResponse = await axios.post(apiDataMonth, bodyDataMonth, { headers: headersEveryday });
      console.log('------------------------------------------------------- Month -------------------------------------------------------');
      const dataMonth = monthResponse.data.data;
      console.log('dataMonth :>> ', dataMonth);
  
      if (Array.isArray(dataMonth) && dataMonth.length > 0) {
        const mostRecentData = dataMonth.reduce((latest, item) => {
          return (!latest || item.collectTime > latest.collectTime) ? item : latest;
        }, null);
  
        if (mostRecentData) {
          const { use_power, buyPower, selfUsePower, reduction_total_co2 } = mostRecentData.dataItemMap;
          const { stationCode, collectTime } = mostRecentData;
          const month_ID = uuidv4();
          const collectDate = new Date(collectTime);
          const thailandTime = collectDate.toLocaleString('en-US', { timeZone: 'Asia/Bangkok' });
  
          console.log("Data to be inserted Month:", {
            month_ID,
            stationCode,
            use_power,
            buyPower,
            selfUsePower,
            reduction_total_co2,
            collectTime,
            thailandTime
          });
  
          const sql = `
            INSERT INTO ${db.base}.tb_month SET 
            month_table_uuid = ?,
            station_code = ?,
            use_power = ?,
            buy_power = ?,
            self_use_power = ?,
            reduction_total_co2 = ?,
            collect_time = ?,
            create_ref = ?,
            create_date = now()
          `;
  
          // Connect to database and insert data
          pool.getConnection((err, connection) => {
            if (err) {
              console.error("Error getting MySQL connection:", err);
              return;
            }
            connection.query(sql, [month_ID, stationCode, use_power, buyPower, selfUsePower, reduction_total_co2, collectTime, thailandTime], (err, res) => {
              if (err) {
                console.error("Database insert Month failed for collectTime:", collectTime, "Error:", err);
              } else {
                console.log("Database inserted Month successfully for collectTime:", collectTime);
              }
            });
  
            connection.release();
          });
        } else {
          console.error("No recent data found.");
        }
      } else {
        console.error("No data available or data is not an array. Data:", dataMonth);
      }
    } catch (error) {
      console.error('Error:', error.response ? error.response.data : error.message);
    }
  });
  

  // cron.schedule("0 */2 * * *", async () => {
  cron.schedule("0 0-23/2 * * *", async () => {
    const apiLogin = "https://sg5.fusionsolar.huawei.com/thirdData/login";
    const headersLogin = {
      "xsrf-token": "n-88th3x05iqpidcum7z87sati48iqdgeplcg67z5gmpph2oqrqpbv47jxbs2pdf3yuprvjzvwpchhsabtlcjwlho6ntld6nldheam6ls9vslc6mnw07tguorxrzs71gg6",
    };
    const bodyLogin = {
      userName: "admindev",
      systemCode: "@dm1nt@Dev",
    };

    try {
      const loginResponse = await axios.post(apiLogin, bodyLogin, { headers: headersLogin });
      const xsfr_token = loginResponse.headers["xsrf-token"];
      console.log('xsfr_token :>> ', xsfr_token);
      const headersHistory = {
        "xsrf-token": xsfr_token,
      };

      const fiveMinutesInMillis = 6 * 60 * 1000;
      const collectTime = (Date.now() - fiveMinutesInMillis).toString();
      const collectTimeCurrent = Date.now().toString();
      console.log('Start Time :>> ', collectTime);
      console.log('End Time :>> ', collectTimeCurrent);
      const apiDataHistoryMeter = "https://sg5.fusionsolar.huawei.com/thirdData/getDevHistoryKpi";
      const bodyDataHistoryMeter = {
        devIds: "1000000052601495",
        devTypeId: "47",
        startTime: collectTime,
        endTime: collectTimeCurrent,
      };
      const historyMeterResponse = await axios.post(apiDataHistoryMeter, bodyDataHistoryMeter, { headers: headersHistory });

      const apiDataHistoryInverter = "https://sg5.fusionsolar.huawei.com/thirdData/getDevHistoryKpi";
      const bodyDataHistoryInverter = {
        devIds: "1000000052601493",
        devTypeId: "38",
        startTime: collectTime,
        endTime: collectTimeCurrent,
      };
      const historyInverterResponse = await axios.post(apiDataHistoryInverter, bodyDataHistoryInverter, { headers: headersHistory });
      const historyMeter = historyMeterResponse.data.data || [];
      const historyInverter = historyInverterResponse.data.data || [];
      console.log('------------------------------------------------------- History -------------------------------------------------------')
      console.log('historyMeter :>> ', historyMeter);
      console.log('historyInverter :>> ', historyInverter);
      if (!Array.isArray(historyMeter) || !Array.isArray(historyInverter)) {
        console.error("Expected arrays for historyMeter or historyInverter.");
        return;
      }

      if (historyMeter.length === 0) {
        console.error("No data available for historyMeter.");
        return;
      }

      if (historyInverter.length === 0) {
        console.error("No data available for historyInverter.");
        return;
      }
      pool.getConnection((err, connection) => {
        if (err) {
          console.error("Error getting MySQL connection:", err);
          return;
        }

        historyMeter.forEach((mt, index) => {
          if (historyInverter[index]) {
            const inv = historyInverter[index];
            const active_power_meter = mt.dataItemMap?.active_power || null;
            const active_power_inverter = inv.dataItemMap?.active_power || null;
            const id_meter = mt?.devId || null;
            const id_inverter = inv?.devId || null;
            const { collectTime } = mt;

            if (active_power_meter === null || active_power_inverter === null || !collectTime || !id_meter || !id_inverter) {
              console.error("One or more required fields are missing.");
              return;
            }

            const history_ID = uuidv4();
            const collectDate = new Date(collectTime);
            const thailandTime = collectDate.toLocaleString("en-US", {
              timeZone: "Asia/Bangkok",
            });

            const cal_meter = (Number(active_power_meter) / -1000).toFixed(3);
            const sum = (Number(cal_meter) + Number(active_power_inverter)).toFixed(3);

            const sql = `
              INSERT INTO ${db["base"]}.tb_history SET 
              history_table_uuid = ${connection.escape(history_ID)},
              dev_id_meter = ${connection.escape(id_meter)},
              dev_id_inverter = ${connection.escape(id_inverter)},
              active_power_meter = ${connection.escape(cal_meter)},
              active_power_inverter = ${connection.escape(active_power_inverter.toString())},
              sum_active_power = ${connection.escape(sum)},
              collect_time = ${connection.escape(collectTime.toString())},
              create_ref = ${connection.escape(thailandTime)},
              create_date = NOW()
            `;
            connection.query(sql, (err, res) => {
              if (err) {
                console.error("Database insert failed for collectTime:", collectTime, "Error:", err.message);
              } else {
                console.log("Database inserted History successfully for collectTime:", collectTime);
              }
            });
          }
        });

        connection.release();
      });
    } catch (error) {
      console.error("Error:", error.response ? error.response.data : error.message);
    }
  });


};
module.exports = {
  scheduleTask,
  setXsrfToken: (token) => { xsfr_token = token; },
  getXsrfToken: () => xsfr_token
};
