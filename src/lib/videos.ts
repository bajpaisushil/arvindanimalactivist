export type Video = {
  id: string;
  title: string;
  /** Where it happened, or who is in it. */
  note: string;
  /** Missing for videos the site picks up from YouTube by itself. */
  length?: string;
  /** Used only when YouTube cannot be reached. See stats.ts. */
  views: number;
};

export const LECTURES: Video[] = [
  {
    id: "hiJKbXZrgts",
    title: "Why Vegan?",
    note: "M.S. Ramaiah Medical College, Bangalore, 2019",
    length: "49:46",
    views: 464_000,
  },
  {
    id: "RG8kY11lIgo",
    title: "Most Logical Speech You Will Ever Hear",
    note: "NIT Trichy, 2022",
    length: "58:39",
    views: 103_000,
  },
  {
    id: "jXP3-dMsk98",
    title: "Why Vegan? The latest lecture",
    note: "Mount Carmel College, Bangalore, 2024",
    length: "48:33",
    views: 16_000,
  },
];

export const DEBATES: Video[] = [
  {
    id: "AJ4qOdRTq1M",
    title: "Paari Saalan vs Arvind",
    note: "In Tamil, at Vallal Media",
    length: "2:31:25",
    views: 345_000,
  },
  {
    id: "qvDLE10xhUA",
    title: "Lakhshya Speaks vs Arvind",
    note: "Caste, Periyar and vegetarians",
    length: "2:45:53",
    views: 153_000,
  },
  {
    id: "gwhcJqlCeV0",
    title: "I Don't Want To Take Supplements",
    note: "With Without Makeup with Vishwa",
    length: "2:51:25",
    views: 125_000,
  },
  {
    id: "hIVFxAWJLa4",
    title: "Feelings vs Facts",
    note: "With Arpit Explains",
    length: "2:36:52",
    views: 122_000,
  },
  {
    id: "7FXYzSS0QBg",
    title: "Bioshala Explores Veganism",
    note: "Biology, values and social constructs",
    length: "2:21:41",
    views: 94_000,
  },
  {
    id: "nxpHtjo0SOM",
    title: "Aman Duggal vs Arvind",
    note: "Nutrition, philosophy and logic",
    length: "2:39:41",
    views: 78_000,
  },
  {
    id: "cBa6kX_CLIE",
    title: "How Many Supplements Will You Take?",
    note: "With Dr. Karuppiah",
    length: "1:56:02",
    views: 59_000,
  },
  {
    id: "y_jmCjypZKg",
    title: "Paari Saalan vs Arvind, in English",
    note: "The viral Tamil debate, for everyone else",
    length: "2:30:50",
    views: 42_000,
  },
  {
    id: "uY3eW2P9WyA",
    title: "Arvind Convinces Opponent to Go Vegan",
    note: "With Vivek Mettary",
    length: "2:13:13",
    views: 39_000,
  },
];

/** His podcast playlist, and a short announcement in it that is not a debate. */
export const F2F_PLAYLIST = {
  id: "PLelm-TF5YbFs6JbDumhNEyEq8BDuMYReo",
  skip: ["Ev08MlNrJJg"],
};

export const SHOWS: Video[] = [
  {
    id: "vn3zrVFzoxU",
    title: "Is Going Vegan Actually Healthy or Harmful?",
    note: "On Dr Pal's podcast, 2026",
    length: "1:23:52",
    views: 391_000,
  },
  {
    id: "SgQxgmbmSW8",
    title: "Do We Care about Cows",
    note: "On Nope with Kunal Kamra, 2025",
    length: "54:03",
    views: 137_000,
  },
  {
    id: "fo6-HKtJbQA",
    title: "Vegan's Day Out",
    note: "Go Vegan show, Sankara TV",
    length: "49:57",
    views: 76_000,
  },
  {
    id: "28OxXxTUrqo",
    title: "TV interview, episode 1",
    note: "Go Vegan show, Sankara TV",
    length: "24:54",
    views: 34_000,
  },
  {
    id: "TeB4l-vJpOc",
    title: "Indian Dairy Exposed",
    note: "Go Vegan show, Sankara TV",
    length: "44:02",
    views: 15_000,
  },
];

