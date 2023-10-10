class CORSMiddleware {
	static call(req, res, next) {
		res.append('Access-Control-Allow-Origin', ['*']);
		res.append('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
		res.append('Access-Control-Allow-Headers', 'Content-Type, apitoken');
		next();
	}
}

module.exports = CORSMiddleware;