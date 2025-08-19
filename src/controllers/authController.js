import * as authService from '../services/authService.js';

export async function signup(req, res, next) {
  try {
    await authService.signup(req.body);
    return res.json({ success: true, message: 'User registered successfully' });
  } catch (e) { next(e); }
}

export async function login(req, res, next) {
  try {
    const { token, user } = await authService.login(req.body);
    return res.json({ success: true, token, user });
  } catch (e) { next(e); }
}
