const assert = require('node:assert/strict');
global.window = {};
for (const f of ['tools', 'library', 'workspace']) require('../js/' + f + '.js');
const { CommandTools, Library, Workspace } = window;
const items = ['A', 'a', 'a?utm_source=test', 'a?key=Z', 'a?key=z'].map((path, i) => ({
  title: 'Item',
  id: 'b' + i,
  url: 'https://example.org/' + path,
}));
const group = { name: 'One', id: 'daily', items };
const sorted = CommandTools.smartOrganizeBookmarks([
  group,
  { ...group, id: 'other', items: items.slice(0, 1) },
]);
assert.equal(sorted.removedDuplicates, 1);
assert.equal(sorted.categories[0].items.length, 4);
assert.equal(sorted.categories[1].items.length, 1);
assert.equal(group.items.length, 5);
for (const data of [[], [{}], [{ ...group, items: [{ ...items[0], url: 'file:///tmp' }] }], [group, group]])
  assert.throws(() => Library.validate(data));
assert.equal(
  Library.validate([{ ...group, items: [{ ...items[0], chromeId: '3' }] }])[0].items[0].chromeId,
  undefined,
);
const layout = Workspace.sanitize({
  hidden: ['command', 'zones'],
  order: ['invalid', 'dock', 'dock'],
  columns: 80,
  aiKey: 'fake',
});
assert.deepEqual(layout.hidden, ['zones']);
assert.equal(layout.columns, 2);
assert.equal(layout.order[0], 'dock');
assert.equal(layout.order.length, 8);
assert.equal(layout.aiKey, undefined);
async function stream() {
  const bytes = new TextEncoder().encode('data: {"choices":[{"delta":{"content":"好了"}}]}');
  global.fetch = async () =>
    new Response(
      new ReadableStream({
        start(c) {
          for (const byte of bytes) c.enqueue(Uint8Array.of(byte));
          c.close();
        },
      }),
    );
  let answer = '',
    done = false;
  await CommandTools.streamInlineAi({
    provider: 'openai',
    prompt: 'test',
    onChunk: (s) => (answer += s),
    onDone: () => (done = true),
    onError: (e) => {
      throw e;
    },
  });
  assert(done);
  assert.equal(answer, '好了');
  console.log('URL, import, template and split SSE tests passed');
}
stream();
