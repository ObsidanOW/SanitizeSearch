import SanitizeSearch from "./SanitizeSearch.mjs";

contentRouter.get('/Boardgame', SanitizeSearch, async (req, res, next) => {
    try {
        if (req.sanitized !== "") {
            FakeDatabaseFunction(req.Sanitized)
        }
        FakeDatabaseFunction();
    } catch (err) {
        console.error(err);
    }
})