export const REPLIES: Video[] = [
  {
    id: "4rYp6EjvlJ8",
    title: "Response to Dr. Zakir Naik",
    note: "On the reasons he gives to eat meat",
    length: "16:13",
    views: 169_000,
  },
  {
    id: "eNGOyT6q_Kc",
    title: "Is Eating Non-Veg Unethical?",
    note: "A reply to Sadhguru",
    length: "15:05",
    views: 152_000,
  },
  {
    id: "ikUBVD5mmLQ",
    title: "Is Milking Cows Animal Cruelty?",
    note: "Another reply to Sadhguru",
    length: "8:33",
    views: 137_000,
  },
  {
    id: "-jdwzFLZIYg",
    title: "Response to Prateek Borade",
    note: "On claims about vegan propaganda",
    length: "46:52",
    views: 62_000,
  },
];

export const RAP = {
  id: "ahIBZn76ZVQ",
  title: "Is Veganism Too Expensive?",
  /** Seconds: when the food list starts and ends in the video. */
  start: 5.6,
  end: 19.6,
};

/** Word timings taken from the captions of the video above. */

/** A word, and the second he starts saying it. */
export type TimedWord = { at: number; name: string };

export const FOODS: TimedWord[] = [
  { at: 5.78, name: "Idli" },
  { at: 6.1, name: "dosa" },
  { at: 6.5, name: "chutney" },
  { at: 6.82, name: "sambar" },
  { at: 7.22, name: "poori" },
  { at: 7.5, name: "masala" },
  { at: 7.86, name: "chapati" },
  { at: 8.22, name: "kurma" },
  { at: 8.58, name: "poha" },
  { at: 8.9, name: "upma" },
  { at: 9.22, name: "pongal" },
  { at: 9.58, name: "khichdi" },
  { at: 9.94, name: "uttapam" },
  { at: 10.3, name: "idiyappam" },
  { at: 10.74, name: "lemon rice" },
  { at: 11.18, name: "tomato rice" },
  { at: 11.62, name: "coconut rice" },
  { at: 12.14, name: "coriander rice" },
  { at: 12.62, name: "pudina rice" },
  { at: 13.06, name: "tamarind rice" },
  { at: 13.5, name: "veg biryani" },
  { at: 13.98, name: "veg fried rice" },
  { at: 14.66, name: "veg pulao" },
  { at: 15.18, name: "Schezwan noodles" },
  { at: 15.82, name: "gobi Manchurian" },
  { at: 16.38, name: "mushroom Manchurian" },
  { at: 17.14, name: "bhel puri" },
  { at: 17.82, name: "pani puri" },
  { at: 18.42, name: "vada pav" },
  { at: 18.98, name: "samosa" },
];

/** His protein answer in a lecture Q&A. The names come at 4:06. */
export const PROTEIN_RAP = {
  id: "HLZ0L1DpWt4",
  title: "Where Is The Protein? | If Eminem Was Vegan Sequel",
  start: 245.4,
  end: 252.4,
};

export const AMINO_ACIDS: TimedWord[] = [
  { at: 245.96, name: "Cysteine" },
  { at: 246.44, name: "histidine" },
  { at: 246.92, name: "isoleucine" },
  { at: 247.48, name: "leucine" },
  { at: 247.84, name: "lysine" },
  { at: 248.24, name: "methionine" },
  { at: 248.76, name: "phenylalanine" },
  { at: 249.32, name: "threonine" },
  { at: 249.8, name: "tryptophan" },
  { at: 250.28, name: "tyrosine" },
  { at: 250.92, name: "valine" },
];

/** What he shows at NIT Trichy when students ask where the protein is. */
export const PROTEIN_FOODS = {
  href: "https://www.youtube.com/watch?v=RG8kY11lIgo&t=2023s",
  names: [
    "Soybeans",
    "tofu",
    "soy chunks",
    "urad dal",
    "channa",
    "toor dal",
    "ragi",
    "wheat",
    "amaranth",
  ],
};

export const GUIDE = {
  id: "QbSJLMwz3cY",
  title: "Ultimate Guide To Veganism in India",
};

export const CHAPTERS: { at: number; label: string }[] = [
  { at: 88, label: "Carbs, fats and proteins" },
  { at: 305, label: "Low carb vegan protein" },
  { at: 944, label: "What I eat in a day" },
  { at: 1206, label: "B vitamins" },
  { at: 1608, label: "Calcium without milk" },
  { at: 1885, label: "Probiotics and gut health" },
  { at: 2071, label: "Supplements for vegans" },
  { at: 2375, label: "Already low in B12 or vitamin D" },
  { at: 2672, label: "Dairy alternatives" },
  { at: 3011, label: "Meat alternatives" },
  { at: 3103, label: "Egg alternatives" },
  { at: 3337, label: "Vegan snacks list" },
  { at: 3520, label: "How to order food outside" },
  { at: 3857, label: "Handling cravings" },
];
