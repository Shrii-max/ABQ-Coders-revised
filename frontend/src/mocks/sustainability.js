const currentUserImpact = {
  itemsReused: 18,
  waterLitersSaved: 7200,
  co2KgAvoided: 96,
  monthlySeries: [
    { month: "Jan", items: 1, water: 400, co2: 5 },
    { month: "Feb", items: 2, water: 800, co2: 10 },
    { month: "Mar", items: 1, water: 400, co2: 5 },
    { month: "Apr", items: 3, water: 1200, co2: 16 },
    { month: "May", items: 2, water: 800, co2: 11 },
    { month: "Jun", items: 4, water: 1600, co2: 21 },
    { month: "Jul", items: 5, water: 2e3, co2: 28 }
  ]
};
const communityLeaderboard = [
  { rank: 1, userId: "u5", items: 31, co2: 165 },
  { rank: 2, userId: "u1", items: 23, co2: 96 },
  { rank: 3, userId: "u3", items: 19, co2: 82 },
  { rank: 4, userId: "u7", items: 17, co2: 74 },
  { rank: 5, userId: "u2", items: 14, co2: 61 }
];
export {
  communityLeaderboard,
  currentUserImpact
};
