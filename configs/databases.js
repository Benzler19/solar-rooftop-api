const mysql = require('mysql')
const db1 = require('./db.json')        
const db2 = require('./solar.db.json')   

const poolBase = mysql.createPool({
    timezone: '+7:00',
    connectionLimit: 10,
    host: '183.88.214.11',
    user: 'bigdata_dev',
    port: 3309,
    password: 'Thaiakitech',
    database: db1.base,
    charset: 'utf8mb4',
    acquireTimeout: 3000,
    multipleStatements: true,
})

const poolSolar = mysql.createPool({
    timezone: '+7:00',
    connectionLimit: 10,
    host: '43.229.134.24',
    user: 'tapro_db',
    port: 3306,
    password: 'b3SBLvsWCUXrmgUjp8HD',
    database: db2.base,
    charset: 'utf8mb4',
    acquireTimeout: 3000,
    multipleStatements: true,
})

function extendConnection(connection) {
    connection.generatePageBy = (data = []) => {
        let filters = ''
        let pagination = ''
        let sorter = ''

        if (data.filters) {
            for (const key in data.filters) {
                if (Array.isArray(data.filters[key])) {
                    if (data.filters[key].length) {
                        filters += `AND ${key} IN ('${data.filters[key].join("','")}') `
                    }
                } else if (data.filters[key]) {
                    filters += `AND LOWER(${key}) LIKE (LOWER(${connection.escape(`%${data.filters[key]}%`)})) `
                }
            }
        }
        if (data.pagination && data.pagination.current && data.pagination.pageSize) {
            pagination = `LIMIT ${(data.pagination.current - 1) * data.pagination.pageSize}, ${data.pagination.pageSize} `
        }
        if (data.sorter && data.sorter.field && data.sorter.order) {
            sorter = `ORDER BY ${data.sorter.field} ${(data.sorter.order === "ascend" || data.sorter.order === "ASC") ? "ASC" : "DESC"} `
        }

        return { filters, pagination, sorter }
    }
    return connection
}

// ฟังก์ชันเชื่อมต่อแต่ละฐาน
const connectBase = () => new Promise((resolve, reject) => {
    poolBase.getConnection((err, connection) => {
        if (err) reject(err)
        else resolve(extendConnection(connection))
    })
})

const connectSolar = () => new Promise((resolve, reject) => {
    poolSolar.getConnection((err, connection) => {
        if (err) reject(err)
        else resolve(extendConnection(connection))
    })
})

module.exports = (req, res, next) => {
    req.useConnection = async (callback) => {
        try {
            const connection = await connectBase()
            callback(connection, (response) => {
                connection.release()
                res.success(response)
            }, (err) => {
                connection.release()
                res.error(err)
            })
        } catch (err) {
            res.error(err)
        }
    }

    req.useConnectionSolar = async (callback) => {
        try {
            const connection = await connectSolar()
            callback(connection, (response) => {
                connection.release()
                res.success(response)
            }, (err) => {
                connection.release()
                res.error(err)
            })
        } catch (err) {
            res.error(err)
        }
    }

    next()
}
