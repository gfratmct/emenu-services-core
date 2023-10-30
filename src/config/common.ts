import { CONFIG } from "src/utils/config";

export default {
	debug: true,
	secret: CONFIG.get('SECRET') || 'secret',
	port: CONFIG.get('PORT') || 5000
}