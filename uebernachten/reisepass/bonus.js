/* Simulation only. Store stays, never trust a stored balance. */
(function (root) {
  'use strict';
  function calculate(stays, hotelIds) {
    if (!Array.isArray(stays)) throw Error('Invalid history');
    const visited = new Set();
    let nights = 0, balance = 0;
    const entries = stays.map(stay => {
      const {id, count, direct, spend} = stay;
      if (!hotelIds.includes(id) || !Number.isInteger(count) || count < 1 || count > 30 ||
          typeof direct !== 'boolean' || typeof spend !== 'boolean') throw Error('Invalid stay');
      // Credit earned at checkout cannot be spent on that stay.
      const used = spend ? Math.min(balance, 20) : 0;
      if (spend && (!direct || count < 2 || !used)) throw Error('Ineligible redemption');
      const next = nights + (direct ? count : 0);
      const award = 20 * (Math.floor(next / 5) - Math.floor(nights / 5));
      const tour = !visited.has(id) && visited.size === 3 ? 10 : 0;
      visited.add(id);
      nights = next;
      balance += award + tour - used;
      return {id, count, direct, award, tour, used, balance};
    });
    return {visited, nights, balance, entries};
  }
  root.calculatePass = calculate;
})(globalThis);
