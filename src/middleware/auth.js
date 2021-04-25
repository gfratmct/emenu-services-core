const { assertExposable } = require('../modules/errors');
const UserColl = require('../models/user');

const authMiddleware = {
  authAssert: (opts = {}) => async (req, res, next) => {
    if (opts.checkSessionToken) {
      assertExposable(req.session.token, 'token_not_found');
    }

		if (opts.admin) {
			console.log(req.session)
			console.log(!req.session.isAdmin)
			console.log(!req.session._id)
			
			if (!req.session._id) {
				return res.redirect('/login');
			}

			if (!req.session.isAdmin) {
				return res.redirect('/login');
			}
		}

    if (opts.checkIdAssigned) {
			if (!req.session._id) {
				return res.redirect('/login');
			}
      assertExposable(req.session._id, 'access_denied');
    }

    if (opts.appTokenAccess) {
      assertExposable(req.headers.apitoken, 'access_denied');

			const result = await UserColl.find({ token: req.headers.apitoken });
			assertExposable(result.length > 0, 'access_denied');
      // assertExposable(!(req.headers.apitoken == undefined && !req.session._id), 'token_not_found');

      // check if token is valid 
      // if (!req.session._id) {
      //   const result = await UserColl.find({ token: req.headers.apitoken });
      //   assertExposable(!(result.length < 1), 'org_not_found');
      // }
    }

    if (opts.admin) {
      const user = await UserColl.find({ _id: req.session._id });
      assertExposable(!user.isAdmin, 'access_denied');
    }

    next();
  }
};

module.exports.authMiddleware = authMiddleware