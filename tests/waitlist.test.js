const { joinWaitlist } = require('../js/waitlist');

test('adds a trimmed, lowercased email', function () { assertEq(joinWaitlist([], ' A@B.com ')[0], 'a@b.com'); });
test('ignores invalid and duplicate emails', function () {
  assertEq(joinWaitlist(['a@b.com'], 'nope').length, 1);
  assertEq(joinWaitlist(['a@b.com'], 'a@b').length, 1);
  assertEq(joinWaitlist(['a@b.com'], 'A@B.COM').length, 1);
});
test('does not change the given list', function () { const l = []; joinWaitlist(l, 'a@b.com'); assertEq(l.length, 0); });
