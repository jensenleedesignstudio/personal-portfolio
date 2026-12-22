export const projects = [
  {
    slug: "pixefy-me",
    title: "pixefy me",
    description: "an ai-powered platform using computer vision and generative AI to turn photos into personalised pixel-art avatars",
  },
  {
    slug: "block-brawl",
    title: "block brawl",
    description: "a fast pace arcade boxing game using webcam-based controls and reinforced learning opponents",
  },
  {
    slug: "3d-liver-tumour-segmentation",
    title: "3d liver tumour segmentation",
    heading: "3d liver tumour model",
    description: "a 3d medical imaging project for liver tumour segmentation using deep learning techniques",
  },
  {
    slug: "vigor-momentum",
    title: "vigor momentum",
    description: "an all-in-one fitness tracking application using large data structures and algorithms",
  },
];

export const posts = [
  {
    slug: "the-beauty-of-failure",
    title: "the beauty of failure",
    status: "coming soon",
    date: "2026-12-15",
    description: "accepting failure, living with failure, thriving with failure",
  },
  {
    slug: "my-thoughts-on-uni",
    title: "my thoughts on university so far",
    date: "2026-11-14",
    description: "waterloo and the breakdown of my first 2 months",
  },
  {
    slug: "my-thoughts-on-gaming",
    title: "my thoughts on gaming",
    status: "preview",
    date: "2026-11-10",
    description: "a reflection on gaming and its impact on my life",
  },
  {
    slug: "romantic-obsession",
    title: "romantic obsession",
    date: "2026-11-09",
    description: "your lack of personal purpose is causing your romantic obsession",
  },
];

// Send only the page labels to the interactive header.
export const pageTitles = Object.fromEntries([
  ...projects.map(({ slug, title, heading }) => [`/projects/${slug}`, heading ?? title]),
  ...posts.map(({ slug, title }) => [`/writing/${slug}`, title]),
]);
