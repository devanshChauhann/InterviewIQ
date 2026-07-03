export function validateRequest(rules) {
  return (request, response, next) => {
    const errors = {}

    for (const rule of rules) {
      const value = request.body?.[rule.field]
      const error = rule.validate(value, request.body)

      if (error) {
        errors[rule.field] = error
      }
    }

    if (Object.keys(errors).length > 0) {
      return response.status(422).json({
        success: false,
        message: 'Validation failed.',
        errors,
      })
    }

    next()
  }
}
