const flaggedListings = [
  {
    id: "f1",
    itemId: "i6",
    reason: "Condition mismatch: listed as 'like-new' but photos show pilling and a small hole near the hem.",
    confidence: 87,
    severity: "high",
    submittedAt: "2024-07-10T09:23:00Z",
    status: "open"
  },
  {
    id: "f2",
    itemId: "i12",
    reason: "Price outlier: listed points are 3.5\xD7 the suggested fair range for this category and condition.",
    confidence: 72,
    severity: "medium",
    submittedAt: "2024-07-09T16:45:00Z",
    status: "open"
  },
  {
    id: "f3",
    itemId: "i19",
    reason: "Missing required photo angles: only one image provided, no close-up of fabric or label.",
    confidence: 61,
    severity: "low",
    submittedAt: "2024-07-08T11:12:00Z",
    status: "reviewed"
  },
  {
    id: "f4",
    itemId: "i8",
    reason: "Potential brand misrepresentation: logo placement differs from official product photos.",
    confidence: 79,
    severity: "high",
    submittedAt: "2024-07-07T14:30:00Z",
    status: "open"
  },
  {
    id: "f5",
    itemId: "i3",
    reason: "Tags appear inconsistent with item type (jacket tagged as 'dress').",
    confidence: 55,
    severity: "low",
    submittedAt: "2024-07-06T10:05:00Z",
    status: "resolved"
  }
];
export {
  flaggedListings
};
