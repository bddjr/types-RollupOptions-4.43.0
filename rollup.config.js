import path from "path";
import { defineConfig } from "rollup";
import dts from 'rollup-plugin-dts'

export default defineConfig({
	input: './src/RollupOptions.d.ts',
	output: {
		file: './RollupOptions.d.ts',
	},
	treeshake: true,
	external(p) {
		return p != 'rollup' && !path.isAbsolute(p)
	},
	plugins: [
		dts({
			respectExternal: true,
		}),
	]
})