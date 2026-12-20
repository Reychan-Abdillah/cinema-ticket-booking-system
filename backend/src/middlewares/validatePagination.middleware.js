const validatePagination = (req, res, next) => {
    let page = Number(req.query.page ?? 1)
    const limit = 15

    if (!Number.isInteger(page) || page <= 0) {
        page = 1
    }

    req.pagination = {
        page,
        limit
    };
    next()
}
export default validatePagination
