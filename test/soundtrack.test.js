import { test } from "node:test";
import assert from "node:assert/strict";
import { playSoundtrack, tracks } from "../src/soundtrack.js";

class Stream extends EventTarget {
  played = [];
  async play() {
    this.played.push(this.src);
  }
  end() {
    this.dispatchEvent(new Event("ended"));
  }
  fail() {
    this.dispatchEvent(new Event("error"));
  }
}
test("Each round plays all three tracks once, even across shuffle boundaries", () => {
  const first = new Set();
  for (const seed of [0, 0.25, 0.42, 0.97]) {
    const stream = new Stream();
    let value = seed;
    const volume = playSoundtrack(stream, tracks, () => {
      const result = value;
      value = (value + 0.31) % 1;
      return result;
    });
    first.add(stream.src);
    assert.equal(stream.loop, false);
    for (let n = 0; n < 60; n++) {
      volume(true);
      assert.ok(stream.volume >= 0.7 && stream.volume <= 0.8);
      volume(false);
      assert.ok(stream.volume >= 0.45 && stream.volume <= 0.5);
      if (n > 0) assert.notEqual(stream.src, stream.played[n - 1]);
      if (n % 3 === 2)
        assert.deepEqual(
          new Set(stream.played.slice(-3)),
          new Set(tracks.map((t) => t.url)),
        );
      stream.end();
    }
  }
  assert.equal(first.size, 3);
});
test("If a song fails, retry its mirror then skip it without an endless request loop", () => {
  const stream = new Stream();
  const playlist = tracks.map((t, i) => ({
    ...t,
    url: "https://cdn.jsdelivr.net/gh/fdx5/wreckfang@rev/assets/" + i + ".mp3",
  }));
  playSoundtrack(stream, playlist, () => 0.99);
  stream.fail();
  assert.equal(
    stream.src,
    "https://raw.githubusercontent.com/fdx5/wreckfang/rev/assets/0.mp3",
  );
  stream.fail();
  assert.equal(stream.src, playlist[1].url);
  for (let n = 0; n < 4; n++) stream.fail();
  assert.equal(stream.played.length, 6);
});
