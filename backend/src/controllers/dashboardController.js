const db = require('../config/db')

exports.getDashboard = (req, res) => {
  const dashboardData = {}

  db.query('SELECT COUNT(*) AS totalProduk FROM produk', (err, produk) => {
    if (err) return res.status(500).json(err)
    dashboardData.produk = produk[0].totalProduk

    db.query('SELECT COUNT(*) AS totalUser FROM users', (err, users) => {
      if (err) return res.status(500).json(err)
      dashboardData.users = users[0].totalUser

      db.query('SELECT COUNT(*) AS totalOrder FROM orders', (err, orders) => {
        if (err) return res.status(500).json(err)
        dashboardData.orders = orders[0].totalOrder

        res.json(dashboardData)
      })
    })
  })
}
