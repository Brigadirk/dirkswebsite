// Sets `hasMath: true` in an entry's remark frontmatter when its Markdown
// contains math (the `math` / `inlineMath` nodes that remark-math creates).
// Pages read it from `render(entry).remarkPluginFrontmatter` and load the
// KaTeX stylesheet only where it is needed. Must run after remark-math.

function hasMath(node) {
	if (node.type === 'math' || node.type === 'inlineMath') return true;
	return Array.isArray(node.children) && node.children.some(hasMath);
}

export default function remarkHasMath() {
	return (tree, file) => {
		if (!hasMath(tree)) return;
		file.data.astro ??= {};
		file.data.astro.frontmatter ??= {};
		file.data.astro.frontmatter.hasMath = true;
	};
}
