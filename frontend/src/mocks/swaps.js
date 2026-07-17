const swaps = [
  {
    id: "s1",
    itemId: "i3",
    requesterId: "u1",
    ownerId: "u3",
    status: "handoff-pending",
    pointsUsed: 260,
    meetupSuggestion: {
      name: "Campus Cafe",
      address: "12 College Ave, near the library",
      lat: 40.7128,
      lng: -74.006
    },
    messages: [
      { id: "m1", senderId: "u1", text: "Hi Sofia! I'd love to swap for the chunky sweater. Would Saturday work?", createdAt: "2024-07-10T10:00:00Z" },
      { id: "m2", senderId: "u3", text: "Hey Maya! Saturday works. How about 2pm at Campus Cafe?", createdAt: "2024-07-10T10:15:00Z" },
      { id: "m3", senderId: "u1", text: "Perfect, see you then!", createdAt: "2024-07-10T10:20:00Z" }
    ],
    createdAt: "2024-07-10T10:00:00Z"
  },
  {
    id: "s2",
    itemId: "i4",
    requesterId: "u5",
    ownerId: "u4",
    status: "requested",
    pointsUsed: 420,
    meetupSuggestion: {
      name: "Student Center",
      address: "Oakdale University main building",
      lat: 40.7138,
      lng: -74.004
    },
    messages: [
      { id: "m4", senderId: "u5", text: "Interested in the cargo pants! Are they still available?", createdAt: "2024-07-11T09:00:00Z" }
    ],
    createdAt: "2024-07-11T09:00:00Z"
  },
  {
    id: "s3",
    itemId: "i7",
    requesterId: "u3",
    ownerId: "u7",
    status: "completed",
    pointsUsed: 890,
    cashUsed: 35,
    meetupSuggestion: {
      name: "Pine Hill Quad",
      address: "East entrance, under the oak tree",
      lat: 40.7148,
      lng: -74.005
    },
    messages: [
      { id: "m5", senderId: "u3", text: "Would you take 850 points + $20?", createdAt: "2024-07-05T14:00:00Z" },
      { id: "m6", senderId: "u7", text: "Let's meet at 890 points + $15. Deal?", createdAt: "2024-07-05T14:30:00Z" },
      { id: "m7", senderId: "u3", text: "Deal!", createdAt: "2024-07-05T14:35:00Z" }
    ],
    createdAt: "2024-07-05T14:00:00Z"
  },
  {
    id: "s4",
    itemId: "i11",
    requesterId: "u6",
    ownerId: "u4",
    status: "accepted",
    pointsUsed: 290,
    meetupSuggestion: {
      name: "Riverside Park Bench",
      address: "Near the south gate",
      lat: 40.7118,
      lng: -74.007
    },
    messages: [
      { id: "m8", senderId: "u6", text: "Love the merino sweater. Can we meet tomorrow?", createdAt: "2024-07-11T16:00:00Z" },
      { id: "m9", senderId: "u4", text: "Tomorrow at 6pm by the park bench works for me.", createdAt: "2024-07-11T16:45:00Z" }
    ],
    createdAt: "2024-07-11T16:00:00Z"
  },
  {
    id: "s5",
    itemId: "i16",
    requesterId: "u2",
    ownerId: "u1",
    status: "requested",
    pointsUsed: 200,
    meetupSuggestion: {
      name: "Greenwood College Library",
      address: "Main floor lobby",
      lat: 40.7125,
      lng: -74.0065
    },
    messages: [
      { id: "m10", senderId: "u2", text: "Is the navy corduroy still available?", createdAt: "2024-07-12T08:00:00Z" }
    ],
    createdAt: "2024-07-12T08:00:00Z"
  },
  {
    id: "s6",
    itemId: "i21",
    requesterId: "u7",
    ownerId: "u6",
    status: "cancelled",
    pointsUsed: 380,
    meetupSuggestion: {
      name: "Birchwood Community Garden",
      address: "By the tool shed",
      lat: 40.715,
      lng: -74.003
    },
    messages: [
      { id: "m11", senderId: "u7", text: "I'd like the crossbody bag.", createdAt: "2024-07-08T11:00:00Z" },
      { id: "m12", senderId: "u6", text: "Sorry, I just realized the strap is fraying. Cancelling this swap.", createdAt: "2024-07-08T12:00:00Z" }
    ],
    createdAt: "2024-07-08T11:00:00Z"
  }
];
function getSwapById(id) {
  return swaps.find((s) => s.id === id);
}
function getSwapsForUser(userId) {
  return swaps.filter((s) => s.requesterId === userId || s.ownerId === userId);
}
export {
  getSwapById,
  getSwapsForUser,
  swaps
};
