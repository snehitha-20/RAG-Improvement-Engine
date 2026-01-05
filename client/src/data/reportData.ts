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
  limitations: [
    {
      paper: "Chain-of-Thought Prompting (Wei et al.)",
      limitation: "CoT only emerges at scale (>100B params) and can still produce logical hallucinations in intermediate steps.",
      solution: "RAG provides 'grounding evidence' for each step in the chain. By retrieving specific math rules or facts for each intermediate step, the model is less likely to drift into fabrication."
    },
    {
      paper: "InstructGPT (Ouyang et al.)",
      limitation: "Models can be over-aligned to human preferences, leading to 'hedging' or refusal to answer factual questions if they perceive a risk.",
      solution: "RAG injects 'authoritative' context. When a model has a verified source in its prompt, it is more confident in providing direct answers rather than evasive alignment-forced responses."
    },
    {
      paper: "Self-Consistency (Wang et al.)",
      limitation: "High computational cost due to sampling multiple paths; doesn't help if all paths are based on the same missing info.",
      solution: "RAG reduces the variance of sampling. Instead of random diversity, RAG retrieves diverse perspectives (e.g., opposing viewpoints from different papers), forcing the model to reconcile distinct evidence."
    },
    {
      paper: "PaLM (Chowdhery et al.)",
      limitation: "Static knowledge cutoff. The model is unaware of research published after its training data (late 2021).",
      solution: "Retrieval-Augmented Generation continuously updates the model's knowledge base without retraining, allowing PaLM to reason about 2024-2025 research."
    },
    {
      paper: "Constitutional AI (Bai et al.)",
      limitation: "The 'Constitution' is fixed and may not cover specific enterprise regulatory requirements or niche domain ethics.",
      solution: "Dynamic RAG-based Constitutions. Retrieve specific 'policy snippets' relevant to the user query and inject them as temporary principles for that specific generation."
    },
    {
      paper: "LLaMA (Touvron et al.)",
      limitation: "Smaller models (7B/13B) have lower 'internal knowledge density' and are more prone to hallucinating facts compared to 65B+ models.",
      solution: "Knowledge Offloading. RAG allows 7B models to perform like 70B models by moving the 'storage' of facts from weights to an external vector database."
    },
    {
      paper: "Attention Is All You Need (Vaswani et al.)",
      limitation: "Quadratic complexity of self-attention limits the context window (historically 512-2048 tokens).",
      solution: "RAG acts as 'Virtual Long Context'. Instead of fitting 100k tokens in the transformer, RAG compresses 100M tokens into the most relevant 2k tokens for the current query."
    },
    {
      paper: "Chinchilla Scaling Laws (Hoffmann et al.)",
      limitation: "Focuses on pre-training efficiency but doesn't solve the fact that even 'optimally trained' models eventually hit a scaling wall for rare facts.",
      solution: "RAG solves the 'Long Tail' problem. Models can be smaller (Chinchilla-optimal) while external RAG handles the infinite long-tail of rare enterprise data."
    },
    {
      paper: "GPT-3 (Brown et al.)",
      limitation: "Few-shot prompting depends heavily on the quality of examples; if examples are biased, the output follows.",
      solution: "Dynamic Exemplar Selection via RAG. Retrieve the most relevant few-shot examples from a library based on the user's specific query to minimize bias and maximize relevance."
    },
    {
      paper: "Emergent Abilities of LLMs (Wei et al.)",
      limitation: "Unpredictability. Emergent abilities appear 'suddenly', making them hard to rely on for mission-critical apps.",
      solution: "Deterministic Scaffolding. RAG provides a predictable structure where the LLM is only allowed to generate based on the provided context, curbing 'unpredictable' emergent behavior."
    }
  ],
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
      keywords: ["chain", "thought", "reasoning", "cot"],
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
      keywords: ["llama", "chinchilla", "token", "compute", "hoffmann"],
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
      keywords: ["constitutional", "harmless", "labels", "human", "feedback"],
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
    {
      id: 4,
      query: "What is the Transformer architecture based on?",
      keywords: ["transformer", "attention", "vaswani", "recurrence"],
      baseline: {
        source: "NIPS-2017-attention-is-all-you-need.pdf",
        content: "...Recurrent neural networks, long short-term memory [12] and gated recurrent [7] neural networks in particular, have been firmly established as state of the art approaches...",
        relevance: "Low",
        note: "Retrieved the background section about RNNs rather than the proposed architecture.",
      },
      improved: {
        source: "NIPS-2017-attention-is-all-you-need.pdf",
        content: "We propose a new simple network architecture, the Transformer, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely. The Transformer allows for significantly more parallelization...",
        relevance: "High",
        note: "Identifies the core shift from recurrence to pure attention mechanism.",
      },
    },
    {
      id: 5,
      query: "How does InstructGPT align models with human intent?",
      keywords: ["instructgpt", "rlhf", "alignment", "intent", "ppo"],
      baseline: {
        source: "2203.02155v1.pdf (InstructGPT)",
        content: "...large language models can generate outputs that are untruthful, toxic, or simply not helpful to the user. In other words, these models are not aligned with their users...",
        relevance: "Medium",
        note: "Describes the problem of misalignment but not the solution method.",
      },
      improved: {
        source: "2203.02155v1.pdf (InstructGPT)",
        content: "We use reinforcement learning from human feedback (RLHF) to fine-tune GPT-3... starting with a set of labeler demonstrations... we then collect a dataset of rankings... which we use to further fine-tune this supervised model using RLHF with the PPO algorithm.",
        relevance: "High",
        note: "Details the specific three-step process (SFT, RM training, PPO) for alignment.",
      },
    },
    {
      id: 6,
      query: "What is the decoding strategy of Self-Consistency?",
      keywords: ["self-consistency", "decoding", "paths", "marginalizing", "greedy"],
      baseline: {
        source: "2203.11171v4.pdf (Self-Consistency)",
        content: "...language models have demonstrated remarkable success across a range of NLP tasks, their ability to demonstrate reasoning is often seen as a limitation...",
        relevance: "Low",
        note: "Generic intro about reasoning limitations.",
      },
      improved: {
        source: "2203.11171v4.pdf (Self-Consistency)",
        content: "We propose a new decoding strategy, self-consistency... It first samples a diverse set of reasoning paths instead of only taking the greedy one, and then selects the most consistent answer by marginalizing out the sampled reasoning paths.",
        relevance: "High",
        note: "Accurately captures the 'sample-and-marginalize' mechanism that replaces greedy decoding.",
      },
    },
    {
      id: 7,
      query: "What infrastructure was used to train PaLM?",
      keywords: ["palm", "pathways", "tpu", "infrastructure", "scaling"],
      baseline: {
        source: "2204.02311v5.pdf (PaLM)",
        content: "...Large language models have been shown to achieve remarkable performance across a variety of natural language tasks using few-shot learning...",
        relevance: "Low",
        note: "General intro about few-shot learning.",
      },
      improved: {
        source: "2204.02311v5.pdf (PaLM)",
        content: "We trained PaLM on 6144 TPU v4 chips using Pathways, a new ML system which enables highly efficient training across multiple TPU Pods. We demonstrate continued benefits of scaling by achieving state-of-the-art results...",
        relevance: "High",
        note: "Specifies the exact hardware (6144 TPU v4) and software (Pathways) used for training.",
      }
    }
  ],
};
