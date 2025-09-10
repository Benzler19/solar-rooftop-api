// Models/base/room.service.js
const { HuaweiModel, ZoneModel } = require("../../models");

const Task = function (task) {
  this.task = task.task;
};

Task.getHuaweiBy = (data, connection) => HuaweiModel.getHuaweiBy(data, connection);
Task.getHuaweiById = (data, connection) => HuaweiModel.getHuaweiById(data, connection);
Task.getHuaweiDetailTodayBy = (data, connection) => HuaweiModel.getHuaweiDetailTodayBy(data, connection);
Task.getHuaweiInverterBy = (data, connection) => HuaweiModel.getHuaweiInverterBy(data, connection);
Task.getHuaweiMeterBy = (data, connection) => HuaweiModel.getHuaweiMeterBy(data, connection);
Task.getHuaweiTodayBy = (data, connection) => HuaweiModel.getHuaweiTodayBy(data, connection);
Task.getHuaweiMonthBy = (data, connection) => HuaweiModel.getHuaweiMonthBy(data, connection);
Task.getHuaweiMapBy = (data, connection) => HuaweiModel.getHuaweiMapBy(data, connection);
Task.getHuaweiElecBy = (data, connection) => HuaweiModel.getHuaweiElecBy(data, connection);
Task.getHuaweiStationBy = (data, connection) => HuaweiModel.getHuaweiStationBy(data, connection);
Task.getHuaweiByZone = async (data, connection) => {
  try {
    const zone = await ZoneModel.getZoneById(data, connection);
    const huawei = await HuaweiModel.getHuaweiByZone(data, connection);
    const avg = await HuaweiModel.getHuaweiElecBy(data, connection);
    const avg_zone = avg.data;
    const mergedData = await zone.data.map((zone) => {
      const station = huawei.data.filter((item) => item.district === zone.district);
      const total = station.reduce(
        (acc, item) => {
          acc.total_inverter_power += parseFloat(item.inverter_power) || 0;
          acc.total_meter_power += parseFloat(item.meter_power) || 0;
          acc.total_power += parseFloat(item.total_power) || 0;
          return acc;
        },
        {
          total_inverter_power: 0,
          total_meter_power: 0,
          total_power: 0,
        }
      );

      total.total_inverter_power = parseFloat(total.total_inverter_power.toFixed(3));
      total.total_meter_power = parseFloat(total.total_meter_power.toFixed(3));
      total.total_power = parseFloat(total.total_power.toFixed(3));

      return {
        ...zone,
        total_power: total ?? [],
        zones: station ?? [],
      };
    });

    mergedData.sort((a, b) => {
      const statusA = a.status ? parseInt(a.status.status) : 0;
      const statusB = b.status ? parseInt(b.status.status) : 0;
      return statusA - statusB;
    });

    return { avg_zone, data: mergedData };
  } catch (error) {
    console.log(error);
  }
};

// Task.getHuaweiByZone = (data, connection) => HuaweiModel.getHuaweiByZone(data, connection)
Task.getHuaweiInverterById = (data, connection) => HuaweiModel.getHuaweiInverterById(data, connection);
Task.getHuaweiMeterById = (data, connection) => HuaweiModel.getHuaweiMeterById(data, connection);
Task.getHuaweiMonthById = (data, connection) => HuaweiModel.getHuaweiMonthById(data, connection);
Task.getHuaweiTodayById = (data, connection) => HuaweiModel.getHuaweiTodayById(data, connection);
Task.getHuaweiDetailTodayById = (data, connection) => HuaweiModel.getHuaweiDetailTodayById(data, connection);
Task.getHuaweiHistoryById = (data, connection) => HuaweiModel.getHuaweiHistoryById(data, connection);
Task.getHuaweiStationById = (data, connection) => HuaweiModel.getHuaweiStationById(data, connection);
Task.getHuaweiPowerById = (data, connection) => HuaweiModel.getHuaweiByZone(data, connection);
Task.getHuaweiReportZoneById = (data, connection) => HuaweiModel.getHuaweiReportZoneById(data, connection);
// Task.getHuaweiHistoryMonthly = (data, connection) => HuaweiModel.getHuaweiHistoryMonthly(data, connection);

Task.getHuaweiHistoryMonthly = async (data, connection) => {
  try {
    const result = await HuaweiModel.getHuaweiHistoryMonthly(data, connection);
    const months = [];
    const start = new Date(data.start_month);
    const end = new Date(data.end_month);

    start.setDate(1); // Set to the first day of the start month
    while (start <= end) { 
      months.push(`${("0" + (start.getMonth() + 1)).slice(-2)}-${start.getFullYear()}`);
      start.setMonth(start.getMonth() + 1); // Move to the next month
    }
    
    const groupedData = {};

    months.forEach((month) => {
      groupedData[month] = {
        month: month,
        total: {
          total_self_use_power: 0,
          total_buy_power: 0,
          total_use_power: 0,
          total_save_money: 0,
          total_electric_bill: 0
        },
        history: []
      };
    });

    result.data.forEach((item) => {
      const month = `${item.month}`;
      if (groupedData[month]) {
        groupedData[month].history.push(item);

        groupedData[month].total.total_self_use_power += parseFloat(item.self_use_power.replace(/,/g, ""));
        groupedData[month].total.total_buy_power += parseFloat(item.buy_power.replace(/,/g, ""));
        groupedData[month].total.total_use_power += parseFloat(item.use_power.replace(/,/g, ""));
        groupedData[month].total.total_save_money += parseFloat(item.save_money.replace(/,/g, ""));
        groupedData[month].total.total_electric_bill += parseFloat(item.electric_bill.replace(/,/g, ""));
      }
    });

    const finalData = Object.values(groupedData).map((monthData) => ({
      month: monthData.month,
      total: {
        total_self_use_power: monthData.total.total_self_use_power.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
        total_buy_power: monthData.total.total_buy_power.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
        total_use_power: monthData.total.total_use_power.toLocaleString(undefined, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
        total_save_money: monthData.total.total_save_money.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
        total_electric_bill: monthData.total.total_electric_bill.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      },
      history: monthData.history
    }));

    return { data: finalData, require: true };
  } catch (error) {
    return { data: [], require: false, error };
  }
};

module.exports = Task;
