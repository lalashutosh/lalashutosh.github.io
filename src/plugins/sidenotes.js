// Turns Markdown footnotes ([^1]) into notes that sit in the page margin.
const el = (tagName, properties, children) => ({ type: 'element', tagName, properties, children });

export default function sidenotes() {
  return (tree) => {
    const notes = new Map();

    // Collect the footnote texts, then drop the section at the bottom of the page.
    const collect = (node) => {
      if (!node.children) return;
      node.children = node.children.filter((child) => {
        if (child.type === 'element' && child.properties?.dataFootnotes !== undefined) {
          const list = child.children.find((c) => c.tagName === 'ol');
          for (const li of list.children.filter((c) => c.tagName === 'li')) {
            // Notes are inline, so paragraphs are unwrapped and the back-link removed.
            const content = li.children
              .flatMap((c) => (c.tagName === 'p' ? [...c.children, { type: 'text', value: ' ' }] : [c]))
              .filter((c) => c.properties?.dataFootnoteBackref === undefined);
            notes.set(li.properties.id, content);
          }
          return false;
        }
        collect(child);
        return true;
      });
    };

    const place = (node) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        const link = child.tagName === 'sup' && child.children[0];
        if (link && link.properties?.dataFootnoteRef !== undefined) {
          const content = notes.get(link.properties.href.slice(1));
          const number = link.children[0].value;
          return [
            el('sup', { className: ['ref'] }, [{ type: 'text', value: number }]),
            el('span', { className: ['sidenote'], role: 'note' }, [
              el('b', {}, [{ type: 'text', value: number + ' ' }]),
              ...content,
            ]),
          ];
        }
        place(child);
        return [child];
      });
    };

    collect(tree);
    place(tree);
  };
}
