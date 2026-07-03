export function getHealth(_request, response) {
  response.status(200).json({
    status: 'ok',
    service: 'mockinterview-backend',
    timestamp: new Date().toISOString(),
  })
}
