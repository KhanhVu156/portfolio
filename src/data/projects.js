import { GITHUB_USER } from './profile.js'

/**
 * Các dự án lấy từ GitHub: https://github.com/KhanhVu156
 * Mô tả được tóm tắt từ README của từng repo.
 * Repo mới trên GitHub mà chưa có ở đây vẫn tự hiện ra (xem useGithubRepos.js).
 */
export const categories = [
  { id: 'all', label: 'All' },
  { id: 'embedded', label: 'Embedded' },
  { id: 'iot', label: 'IoT' },
  { id: 'web', label: 'Web' },
  { id: 'algorithms', label: 'Algorithms' },
]

export const projects = [
  {
    repo: 'stm32_iot_edge_ai',
    title: 'STM32 Edge AI IoT Dashboard',
    summary: 'STM32F103 temperature monitoring with on-device anomaly detection and a real-time web dashboard.',
    description:
      'A remote monitoring and control system built on the STM32F103C8T6 microcontroller with an LM35 temperature sensor, simulated in Proteus. Bare-metal C firmware talks to a Flask gateway over a virtual COM port, and an Edge AI anomaly-detection algorithm flags temperature faults directly on the MCU without relying on the cloud.',
    technologies: ['C', 'STM32 HAL', 'Python', 'Flask', 'Tailwind CSS', 'Proteus'],
    categories: ['embedded', 'iot'],
    demo: 'https://stm32-iot-edge-ai.onrender.com/',
  },
  {
    repo: 'dijkstra_heapsort_fibonacci',
    title: 'Dijkstra & Heapsort Benchmark Suite',
    summary: 'Shortest-path and in-place sorting engine in C++17 with a hand-written Min-Heap and performance tuning.',
    description:
      'A cross-integration of a shortest-path project (Dijkstra on undirected graphs) and an in-place Heapsort project. Instead of std::priority_queue it ships a custom Min-Heap built on sift-up / sift-down, giving full control over memory and comparisons, plus CPU and memory optimizations and a Python benchmarking toolkit.',
    technologies: ['C++17', 'Python', 'CMake', 'Data Structures'],
    categories: ['algorithms'],
  },
  {
    repo: 'personal_planner',
    title: 'Personal Planner',
    summary: 'Personal finance and task management web app with multi-tier optimization and distributed caching.',
    description:
      'An information-systems project grown into a production-style web app for managing personal finances and tasks. It focuses on handling large data sets, saving server resources (RAM/CPU) and delivering an SPA-like experience, using Turso (LibSQL) for storage, Upstash Redis for caching and Brevo for transactional email.',
    technologies: ['Python', 'Flask', 'Turso / LibSQL', 'Redis', 'Brevo', 'Tailwind CSS'],
    categories: ['web'],
    demo: 'https://personal-planner-kkac.onrender.com/',
  },
  {
    repo: 'chinh_hop_app',
    title: 'Chinh Hop Visualizer',
    summary: 'Algorithm visualizer that enumerates k-permutations of n elements, with Redis caching and Docker.',
    description:
      'A Data Structures & Algorithms course project (PTIT, INT13185) extended into a production-style algorithm visualizer. It lists k-permutations without repetition using both the next-permutation generation method and recursive backtracking, with distributed caching on Redis and a Docker-ready deployment.',
    technologies: ['Python', 'Flask', 'Redis', 'Docker', 'JavaScript'],
    categories: ['web', 'algorithms'],
    demo: 'https://chinh-hop-app.onrender.com/',
  },
  {
    repo: 'slot_machine',
    title: 'Slot Machine Web Game',
    summary: 'Full-stack Django slot machine game with an AJAX SPA flow, pity system and dark/light mode.',
    description:
      'A learning project (no real gambling) that showcases full-stack skills: a Django backend with concurrency handling and a "pity" luck-compensation system, and an AJAX + Bootstrap single-page frontend with responsive layout and dark/light mode.',
    technologies: ['Python', 'Django', 'SQLite', 'Bootstrap', 'AJAX'],
    categories: ['web'],
  },
].map((p) => ({ ...p, url: `https://github.com/${GITHUB_USER}/${p.repo}` }))

/** Ảnh preview do GitHub tự sinh cho mỗi repo */
export const repoImage = (repo) => `https://opengraph.githubassets.com/1/${GITHUB_USER}/${repo}`
