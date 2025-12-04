// small mock dataset: id, title, source, publishedAt, content (long)
// Mock Articles Data
const ARTICLES = [
  {
    id: 'a1',
    title: 'New study shows vitamin D reduces flu severity',
    source: 'HealthTimes',
    publishedAt: '2025-12-03',
    content: 'A randomized controlled trial of 2,000 participants found that daily vitamin D supplementation during winter months led to 40% reduction in flu severity. Participants taking 2000 IU daily experienced shorter illness duration and fewer complications. The study, published in the Journal of Preventive Medicine, tracked participants over two flu seasons. Researchers noted that vitamin D appears to boost immune system response to viral infections. Side effects were minimal, with only 3% reporting mild digestive issues. The findings support recommendations for vitamin D supplementation in regions with limited sunlight exposure during winter.',
    url: 'https://healthtimes.example/article/a1'
  },
  {
    id: 'a2',
    title: 'AI predicts risk of heart disease from routine blood tests',
    source: 'MedDaily',
    publishedAt: '2025-12-02',
    content: 'Researchers used a dataset of over 100,000 blood tests to train a predictive model that can identify heart disease risk 5 years in advance. The AI system analyzes standard biomarkers like cholesterol, triglycerides, and glucose levels with 85% accuracy. Unlike traditional risk calculators, this model identifies subtle patterns invisible to human analysis. The technology could enable earlier interventions and personalized prevention strategies. Clinical trials are underway at three major hospitals. Developers emphasize the AI supplements, not replaces, physician judgment.',
    url: 'https://meddaily.example/article/a2'
  },
  {
    id: 'a3',
    title: 'Mediterranean diet linked to better cognitive function in seniors',
    source: 'Nutrition Today',
    publishedAt: '2025-12-01',
    content: 'A 10-year longitudinal study of 3,500 adults over 65 found those following a Mediterranean diet showed 30% slower cognitive decline. The diet emphasizes olive oil, fish, vegetables, and whole grains while limiting red meat and processed foods. Participants who adhered closely to the diet performed better on memory tests and had lower rates of dementia diagnosis. Researchers believe the anti-inflammatory properties and healthy fats play key roles. The findings add to growing evidence that dietary choices significantly impact brain health in aging populations.',
    url: 'https://nutritiontoday.example/article/a3'
  },
  {
    id: 'a4',
    title: 'Breakthrough treatment shows promise for chronic back pain',
    source: 'Pain Management Review',
    publishedAt: '2025-11-30',
    content: 'A new non-invasive therapy combining electrical stimulation with targeted exercises reduced chronic lower back pain by 60% in clinical trials. The treatment, called neuromuscular recalibration therapy, helps retrain nerve pathways that perpetuate pain signals. Unlike opioids, it has no addiction risk and minimal side effects. The 12-week program requires two sessions per week with a trained therapist. Insurance coverage is being negotiated. Early results suggest benefits persist for at least 6 months after treatment completion.',
    url: 'https://painmanagement.example/article/a4'
  },
  {
    id: 'a5',
    title: 'Sleep deprivation linked to increased inflammation',
    source: 'Sleep Science Journal',
    publishedAt: '2025-11-29',
    content: 'New research reveals that even one night of poor sleep triggers inflammatory responses in the body. Scientists measured inflammatory markers in 200 volunteers after varying sleep durations. Those sleeping less than 6 hours showed 40% higher inflammation levels. Chronic inflammation contributes to heart disease, diabetes, and autoimmune conditions. The study emphasizes sleep as a critical factor in disease prevention. Researchers recommend consistent 7-9 hour sleep schedules and addressing sleep disorders promptly.',
    url: 'https://sleepscience.example/article/a5'
  }
];


export default ARTICLES;
