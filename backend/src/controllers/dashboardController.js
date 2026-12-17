const dashboardService = require("../services/dashboardService");

function handleDashboardRequest(serviceMethod, message) {
  return async (req, res) => {
    try {
      const data = await serviceMethod();

      return res.status(200).json({
        success: true,
        message,
        data
      });
    } catch (error) {
      console.error(`${message}:`, error);

      return res.status(500).json({
        success: false,
        message: "Failed to retrieve dashboard data",
        error: error.message,
        code: error.code || null
      });
    }
  };
}

async function exportTelemetryReport(req, res) {
  try {
    const { csv, filename } = await dashboardService.exportTelemetryReport(req.query);

    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Access-Control-Expose-Headers", "Content-Disposition");

    return res.status(200).send(csv);
  } catch (error) {
    console.error("Telemetry report export error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to export telemetry report",
      error: error.message,
      code: error.code || null
    });
  }
}

module.exports = {
  getSummary: handleDashboardRequest(
    dashboardService.getSummary,
    "Dashboard summary retrieved successfully"
  ),

  getRiskDistribution: handleDashboardRequest(
    dashboardService.getRiskDistribution,
    "Risk distribution retrieved successfully"
  ),

  getRecentTransactions: handleDashboardRequest(
    dashboardService.getRecentTransactions,
    "Recent transactions retrieved successfully"
  ),

  getTransactionTrends: handleDashboardRequest(
    dashboardService.getTransactionTrends,
    "Transaction trends retrieved successfully"
  ),

  getHighRiskTransactions: handleDashboardRequest(
    dashboardService.getHighRiskTransactions,
    "High-risk transactions retrieved successfully"
  ),

  getLocationDistribution: handleDashboardRequest(
    dashboardService.getLocationDistribution,
    "Location distribution retrieved successfully"
  ),

  getPaymentMethodDistribution: handleDashboardRequest(
    dashboardService.getPaymentMethodDistribution,
    "Payment method distribution retrieved successfully"
  ),

  getRiskTrends: handleDashboardRequest(
    dashboardService.getRiskTrends,
    "Risk trends retrieved successfully"
  ),

  getAlertTrends: handleDashboardRequest(
    dashboardService.getAlertTrends,
    "Alert trends retrieved successfully"
  ),

  getModelPerformance: handleDashboardRequest(
    dashboardService.getModelPerformance,
    "Model performance retrieved successfully"
  ),

  getDriftStatus: handleDashboardRequest(
    dashboardService.getDriftStatus,
    "Drift status retrieved successfully"
  ),

  exportTelemetryReport
};
