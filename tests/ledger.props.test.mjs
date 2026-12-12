// Property-based tests for the legacy campus ledger primitives —
// lib/merkle.ts, lib/rep.ts, lib/eventDedup.ts. Machine-generated
// adversarial inputs; CI is red if any invariant breaks. Part of TOM-32.
import { test } from "node:test";
import assert from "node:assert/strict";
import fc from "fast-check";
import { merkleRoot, getProofWithSide, verifyProofWithSide } from "../lib/merkle.ts";
import { decayByHalfLife, decayInactive, decayedRep } from "../lib/rep.ts";
import { suggestTitleFromScope, canonicalVenue, canonicalTitle } from "../lib/eventDedup.ts";

const leavesArb = fc
  .array(fc.string({ minLength: 1, maxLength: 30 }), { minLength: 1, maxLength: 40 })
  .filter((ls) => new Set(ls).size === ls.length);

test("property: the Merkle root is invariant under leaf ordering (Bitcoin-style sort)", () => {
  fc.assert(
    fc.property(leavesArb, fc.integer({ min: 0, max: 4 }), (leaves, seed) => {
      const shuffled = [...leaves];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = (seed * 7 + i * 13) % (i + 1);
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      assert.equal(merkleRoot(shuffled), merkleRoot(leaves));
    }),
    { numRuns: 200 }
  );
});

test("property: the Merkle root is deterministic and sensitive — one changed leaf changes the root", () => {
  fc.assert(
    fc.property(leavesArb, fc.integer({ min: 0, max: 300 }), (leaves, k) => {
      const root1 = merkleRoot(leaves);
      assert.equal(merkleRoot(leaves), root1);
      const idx = k % leaves.length;
      const tampered = [...leaves];
      tampered[idx] = leaves[idx] + "-tampered";
      assert.notEqual(merkleRoot(tampered), root1, "a tampered ledger must not share the root");
    }),
    { numRuns: 100 }
  );
});

test("property: every member of the ledger has a verifying inclusion proof", () => {
  fc.assert(
    fc.property(leavesArb, (leaves) => {
      const target = leaves[Math.floor(leaves.length / 2)];
      const proof = getProofWithSide(leaves, target);
      assert.ok(proof.index >= 0, "a present leaf must be found");
      assert.equal(verifyProofWithSide(target, proof.branch, proof.root), true);
      assert.equal(proof.root, merkleRoot(leaves));
    }),
    { numRuns: 100 }
  );
});

test("property: an absent ledger entry never verifies", () => {
  fc.assert(
    fc.property(leavesArb, fc.string({ minLength: 31, maxLength: 60 }), (leaves, stranger) => {
      fc.pre(!leaves.includes(stranger));
      const proof = getProofWithSide(leaves, stranger);
      assert.equal(proof.index, -1);
      assert.equal(verifyProofWithSide(stranger, proof.branch, proof.root), false);
    }),
    { numRuns: 100 }
  );
});

test("property: rep decay never increases with time and never goes negative", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 10000 }),
      fc.integer({ min: 0, max: 365 }),
      fc.integer({ min: 1, max: 30 }),
      (rep0, days, halfLife) => {
        const d = decayByHalfLife(rep0, days, halfLife);
        assert.ok(d >= 0);
        assert.ok(d <= decayByHalfLife(rep0, Math.max(0, days - 1), halfLife), "decay must not increase");
        assert.equal(decayByHalfLife(rep0, 0, halfLife), rep0, "no time, no decay");
      }
    ),
    { numRuns: 300 }
  );
});

test("property: after one half-life, rep is exactly half (within rounding)", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 10000 }),
      fc.integer({ min: 1, max: 30 }),
      (rep0, halfLife) => {
        const d = decayByHalfLife(rep0, halfLife, halfLife);
        assert.ok(Math.abs(d - rep0 / 2) <= 0.011, `half-life must halve: ${d} vs ${rep0 / 2}`);
      }
    ),
    { numRuns: 200 }
  );
});

test("property: combined decay is never more generous than half-life decay alone", () => {
  fc.assert(
    fc.property(
      fc.integer({ min: 1, max: 10000 }),
      fc.integer({ min: 1, max: 365 }),
      (rep0, days) => {
        assert.ok(decayedRep(rep0, days) <= decayByHalfLife(rep0, days));
      }
    ),
    { numRuns: 200 }
  );
});

test("property: inactive decay follows the 2%-per-day curve and floors at zero", () => {
  fc.assert(
    fc.property(fc.integer({ min: 1, max: 10000 }), fc.integer({ min: 1, max: 730 }), (rep0, days) => {
      const d = decayInactive(rep0, days);
      const expected = Number((rep0 * Math.pow(0.98, days)).toFixed(2));
      assert.equal(d, expected);
      assert.ok(d >= 0);
    }),
    { numRuns: 200 }
  );
});

test("property: venue/title canonicalization is idempotent", () => {
  fc.assert(
    fc.property(fc.string({ minLength: 0, maxLength: 60 }), (v) => {
      assert.equal(canonicalVenue(canonicalVenue(v)), canonicalVenue(v));
      assert.equal(canonicalTitle(canonicalTitle(v)), canonicalTitle(v));
    }),
    { numRuns: 300 }
  );
});

test("property: scope→title suggestion is deterministic and never empty", () => {
  fc.assert(
    fc.property(
      fc.option(fc.string({ minLength: 0, maxLength: 30 }), { nil: null }),
      (scope) => {
        const a = suggestTitleFromScope(scope);
        const b = suggestTitleFromScope(scope);
        assert.equal(a, b);
        if (a !== null) assert.ok(a.trim().length > 0, "a suggested title is never blank");
      }
    ),
    { numRuns: 200 }
  );
});

test("property: known scope patterns map to their fixed titles", () => {
  assert.equal(suggestTitleFromScope("MBBS 200"), "Anatomy");
  assert.equal(suggestTitleFromScope("300L"), "Physiology");
  assert.equal(suggestTitleFromScope("ana 201"), "ANA 201");
  assert.equal(suggestTitleFromScope("vibes and inshallah"), null);
});
