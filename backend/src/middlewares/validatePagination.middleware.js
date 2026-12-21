const validatePagination = (req, res, next) => {
    let page = Number(req.query.page ?? 1)
    const limit = 15
    const offset = (page - 1) * limit;

    if (!Number.isInteger(page) || page <= 0) {
        page = 1
    }

    req.pagination = {
        limit,
        offset
    };
    next()
}
export default validatePagination
