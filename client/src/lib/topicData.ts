import { Radio, Atom, Brain, LucideIcon } from "lucide-react";

export interface TopicData {
  id: string;
  icon: LucideIcon;
  title: string;
  subtitle: string;
  overview: string;
  sections: {
    title: string;
    content: string;
  }[];
  features: {
    title: string;
    description: string;
  }[];
  gradientFrom: string;
  gradientTo: string;
}

export const topicsData: Record<string, TopicData> = {
  "6g": {
    id: "6g",
    icon: Radio,
    title: "6G Networks",
    subtitle: "Future of Internet",
    overview: "The sixth generation of wireless technology promises to revolutionize connectivity with unprecedented speeds, near-zero latency, and the ability to support billions of connected devices simultaneously. 6G will integrate AI, sensing capabilities, and satellite networks to create a truly global, intelligent communication infrastructure.",
    sections: [
      {
        title: "Revolutionary Speed & Performance",
        content: "6G networks are expected to deliver peak data rates of up to 1 terabit per second (Tbps), which is 100 times faster than 5G. This extraordinary speed will enable instant downloads of ultra-high-definition content, real-time holographic communications, and seamless streaming of immersive virtual reality experiences. The ultra-low latency of less than 1 millisecond will make remote surgery, autonomous vehicles, and tactile internet applications a practical reality.",
      },
      {
        title: "AI-Native Architecture",
        content: "Unlike previous generations, 6G will have artificial intelligence built into its core architecture. The network itself will be intelligent, capable of self-optimization, predictive maintenance, and autonomous decision-making. This AI integration will enable the network to adapt in real-time to changing conditions, predict user needs, and allocate resources efficiently without human intervention.",
      },
      {
        title: "Universal Coverage",
        content: "6G aims to provide truly universal connectivity by integrating terrestrial networks with satellite systems and high-altitude platforms. This multi-layered approach will eliminate coverage gaps, bringing high-speed internet to remote areas, oceans, and even airborne vehicles. The technology will support seamless handovers between different network layers, ensuring uninterrupted connectivity anywhere on Earth.",
      },
      {
        title: "Sensing and Positioning",
        content: "Beyond traditional communication, 6G will incorporate advanced sensing capabilities, enabling the network to detect and map the physical environment. This will support applications like precise indoor positioning (centimeter-level accuracy), environmental monitoring, and gesture recognition. The network will essentially serve as a distributed sensor system, gathering real-time data about the world around us.",
      },
    ],
    features: [
      {
        title: "Terabit Speeds",
        description: "Peak data rates up to 1 Tbps, 100x faster than 5G",
      },
      {
        title: "Sub-Millisecond Latency",
        description: "Ultra-responsive connections for real-time applications",
      },
      {
        title: "AI Integration",
        description: "Intelligent networks with built-in machine learning",
      },
      {
        title: "Holographic Communication",
        description: "Real-time 3D telepresence and immersive experiences",
      },
      {
        title: "Global Coverage",
        description: "Seamless connectivity via satellites and terrestrial networks",
      },
      {
        title: "Advanced Sensing",
        description: "Network-enabled environmental awareness and positioning",
      },
    ],
    gradientFrom: "from-primary",
    gradientTo: "to-chart-2",
  },
  quantum: {
    id: "quantum",
    icon: Atom,
    title: "Quantum Computing",
    subtitle: "Computing Revolution",
    overview: "Quantum computing represents a paradigm shift in computational power by harnessing the principles of quantum mechanics. Unlike classical computers that use bits (0s and 1s), quantum computers use quantum bits or 'qubits' that can exist in multiple states simultaneously, enabling them to solve certain problems exponentially faster than any classical computer could.",
    sections: [
      {
        title: "Quantum Supremacy & Advantage",
        content: "Quantum computers have already achieved 'quantum supremacy'—performing calculations that would take classical supercomputers thousands of years to complete. As the technology matures, we're moving toward 'quantum advantage' where quantum computers will solve practical, real-world problems more efficiently than classical computers. This includes drug discovery, materials science, financial modeling, and cryptography.",
      },
      {
        title: "Superposition & Entanglement",
        content: "Quantum computing leverages two fundamental quantum phenomena: superposition and entanglement. Superposition allows qubits to be in multiple states at once, exponentially increasing computational power with each added qubit. Entanglement creates correlations between qubits that classical systems cannot replicate, enabling quantum computers to process information in fundamentally new ways.",
      },
      {
        title: "Revolutionary Applications",
        content: "Quantum computers will transform drug discovery by simulating molecular interactions at the quantum level, potentially finding cures for diseases like cancer and Alzheimer's. In cryptography, they'll both threaten current encryption methods and enable quantum-safe communication. They'll optimize complex logistics networks, accelerate machine learning, and model climate change with unprecedented accuracy.",
      },
      {
        title: "The Path Forward",
        content: "Current challenges include maintaining quantum coherence (qubits are extremely fragile), scaling up to thousands of qubits, and developing quantum error correction. Major tech companies and research institutions are racing to build fault-tolerant quantum computers. Hybrid classical-quantum systems are emerging as a practical near-term solution, leveraging the strengths of both computing paradigms.",
      },
    ],
    features: [
      {
        title: "Exponential Speed",
        description: "Solve complex problems millions of times faster",
      },
      {
        title: "Quantum Superposition",
        description: "Process multiple possibilities simultaneously",
      },
      {
        title: "Drug Discovery",
        description: "Simulate molecular interactions for new medicines",
      },
      {
        title: "Cryptography",
        description: "Unbreakable quantum encryption and communication",
      },
      {
        title: "AI Enhancement",
        description: "Accelerate machine learning and optimization",
      },
      {
        title: "Materials Science",
        description: "Design new materials with quantum precision",
      },
    ],
    gradientFrom: "from-chart-2",
    gradientTo: "to-primary",
  },
  neural: {
    id: "neural",
    icon: Brain,
    title: "Neural Interfaces",
    subtitle: "Brain-Computer Interface",
    overview: "Neural interfaces, also known as brain-computer interfaces (BCIs), create direct communication pathways between the brain and external devices. This groundbreaking technology reads and interprets neural signals, enabling control of computers, prosthetics, and other devices through thought alone. It promises to restore lost functions, enhance human capabilities, and create entirely new forms of human-computer interaction.",
    sections: [
      {
        title: "Medical Applications & Restoration",
        content: "BCIs are already helping paralyzed patients regain movement and communication. By decoding brain signals associated with intended movements, these systems can control robotic limbs with remarkable dexterity or enable paralyzed individuals to type messages using only their thoughts. Neural interfaces are also being developed to restore vision to the blind, hearing to the deaf, and even to treat neurological conditions like Parkinson's disease and epilepsy through precise neural stimulation.",
      },
      {
        title: "Reading Neural Signals",
        content: "Modern BCIs use various techniques to record brain activity, from non-invasive methods like EEG (electroencephalography) that measure electrical signals through the scalp, to invasive electrode arrays implanted directly in the brain that can record individual neurons with high precision. Advanced machine learning algorithms decode these neural patterns in real-time, translating thoughts into commands or predicting intended actions.",
      },
      {
        title: "Bidirectional Communication",
        content: "The most advanced neural interfaces are bidirectional—not only reading from the brain but also writing to it. This enables sensory feedback, allowing users of robotic prosthetics to 'feel' what they're touching. Future BCIs could enable direct brain-to-brain communication, transfer memories, or enhance cognitive abilities by providing direct sensory input or computational augmentation.",
      },
      {
        title: "Ethical Considerations & Future",
        content: "As neural interfaces advance, important ethical questions emerge about privacy, identity, and human enhancement. Who owns brain data? Could BCIs be hacked? What happens when technology becomes integrated with our sense of self? Despite these challenges, the potential benefits—from medical treatments to new forms of expression and communication—are driving rapid innovation in this field.",
      },
    ],
    features: [
      {
        title: "Thought Control",
        description: "Operate devices using only your mind",
      },
      {
        title: "Restore Movement",
        description: "Help paralyzed individuals walk and grasp objects",
      },
      {
        title: "Enhanced Senses",
        description: "Restore or augment vision, hearing, and touch",
      },
      {
        title: "Direct Communication",
        description: "Brain-to-brain and brain-to-computer links",
      },
      {
        title: "Treat Conditions",
        description: "Address Parkinson's, epilepsy, and depression",
      },
      {
        title: "Cognitive Enhancement",
        description: "Amplify memory, focus, and learning capabilities",
      },
    ],
    gradientFrom: "from-primary",
    gradientTo: "to-chart-3",
  },
};
