/** Topics in the Lab. Add an entry here and a page at src/pages/lab/<slug>.astro. */
export type Topic = { slug: string; title: string; area: string; summary: string };

export const topics: Topic[] = [
  {
    slug: 'linear-regression',
    title: 'Linear regression',
    area: 'Regression',
    summary: 'Move a line through the data and watch the squared errors shrink as it approaches the best fit.',
  },
  {
    slug: 'polynomial-regression',
    title: 'Polynomial regression',
    area: 'Regression',
    summary: 'Raise the degree of a curve and see it go from too simple to memorising the noise.',
  },
  {
    slug: 'logistic-regression',
    title: 'Logistic regression',
    area: 'Classification',
    summary: 'Train an S-shaped curve to give probabilities, then move the threshold to trade mistakes.',
  },
  {
    slug: 'knn',
    title: 'K-nearest neighbours',
    area: 'Classification',
    summary: 'Place a new point and let its closest neighbours vote on which class it belongs to.',
  },
  {
    slug: 'decision-trees',
    title: 'Decision trees',
    area: 'Classification',
    summary: 'Grow a tree one level at a time and see each question cut the data into purer groups.',
  },
  {
    slug: 'gradient-descent',
    title: 'Gradient descent',
    area: 'Training',
    summary: 'Drop a ball on a loss curve, set the learning rate and watch how a model walks downhill.',
  },
  {
    slug: 'activation-functions',
    title: 'Activation functions',
    area: 'Neural networks',
    summary: 'Compare the curves that decide how strongly a neuron fires, and what their slopes mean for learning.',
  },
  {
    slug: 'k-means',
    title: 'K-means clustering',
    area: 'Clustering',
    summary: 'Step through assigning and moving centres until unlabelled points settle into groups.',
  },
  {
    slug: 'dbscan',
    title: 'DBSCAN',
    area: 'Clustering',
    summary: 'Grow clusters from crowded regions, follow any shape and leave stray points as noise.',
  },
  {
    slug: 'hierarchical-clustering',
    title: 'Hierarchical clustering',
    area: 'Clustering',
    summary: 'Merge the closest groups one by one, read the tree and cut it wherever you like.',
  },
];

export const labUrl = (slug = '') =>
  `${import.meta.env.BASE_URL.replace(/\/$/, '')}/lab/${slug ? `${slug}/` : ''}`;
