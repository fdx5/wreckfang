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
test("Each round plays all five tracks once, with no immediate repeats across shuffle boundaries", () => {
  assert.equal(tracks.length, 5);
  assert.equal(new Set(tracks.map((t) => t.url)).size, tracks.length);
  const first = new Set();
  for (let s = 0; s < 50; s++) {
    const stream = new Stream();
    let value = s / 50;
    const volume = playSoundtrack(stream, tracks, () => {
      const result = value;
      value = (value + 0.31) % 1;
      return result;
    });
    first.add(stream.src);
    assert.equal(stream.loop, false);
    for (let n = 0; n < 60; n++) {
      const track = tracks.find((t) => t.url === stream.src);
      assert.equal(stream.volume, 0.45 * track.gain);
      volume(true);
      assert.equal(stream.volume, 0.7 * track.gain);
      volume(false);
      assert.ok(stream.volume >= 0.45 && stream.volume <= 0.5);
      if (n > 0) assert.notEqual(stream.src, stream.played[n - 1]);
      if ((n + 1) % tracks.length === 0)
        assert.deepEqual(
          new Set(stream.played.slice(-tracks.length)),
          new Set(tracks.map((t) => t.url)),
        );
      stream.end();
    }
  }
  assert.equal(first.size, tracks.length);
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
  for (let n = 0; n < (tracks.length - 1) * 2; n++) stream.fail();
  assert.equal(stream.played.length, tracks.length * 2);
});
