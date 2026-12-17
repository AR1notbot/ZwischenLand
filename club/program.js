/* Rules and proposed services for the simulation. All amounts are points. */
const clubProgram = {
  perNight: 50,
  stops: ['sporthotel-schoenau', 'bad-fuessing', 'jugend-hotel-nuernberg', 'rhoener-land'],
  rewards: [
    {id:'coffee', cost:100, label:['Kaffee für zwei','Кава для двох','Coffee for two']},
    {id:'breakfast', cost:250, label:['Frühstück für eine Person','Сніданок на одну особу','Breakfast for one']},
    {id:'late', cost:300, hotels:['bad-fuessing','rhoener-land'], label:['Später Check-out','Пізній виїзд','Late checkout']},
    {id:'upgrade', cost:500, hotels:['sporthotel-schoenau','rhoener-land'], label:['Zimmer-Upgrade','Підвищення категорії номера','Room upgrade']}
  ]
};

function clubSummary(events) {
  const visited = new Set();
  let points = 0;
  let joined = false;
  let invited = false;
  for (const event of events) {
    if (event.kind === 'stay') visited.add(event.hotel);
    if (event.kind === 'join') joined = true;
    if (event.kind === 'invite') invited = true;
    points += event.points;
  }
  const finished = clubProgram.stops.every(id => visited.has(id));
  return {visited, points, joined, invited, finished};
}

function recordStay(hotel, count, direct) {
  if (!clubProgram.stops.includes(hotel) || !Number.isInteger(count) || count < 1 || count > 30) {
    throw Error('Invalid stay');
  }
  return {kind:'stay', hotel, count, direct, points:direct ? count * clubProgram.perNight : 0};
}

function offersFor(hotel) {
  return clubProgram.rewards.filter(item => !item.hotels || item.hotels.includes(hotel));
}
