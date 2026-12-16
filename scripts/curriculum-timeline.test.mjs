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

test('connectors use centered edge ports and horizontal, vertical or 45° segments', () => {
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
  const portsByEdge = new Map();
  function recordPort(id, point, neighbor) {
    const center = positions.get(id);
    const offsets = point.map((coordinate, axis) => coordinate - center[axis]);
    const normalAxis = Math.abs(offsets[0]) === radius ? 0 : 1;
    const normal = offsets[normalAxis];
    const offset = offsets[1 - normalAxis];
    assert.equal(Math.abs(normal), radius, `${id} port must lie on an edge`);
    assert.ok(Math.abs(offset) < radius, `${id} port must lie off the corners`);
    assert.ok(
      (neighbor[normalAxis] - point[normalAxis]) * normal > 0,
      `${id} connector must meet the edge from the outside`,
    );
    const edge = `${id}:${normalAxis}:${normal}`;
    const offsetsOnEdge = portsByEdge.get(edge) ?? [];
    offsetsOnEdge.push(offset);
    portsByEdge.set(edge, offsetsOnEdge);
  }

  for (const [from, to, , path] of timelineLinks) {
    const points = [...path.matchAll(/[ML] ([\d.]+) ([\d.]+)/g)].map(
      ([, x, y]) => [Number(x), Number(y)],
    );
    assert.ok(positions.has(from) && positions.has(to));
    assert.ok(points.length >= 2);
    assert.ok(points.length <= 5, `${from} → ${to} has more than three bends`);
    recordPort(from, points[0], points[1]);
    recordPort(to, points.at(-1), points.at(-2));

    let previousDirection;
    for (let index = 1; index < points.length; index += 1) {
      const [x, y] = points[index - 1];
      const [endX, endY] = points[index];
      const dx = endX - x;
      const dy = endY - y;
      assert.ok(dx || dy, `${from} → ${to} has an empty segment`);
      assert.ok(
        dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy),
        `${from} → ${to} angle`,
      );
      const direction = `${Math.sign(dx)},${Math.sign(dy)}`;
      assert.notEqual(
        direction,
        previousDirection,
        `${from} → ${to} unnecessary breakpoint`,
      );
      previousDirection = direction;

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
  for (const [edge, offsets] of portsByEdge) {
    offsets.sort((a, b) => a - b);
    assert.ok(
      offsets[0] <= 0 && offsets.at(-1) >= 0,
      `${edge} must use its center`,
    );
    for (let index = 1; index < offsets.length; index += 1) {
      assert.equal(
        offsets[index] - offsets[index - 1],
        8,
        `${edge} port spacing`,
      );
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
