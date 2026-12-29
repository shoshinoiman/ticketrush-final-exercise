const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('members get 20% off the ticket, not the fee', function () { assertEq(calcTotal(2, true), 584); });
test('members may buy up to 6', function () { assertEq(maxTickets(true), 6); });
test('quantity above the member quota is invalid', function () { assertEq(calcTotal(7, true), null); });
test('zero or too many tickets are invalid', function () { assertEq(calcTotal(0), null); assertEq(calcTotal(9), null); });
