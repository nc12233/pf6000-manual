function getTranslation(key, fallback) {
	var value = translations[key];
	if (!value) {
		console.warn("Missing translation for: " + key)
		return fallback;
	}
	
	return value;
}