import react from 'eslint-config-xo-react';

export default [
	{prettier: true},
	...react({prettier: true}),
	{ignores: ['dist/**']},
];
