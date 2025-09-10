let getCondition = (station_code) => {
    try {
      if (station_code != undefined) {
        let sqlCommand = "AND tb1.station_code IN (" + station_code + ")"
        return sqlCommand
      } else {
        return ""
      }
    } catch (e) {
      throw new Error(e.message)
    }
  }
  
  
  module.exports = {
    getCondition,
  }
  