import React from 'react';
import './Blog.css';

function Blog() {
  const articles = [
    {
      title: "How to Implement RAG Systems for Enterprise Knowledge Management",
      category: "AI Development",
      date: "March 15, 2024",
      excerpt: "A comprehensive guide to building Retrieval Augmented Generation systems that actually work in production environments."
    },
    {
      title: "The Real Cost of AI Implementation: Beyond the Hype",
      category: "AI Strategy",
      date: "March 10, 2024",
      excerpt: "Breaking down the actual costs, timelines, and ROI expectations for AI projects in 2024."
    },
    {
      title: "Computer Vision in Manufacturing: 5 Use Cases with Proven ROI",
      category: "Computer Vision",
      date: "March 5, 2024",
      excerpt: "Real-world applications of AI-powered visual inspection systems in manufacturing environments."
    },
    {
      title: "Building vs Buying: When to Use Off-the-Shelf AI vs Custom Solutions",
      category: "AI Strategy",
      date: "February 28, 2024",
      excerpt: "A decision framework for choosing between existing AI tools and custom-built solutions."
    },
    {
      title: "Agentic AI: The Next Evolution Beyond Chatbots",
      category: "AI Development",
      date: "February 22, 2024",
      excerpt: "Understanding autonomous AI agents that can execute multi-step workflows without human intervention."
    },
    {
      title: "How to Scale Your Engineering Team Without Hiring Full-Time",
      category: "Staffing",
      date: "February 18, 2024",
      excerpt: "Strategies for augmenting your development capacity with remote dedicated teams."
    },
    {
      title: "LLM Fine-Tuning vs Prompt Engineering: Which Approach is Right?",
      category: "AI Development",
      date: "February 12, 2024",
      excerpt: "Comparing different approaches to customizing large language models for your use case."
    },
    {
      title: "Digital Transformation in Healthcare: AI Use Cases That Work",
      category: "Industry Insights",
      date: "February 5, 2024",
      excerpt: "Practical AI applications in healthcare that deliver measurable improvements in patient care."
    },
    {
      title: "The Hidden Costs of Technical Debt in AI Projects",
      category: "Engineering",
      date: "January 30, 2024",
      excerpt: "Why cutting corners in AI development leads to expensive problems down the road."
    },
    {
      title: "From Prototype to Production: Deploying AI Systems at Scale",
      category: "DevOps",
      date: "January 25, 2024",
      excerpt: "Best practices for taking AI models from development to production-ready systems."
    }
  ];

  return (
    <div className="blog">
      <section className="blog-hero">
        <div className="blog-container">
          <h1 className="blog-hero-title">Insights & Blog</h1>
          <p className="blog-hero-subtitle">Practical insights on AI adoption and digital transformation</p>
        </div>
      </section>

      <section className="blog-main">
        <div className="blog-container">
          <div className="articles-grid">
            {articles.map((article, index) => (
              <article key={index} className="article-card">
                <div className="article-category">{article.category}</div>
                <h2 className="article-title">{article.title}</h2>
                <p className="article-excerpt">{article.excerpt}</p>
                <div className="article-footer">
                  <span className="article-date">{article.date}</span>
                  <a href="#read" className="article-link">Read More →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog;
