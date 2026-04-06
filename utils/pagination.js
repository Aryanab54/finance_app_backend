let paginate = (query) => {
    let page = parseInt(query.page) || 1;
    let limit = parseInt(query.limit) || 10;
    let skip = (page - 1) * limit;
    return { page, limit, skip };
}

module.exports = paginate;
