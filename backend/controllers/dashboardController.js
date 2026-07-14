// =========================================================
// Dashboard Controller
// =========================================================
const TransactionModel = require('../models/transactionModel');

/**
 * GET /api/dashboard
 */
async function getDashboard(req, res) {
  try {
    const userId = req.session.user.id;

    const [summary, recentTransactions, chartRows] = await Promise.all([
      TransactionModel.getSummary(userId),
      TransactionModel.findRecent(userId, 5),
      TransactionModel.getMonthlyChartData(userId)
    ]);

    // Build a clean 6-month label/series set for Chart.js, filling gaps with 0
    const chartData = buildChartSeries(chartRows);

    return res.json({
      success: true,
      data: {
        user: req.session.user,
        balance: summary.balance,
        monthIncome: summary.monthIncome,
        monthExpense: summary.monthExpense,
        recentTransactions,
        chart: chartData
      }
    });
  } catch (err) {
    console.error('Dashboard error:', err);
    return res.status(500).json({ success: false, message: 'Gagal memuat data dashboard.' });
  }
}

/**
 * Turns raw monthly rows into aligned labels/income/expense arrays
 * covering the last 6 months, even if some months have no data.
 */
function buildChartSeries(rows) {
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const map = new Map(rows.map((r) => [r.ym, r]));

  const labels = [];
  const income = [];
  const expense = [];

  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const ym = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const row = map.get(ym);

    labels.push(`${monthNames[d.getMonth()]} ${d.getFullYear()}`);
    income.push(row ? Number(row.income) : 0);
    expense.push(row ? Number(row.expense) : 0);
  }

  return { labels, income, expense };
}

module.exports = { getDashboard };
