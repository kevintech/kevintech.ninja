// Author-controlled Remark/Prism output: retain highlighting while making
// horizontally scrolling code blocks reachable from the keyboard.
function makeCodeBlocksFocusable(html) {
  return html.replace(/<pre\b([^>]*)>/gi, (tag, attributes) =>
    /\btabindex\s*=/i.test(attributes) ? tag : `<pre tabindex="0"${attributes}>`
  )
}
module.exports = { makeCodeBlocksFocusable }
