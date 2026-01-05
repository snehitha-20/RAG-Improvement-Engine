export const REPORT_DATA = {
  meta: {
    title: "Optimizing RAG for Enterprise: Moving Beyond Naive Retrieval",
    date: "January 03, 2026",
    author: "AI Research Team",
    baseline: "Dense Vector Search (OpenAI text-embedding-3-small) with fixed 512-token chunks.",
    improved: "Hybrid Search (Dense + BM25) with Parent Document Retrieval and Cross-Encoder Reranking.",
  },
  metrics: {
    precision: { baseline: 42.5, improved: 78.2, label: "Precision@5" },
    recall: { baseline: 56.1, improved: 89.4, label: "Recall@5" },
    faithfulness: { baseline: 64.0, improved: 94.0, label: "Faithfulness Score" },
    latency: { baseline: 120, improved: 450, label: "Avg Latency (ms)" },
  },
  strategy: {
    baseline: {
      title: "Baseline: Naive Dense Retrieval",
      steps: [
        "PDF Parsing via PyPDF2",
        "Recursive Character Chunking (512 tokens, 50 overlap)",
        "Vector Embedding (text-embedding-3-small)",
        "Cosine Similarity Search (Top-K)",
      ],
      limitations: [
        "Loses semantic context in small chunks",
        "Misses exact keyword matches (e.g., specific acronyms)",
        "Retrieves irrelevant sections that share generic keywords",
      ],
    },
    improved: {
      title: "Proposed: Context-Aware Hybrid Retrieval",
      steps: [
        "Semantic Chunking (maintains document structure)",
        "Hybrid Search: Dense Vectors + Sparse BM25 (Keyword)",
        "Parent Document Retrieval: Returns larger context window around hits",
        "Cross-Encoder Reranking: Re-scores top 50 results for relevance",
      ],
      benefits: [
        "Preserves complete logical thoughts via parent retrieval",
        "Captures both semantic meaning and specific terminology",
        "Filters out 'hallucinated' matches via reranking",
      ],
    },
  },
  comparisons: [
    {
      id: 1,
      query: "How does Chain-of-Thought prompting improve reasoning in large language models?",
      baseline: {
        source: "2203.02155v1.pdf (InstructGPT)",
        content: "...language models can be 'prompted' to perform a range of natural language processing tasks. However, these models often express unintended behaviors... This result holds true even when we add a few-shot prompt to GPT-3...",
        relevance: "Low",
        note: "Retrieved based on 'prompting' keyword but discusses instruction following, not reasoning chains.",
      },
      improved: {
        source: "2201.11903v6.pdf (Chain-of-Thought)",
        content: "We explore how generating a chain of thought—a series of intermediate reasoning steps—significantly improves the ability of large language models to perform complex reasoning... Chain-of-thought prompting allows models to decompose multi-step problems into intermediate steps...",
        relevance: "High",
        note: "Correctly identifies the core definition and mechanism from the seminal paper.",
      },
    },
    {
      id: 2,
      query: "What is the key difference between LLaMA and Chinchilla regarding training tokens?",
      baseline: {
        source: "2302.13971v1.pdf (LLaMA)",
        content: "...recent work from Hoffmann et al. (2022) shows that, for a given compute budget, the best performances are not achieved by the largest models... We train our models on trillions of tokens...",
        relevance: "Medium",
        note: "Captures the general topic but misses the specific comparative argument about inference budget.",
      },
      improved: {
        source: "2302.13971v1.pdf (LLaMA)",
        content: "The objective of the scaling laws from Hoffmann et al. (2022) [Chinchilla] is to determine how to best scale the dataset... However, this objective disregards the inference budget... LLaMA-13B outperforms GPT-3 on most benchmarks, despite being 10× smaller... by training on more tokens than typically used.",
        relevance: "High",
        note: "Retrieves the specific paragraph contrasting Chinchilla's training-compute focus vs LLaMA's inference-compute focus.",
      },
    },
    {
      id: 3,
      query: "Does Constitutional AI require human labels for harmfulness?",
      baseline: {
        source: "2212.08073v1.pdf (Constitutional AI)",
        content: "We would like to train AI systems that remain helpful, honest, and harmless... We focus on fine-tuning approaches to aligning language models. Specifically, we use reinforcement learning from human feedback (RLHF)...",
        relevance: "Low (Misleading)",
        note: "Baseline retrieved the generic intro which mentions RLHF, contradicting the specific novelty of Constitutional AI (RLAIF).",
      },
      improved: {
        source: "2212.08073v1.pdf (Constitutional AI)",
        content: "We experiment with methods for training a harmless AI assistant through self-improvement, without any human labels identifying harmful outputs... The only human oversight is provided through a list of rules or principles...",
        relevance: "High",
        note: "Correctly retrieves the claim that NO human labels are used for harmfulness.",
      },
    },
  ],
};
