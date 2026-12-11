(function (root) {
  'use strict';

  var METHOD_NAME = 'LexSophia 共通素点推定モデル（非公式目安）';
  var PART_MAX = [6, 25, 39, 30, 30, 16, 54];
  var PART_NAMES = ['Part 1', 'Part 2', 'Part 3', 'Part 4', 'Part 5', 'Part 6', 'Part 7'];

  // Piecewise empirical raw-to-scaled curves (0..100 raw -> 5..495 in 5-pt steps).
  // Shared across /toeic-score-calculator/ and /toeic-mock-tracker/ so identical
  // raw counts always produce identical Listening, Reading, Total, and band ranges.
  var L_POINTS = [
    [18, 30],
    [30, 95],
    [40, 160],
    [50, 225],
    [60, 290],
    [70, 355],
    [80, 415],
    [90, 465],
    [96, 495]
  ];

  var R_POINTS = [
    [20, 25],
    [30, 75],
    [40, 135],
    [50, 200],
    [60, 265],
    [70, 330],
    [80, 390],
    [90, 445],
    [95, 475],
    [99, 495]
  ];

  function clampRaw(raw) {
    var n = Number(raw);
    if (!Number.isFinite(n)) return 0;
    return Math.max(0, Math.min(100, Math.round(n)));
  }

  function round5(v) {
    return Math.min(495, Math.max(5, Math.round(v / 5) * 5));
  }

  function estListening(raw) {
    var r = clampRaw(raw);
    if (r >= 96) return 495;
    if (r <= 18) return round5(r * 1.6);
    for (var i = 0; i < L_POINTS.length - 1; i++) {
      var x0 = L_POINTS[i][0], y0 = L_POINTS[i][1];
      var x1 = L_POINTS[i + 1][0], y1 = L_POINTS[i + 1][1];
      if (r >= x0 && r <= x1) {
        return round5(y0 + ((r - x0) / (x1 - x0)) * (y1 - y0));
      }
    }
    return 495;
  }

  function estReading(raw) {
    var r = clampRaw(raw);
    if (r >= 99) return 495;
    if (r <= 20) return round5(r * 1.2);
    for (var i = 0; i < R_POINTS.length - 1; i++) {
      var x0 = R_POINTS[i][0], y0 = R_POINTS[i][1];
      var x1 = R_POINTS[i + 1][0], y1 = R_POINTS[i + 1][1];
      if (r >= x0 && r <= x1) {
        return round5(y0 + ((r - x0) / (x1 - x0)) * (y1 - y0));
      }
    }
    return 495;
  }

  function estimateFromRaw(lRaw, rRaw) {
    var lr = clampRaw(lRaw);
    var rr = clampRaw(rRaw);
    var lScore = estListening(lr);
    var rScore = estReading(rr);
    var total = lScore + rScore;
    var low = Math.max(10, total - 30);
    var high = Math.min(990, total + 30);
    return {
      lRaw: lr,
      rRaw: rr,
      lScore: lScore,
      rScore: rScore,
      total: total,
      low: low,
      high: high,
      method: METHOD_NAME
    };
  }

  function neededQuestionsForTarget(lRaw, rRaw, targetTotal) {
    var lr = clampRaw(lRaw);
    var rr = clampRaw(rRaw);
    var target = Math.min(990, Math.max(10, Math.round(Number(targetTotal) || 0)));
    var cur = estListening(lr) + estReading(rr);
    if (cur >= target) {
      return { gap: 0, minQuestions: 0, maxQuestions: 0 };
    }
    var minQ = Infinity;
    var maxQ = 0;
    var maxDl = 100 - lr;
    var maxDr = 100 - rr;
    for (var dl = 0; dl <= maxDl; dl++) {
      var lSc = estListening(lr + dl);
      var prevLSc = dl > 0 ? estListening(lr + dl - 1) : -1;
      for (var dr = 0; dr <= maxDr; dr++) {
        var rSc = estReading(rr + dr);
        if (lSc + rSc >= target) {
          var withoutL = dl > 0 && (prevLSc + rSc >= target);
          var withoutR = dr > 0 && (lSc + estReading(rr + dr - 1) >= target);
          if (!withoutL && !withoutR) {
            var sum = dl + dr;
            if (sum < minQ) minQ = sum;
            if (sum > maxQ) maxQ = sum;
          }
          break; // Higher dr for this dl cannot be Pareto-minimal
        }
      }
    }
    if (!Number.isFinite(minQ)) {
      return { gap: target - cur, minQuestions: null, maxQuestions: null };
    }
    return {
      gap: target - cur,
      minQuestions: minQ,
      maxQuestions: Math.max(minQ, maxQ)
    };
  }

  // Illustrative split: eight more correct in Listening, capped at 100 per section.
  function exampleForTarget(target) {
    for (var total = 0; total <= 200; total++) {
      var listening = Math.min(100, total, Math.ceil((total + 8) / 2));
      var example = estimateFromRaw(listening, total - listening);
      if (example.total >= target) return example;
    }
  }

  var api = {
    exampleForTarget: exampleForTarget,
    METHOD_NAME: METHOD_NAME,
    PART_MAX: PART_MAX,
    PART_NAMES: PART_NAMES,
    estListening: estListening,
    estReading: estReading,
    estimateFromRaw: estimateFromRaw,
    neededQuestionsForTarget: neededQuestionsForTarget
  };

  if (root) root.LexSophiaToeicRaw = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);
