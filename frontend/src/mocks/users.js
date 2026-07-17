const users = [
  {
    id: "u1",
    name: "Maya Chen",
    handle: "maya.c",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Maya",
    location: "Greenwood College",
    community: "Greenwood College",
    bio: "Sustainable fashion enthusiast. Swapping pre-loved pieces since 2024.",
    trust: {
      value: 94,
      swapCount: 23,
      rating: 4.9,
      responseRate: 98,
      vouches: 12,
      purchaseVerified: true
    },
    joinedAt: "2024-01-15T00:00:00Z"
  },
  {
    id: "u2",
    name: "Leo Park",
    handle: "leo.p",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Leo",
    location: "Riverside Hostel",
    community: "Riverside Hostel",
    bio: "Minimalist wardrobe, maximalist swaps.",
    trust: {
      value: 87,
      swapCount: 14,
      rating: 4.7,
      responseRate: 92,
      vouches: 7,
      purchaseVerified: false
    },
    joinedAt: "2024-03-10T00:00:00Z"
  },
  {
    id: "u3",
    name: "Sofia Rivera",
    handle: "sofia.r",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sofia",
    location: "Maple Neighborhood",
    community: "Maple Neighborhood",
    bio: "Curating a circular closet one swap at a time.",
    trust: {
      value: 91,
      swapCount: 19,
      rating: 4.8,
      responseRate: 95,
      vouches: 9,
      purchaseVerified: true
    },
    joinedAt: "2024-02-05T00:00:00Z"
  },
  {
    id: "u4",
    name: "Jamal Thompson",
    handle: "jamal.t",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jamal",
    location: "Oakdale University",
    community: "Oakdale University",
    bio: "Streetwear collector looking to rotate the rack.",
    trust: {
      value: 79,
      swapCount: 8,
      rating: 4.4,
      responseRate: 85,
      vouches: 4,
      purchaseVerified: false
    },
    joinedAt: "2024-05-20T00:00:00Z"
  },
  {
    id: "u5",
    name: "Aisha Patel",
    handle: "aisha.p",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Aisha",
    location: "Sunset Dorms",
    community: "Sunset Dorms",
    bio: "Thrifting, swapping, repeating.",
    trust: {
      value: 96,
      swapCount: 31,
      rating: 5,
      responseRate: 99,
      vouches: 15,
      purchaseVerified: true
    },
    joinedAt: "2023-11-08T00:00:00Z"
  },
  {
    id: "u6",
    name: "Noah Kim",
    handle: "noah.k",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Noah",
    location: "Birchwood Community",
    community: "Birchwood Community",
    bio: "Engineering student with a soft spot for vintage denim.",
    trust: {
      value: 82,
      swapCount: 11,
      rating: 4.5,
      responseRate: 88,
      vouches: 5,
      purchaseVerified: false
    },
    joinedAt: "2024-04-12T00:00:00Z"
  },
  {
    id: "u7",
    name: "Emma Dubois",
    handle: "emma.d",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    location: "Pine Hill College",
    community: "Pine Hill College",
    bio: "Slow fashion advocate. Clothes are meant to be worn, not wasted.",
    trust: {
      value: 89,
      swapCount: 17,
      rating: 4.7,
      responseRate: 93,
      vouches: 8,
      purchaseVerified: true
    },
    joinedAt: "2024-02-28T00:00:00Z"
  },
  {
    id: "u8",
    name: "Omar Hassan",
    handle: "omar.h",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Omar",
    location: "Cedar Lane Hostel",
    community: "Cedar Lane Hostel",
    bio: "New to swapping \u2014 excited to give clothes a second life.",
    trust: {
      value: 71,
      swapCount: 4,
      rating: 4.2,
      responseRate: 80,
      vouches: 2,
      purchaseVerified: false
    },
    joinedAt: "2024-06-30T00:00:00Z"
  }
];
const currentUser = {
  ...users[0],
  pointsBalance: 1240,
  pointsExpiringSoon: 180,
  unreadNotifications: 3
};
function getUserById(id) {
  return users.find((u) => u.id === id);
}
const reviews = [
  {
    id: "r1",
    authorId: "u2",
    targetId: "u1",
    rating: 5,
    text: "Maya was super quick to respond and the item was exactly as described. Smooth handoff at the campus cafe.",
    createdAt: "2024-07-01T00:00:00Z"
  },
  {
    id: "r2",
    authorId: "u3",
    targetId: "u1",
    rating: 5,
    text: "Great swapper! The jacket looked brand new and the price meter was spot on.",
    createdAt: "2024-06-20T00:00:00Z"
  },
  {
    id: "r3",
    authorId: "u5",
    targetId: "u2",
    rating: 4,
    text: "Friendly and honest about a tiny stain. Would swap again.",
    createdAt: "2024-07-05T00:00:00Z"
  },
  {
    id: "r4",
    authorId: "u1",
    targetId: "u3",
    rating: 5,
    text: "Sofia packed the item with care and included a thank-you note. Lovely experience.",
    createdAt: "2024-06-28T00:00:00Z"
  }
];
function getReviewsForUser(userId) {
  return reviews.filter((r) => r.targetId === userId);
}
export {
  currentUser,
  getReviewsForUser,
  getUserById,
  reviews,
  users
};
