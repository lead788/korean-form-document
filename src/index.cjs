'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	fillFormDocument: { path: "/rest/form_document", method: "POST" },
	aiFillForm: { path: "/rest/form_ai_fill", method: "POST" },
};

/** 서식 자동 작성 */
function fillFormDocument(input, options) {
	return request(OPS.fillFormDocument, input, options);
}

/** 서식 AI 채우기 */
function aiFillForm(input, options) {
	return request(OPS.aiFillForm, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		fillFormDocument: bind(fillFormDocument),
		aiFillForm: bind(aiFillForm),
	};
}

module.exports = fillFormDocument;
module.exports.default = fillFormDocument;
Object.assign(module.exports, { fillFormDocument, aiFillForm, createClient, ApickError });
