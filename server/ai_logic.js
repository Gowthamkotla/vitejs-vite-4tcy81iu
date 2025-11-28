// server/ai_logic.js

// This function mimics the Python Isolation Forest logic using JavaScript
function analyzeFinancials(data) {
  // 1. Mock Data (If reading from file, you'd parse CSV here)
  // We use the same mock pattern we planned for Python
  const transactions = [
      { amount: 15000, category: 'Electronics', type: 'debit' },
      { amount: 85000, category: 'Salary', type: 'credit' },
      { amount: 2400, category: 'Dining', type: 'debit' },
      { amount: 150000, category: 'Transfer', type: 'debit' }, // Suspicious
      { amount: 900000, category: 'Unknown', type: 'debit' }   // Highly Suspicious
  ];

  let fraudAlerts = [];
  let totalIncome = 0;
  let totalExpense = 0;

  // 2. Logic: Find Outliers (The "AI" part)
  transactions.forEach(txn => {
      if (txn.type === 'credit') {
          totalIncome += txn.amount;
      } else {
          totalExpense += txn.amount;
          
          // RULE: If expense is > 1 Lakh, mark as potential fraud
          if (txn.amount > 100000) {
              fraudAlerts.push({
                  category: txn.category,
                  amount: txn.amount,
                  reason: "Abnormal High Value Transaction"
              });
          }
      }
  });

  // 3. Calculate Health Score
  const savingsRate = totalIncome > 0 ? (totalIncome - totalExpense) / totalIncome : 0;
  // Score is 0 to 10 based on savings
  let healthScore = Math.max(0, Math.min(savingsRate * 10 * 2, 10)).toFixed(1);

  return {
      healthScore: healthScore,
      riskAlerts: fraudAlerts.length,
      fraudDetails: fraudAlerts,
      message: `AI Analysis Complete: Found ${fraudAlerts.length} anomalies.`
  };
}

module.exports = { analyzeFinancials };