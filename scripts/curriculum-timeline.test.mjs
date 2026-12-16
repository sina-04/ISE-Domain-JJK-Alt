import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import {
  timelineBands,
  timelineGrid,
  timelineLinks,
} from '../lib/curriculum-timeline.ts';

const courseById = new Map(
  JSON.parse(
    readFileSync(new URL('../lib/data/courses.json', import.meta.url)),
  ).map((course) => [course.id, course]),
);

test('timeline placements and credits match the approved semester grid', () => {
  const expected = [
    [3, 6, 9, 8, 0, 3, 3, 6],
    [0, 3, 0, 2, 3, 0, 5, 0],
    [0, 0, 2, 2, 6, 0, 2, 0],
    [4, 0, 4, 4, 10, 16, 5, 13],
  ];
  const placed = new Set();
  const subtotals = timelineBands.map(({ rows }) => {
    const credits = Array(timelineGrid.semesters).fill(0);
    for (const row of rows) {
      for (const [semester, id] of Object.entries(row)) {
        assert.ok(!placed.has(id), `${id} must appear once`);
        assert.ok(
          [1, 2, 3].includes(courseById.get(id)?.credits),
          `${id} needs a credit shape`,
        );
        assert.ok(semester >= 1 && semester <= timelineGrid.semesters);
        credits[semester - 1] += courseById.get(id).credits;
        placed.add(id);
      }
    }
    return credits;
  });
  assert.equal(placed.size, 46);
  assert.deepEqual(subtotals, expected);
  assert.deepEqual(
    subtotals.map((row) => row.reduce((a, b) => a + b, 0)),
    [38, 13, 12, 56],
  );
  assert.equal(
    timelineBands.find(({ id }) => id === 'management').rows[3][8],
    'ise-141',
  );
});

test('connector paths meet their courses and use only horizontal, vertical or 45° segments', () => {
  const {
    semesterHeight,
    headingHeight,
    totalsHeight,
    columnWidth,
    rowHeight,
    courseSize,
  } = timelineGrid;
  const radius = courseSize / 2;
  const positions = new Map();
  let bandTop = semesterHeight;
  for (const { rows } of timelineBands) {
    rows.forEach((row, index) => {
      for (const [semester, id] of Object.entries(row)) {
        positions.set(id, [
          (semester - 0.5) * columnWidth,
          bandTop + headingHeight + (index + 0.5) * rowHeight,
        ]);
      }
    });
    bandTop += headingHeight + rows.length * rowHeight + totalsHeight;
  }

  const distanceFromCenter = ([x, y], [cx, cy]) =>
    Math.max(Math.abs(x - cx), Math.abs(y - cy));
  for (const [from, to, , path] of timelineLinks) {
    const points = [...path.matchAll(/[ML] ([\d.]+) ([\d.]+)/g)].map(
      ([, x, y]) => [Number(x), Number(y)],
    );
    assert.ok(positions.has(from) && positions.has(to));
    assert.ok(points.length >= 2);
    assert.ok(points.length <= 6, `${from} → ${to} has more than four bends`);
    assert.equal(
      distanceFromCenter(points[0], positions.get(from)),
      radius,
      `${from} start`,
    );
    assert.equal(
      distanceFromCenter(points.at(-1), positions.get(to)),
      radius,
      `${to} end`,
    );

    for (let index = 1; index < points.length; index += 1) {
      const [x, y] = points[index - 1];
      const [endX, endY] = points[index];
      const dx = endX - x;
      const dy = endY - y;
      assert.ok(
        dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy),
        `${from} → ${to} angle`,
      );

      const samples = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)) / 2);
      for (let sample = 1; sample < samples; sample += 1) {
        const point = [
          x + (dx * sample) / samples,
          y + (dy * sample) / samples,
        ];
        const overlap = [...positions].find(
          ([, center]) => distanceFromCenter(point, center) < radius,
        );
        assert.equal(
          overlap,
          undefined,
          `${from} → ${to} crosses ${overlap?.[0]}`,
        );
      }
    }
  }
});

test('disputed links follow ISE Chart 1403', () => {
  const link = (source, target) =>
    timelineLinks.find(([from, to]) => from === source && to === target);
  assert.equal(link('sci-102', 'sci-104')[2], 'corequisite');
  assert.equal(link('sci-102', 'sci-103')[2], 'corequisite');
  assert.equal(link('ise-125', 'ise-114')[2], 'prerequisite');
  assert.equal(link('ise-112', 'ise-126')[2], 'corequisite');
  assert.equal(link('ise-109', 'ise-139')[4], 'catalog');
  assert.equal(link('ise-130', 'ise-129'), undefined);
});
