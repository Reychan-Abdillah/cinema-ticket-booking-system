const normalize = (value) => {
    if (typeof value === "string") {
        return value.trim();
    }

    if (Array.isArray(value)) {
        return value.map(normalize);
    }

    if (value !== null && typeof value === "object") {
        return Object.fromEntries(
            Object.entries(value).map(([key, val]) => [
                key,
                normalize(val)
            ])
        );
    }

    return value;
};

const normalizeRequest = (req, res, next) => {
    if (!req.body || typeof req.body !== "object") {
        return next();
    }
    req.body = normalize(req.body);

    if (typeof req.body.email === "string") {
        req.body.email = req.body.email.toLowerCase();
    }

    next();
};

export default normalizeRequest;
