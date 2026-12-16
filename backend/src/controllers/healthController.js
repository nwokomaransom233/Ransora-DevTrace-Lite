/**
 * Handle GET /api/health checks.
 */
export function getHealth(_req, res) {
  return res.status(200).json({
    success: true,
    data: {
      status: 'ok',
      service: 'Ransora DevTrace Lite API',
      environment: process.env.NODE_ENV || 'development',
      uptimeSeconds: Number(process.uptime().toFixed(2)),
      timestamp: new Date().toISOString()
    }
  });
}
