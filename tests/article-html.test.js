const test = require("node:test")
const assert = require("node:assert/strict")
const { makeCodeBlocksFocusable } = require("../src/utils/article-html")

test("highlighted code remains intact and can be focused for keyboard scrolling", () => {
  const html =
    '<p>Example &lt;pre&gt;</p><pre class="language-js"><code><span class="token">const</span> x = 1</code></pre><pre tabindex="0">Existing</pre>'
  const result = makeCodeBlocksFocusable(html)
  assert.ok(result.includes('<pre tabindex="0" class="language-js">'))
  assert.ok(result.includes('<span class="token">const</span> x = 1'))
  assert.ok(result.includes("Example &lt;pre&gt;"))
  assert.equal((result.match(/tabindex="0"/g) || []).length, 2)
  assert.equal(makeCodeBlocksFocusable(result), result)
})
