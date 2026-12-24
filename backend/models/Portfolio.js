import mongoose from 'mongoose';

const schematicNodeSchema = new mongoose.Schema(
  {
    id: String,
    title: String,
    subtitle: String,
    detail: String,
    x: Number,
    y: Number,
    width: Number,
    height: Number,
    accent: Boolean,
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true },
    order: { type: Number, default: 0 },
    num: String,
    category: String,
    status: String,
    badge: String,
    title: { type: String, required: true },
    oneLiner: String,
    description: String,
    featured: { type: Boolean, default: false },
    metrics: [
      {
        value: String,
        label: String,
      },
    ],
    chips: [String],
    role: String,
    roleDetail: String,
    roleUrl: String,
    roleLinkLabel: String,
    githubUrl: String,
    liveUrl: String,
    image: String,
    imageAlt: String,
    does: [String],
    stack: [String],
    ctaPrompt: String,
    schematic: {
      ariaLabel: String,
      caption: String,
      nodes: [schematicNodeSchema],
      wires: [
        {
          path: String,
          dur: String,
        },
      ],
    },
  },
  { timestamps: true }
);

const portfolioContentSchema = new mongoose.Schema(
  {
    key: { type: String, required: true, unique: true },
    stats: [
      {
        count: Number,
        decimals: Number,
        prefix: String,
        suffix: String,
        label: String,
        dd: String,
      },
    ],
    alsoShipped: [
      {
        title: String,
        description: String,
        meta: String,
        url: String,
      },
    ],
    services: [
      {
        id: String,
        tag: String,
        title: String,
        description: String,
        bullets: [String],
        stack: [String],
      },
    ],
    hireOptions: [
      {
        tag: String,
        title: String,
        bullets: [String],
      },
    ],
    processSteps: [
      {
        step: String,
        title: String,
        description: String,
      },
    ],
    niches: [
      {
        tag: String,
        problem: String,
        bullets: [String],
        built: String,
      },
    ],
    toolbox: [
      {
        category: String,
        items: String,
      },
    ],
    trackRecord: [
      {
        period: String,
        title: String,
        description: String,
      },
    ],
    faqs: [
      {
        question: String,
        answer: String,
      },
    ],
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
export const PortfolioContent = mongoose.model('PortfolioContent', portfolioContentSchema);
