import { Article, Category } from './types';

export const mockCategories: Category[] = [
  {
    id: 'cat-1',
    name: 'Mobile & Hardware',
    slug: 'mobile-hardware',
    description: 'Tips, tricks, and maintenance guides for smartphones and tablets.',
    icon: 'Smartphone'
  },
  {
    id: 'cat-2',
    name: 'AI & Software',
    slug: 'ai-software',
    description: 'Practical guides to modern AI tools, utilities, and applications.',
    icon: 'Cpu'
  },
  {
    id: 'cat-3',
    name: 'Security & Privacy',
    slug: 'security-privacy',
    description: 'Keep your personal data safe with straightforward security habits.',
    icon: 'ShieldCheck'
  },
  {
    id: 'cat-4',
    name: 'Connectivity',
    slug: 'connectivity',
    description: 'Understanding data bundles, Wi-Fi networks, and mobile plans.',
    icon: 'Wifi'
  }
];

export const mockArticles: Article[] = [
  {
    id: 'art-1',
    title: 'How to Back Up Your Android Phone Before It Is Too Late',
    slug: 'how-to-back-up-your-android-phone',
    type: 'guide',
    status: 'published',
    excerpt: 'A step-by-step walkthrough to safely saving your photos, messages, contacts, and app data to the cloud or local storage.',
    body: `Losing your phone is stressful, but losing irreplaceable family photos and important messages because you never backed up is devastating. Fortunately, setting up a robust backup routine on Android takes less than ten minutes.\n\n### Step 1: Google Account Backup\nOpen your phone's Settings app, navigate to Google > Backup, and ensure that "Backup by Google One" is turned on. This automatically backs up your device settings, text messages, call history, and app data.\n\n### Step 2: Photos and Videos\nInstall Google Photos or your preferred cloud gallery app. Enable automatic backup over Wi-Fi so your pictures are stored securely in the cloud the moment you take them.\n\n### Step 3: Local Backup for Large Files\nFor maximum peace of mind, connect your phone to a computer via USB cable once a month and transfer your downloads, documents, and offline media folders directly to an external drive.`,
    coverImage: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'mobile-hardware',
    tags: ['Android', 'Backup', 'Security', 'Tutorial'],
    seo: {
      metaTitle: 'How to Back Up Your Android Phone (Step-by-Step Guide)',
      metaDescription: 'Learn how to back up your Android photos, messages, and settings securely to prevent data loss.',
      focusQuestion: 'How do I back up my Android phone?'
    },
    publishedAt: '2026-06-10T08:00:00Z',
    updatedAt: '2026-06-12T10:00:00Z'
  },
  {
    id: 'art-2',
    title: 'The Best Free AI Tools Everyone Should Know in 2026',
    slug: 'best-free-ai-tools-2026',
    type: 'news',
    status: 'published',
    excerpt: 'Discover high-utility, zero-cost AI assistants and productivity utilities that streamline writing, summarization, and coding.',
    body: `Artificial intelligence has matured from experimental chatbots into everyday utilities that save hours of repetitive work. Here are the top free AI tools worth bookmarking this year.\n\n### 1. Smart Note Summarizers\nModern text engines can digest 50-page PDFs in seconds, extracting key takeaways, action items, and executive summaries without charging a monthly subscription fee.\n\n### 2. Browser-Integrated Assistants\nLightweight sidebar models now help draft emails, translate languages instantly across web pages, and proofread correspondence directly inside your browser.\n\n### 3. Open-Model Code and Writing Helpers\nLocal and web-hosted open models offer robust coding completion and creative brainstorming support with strong privacy guarantees.`,
    coverImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'ai-software',
    tags: ['AI', 'Productivity', 'Free Tools', 'News'],
    seo: {
      metaTitle: 'Best Free AI Tools in 2026 for Productivity',
      metaDescription: 'Explore the top free AI utilities for writing, summarization, and daily workflow enhancement.',
      focusQuestion: 'What are the best free AI tools?'
    },
    publishedAt: '2026-06-14T09:30:00Z',
    updatedAt: '2026-06-14T09:30:00Z'
  },
  {
    id: 'art-3',
    title: 'Understanding Your Data Bundle: How to Stop Wasting Megabytes',
    slug: 'understanding-your-data-bundle',
    type: 'guide',
    status: 'published',
    excerpt: 'Demystifying background app refresh, video streaming bitrates, and automatic downloads that drain your mobile allowance.',
    body: `Have you ever wondered why your monthly data bundle vanishes halfway through the billing cycle even when you feel like you are barely browsing? The culprit is almost always background data usage.\n\n### Common Data Drains\n1. **Autoplay Videos**: Social media feeds load high-definition video clips automatically as you scroll.\n2. **Cloud Syncing over Cellular**: Large photo backups running while on mobile data rather than Wi-Fi.\n3. **Background App Refresh**: Apps fetching fresh ads and news feeds when idle.\n\n### How to Take Control\nGo into your network settings and restrict background data for heavy media applications. Turn on data saver modes and configure video streaming apps to default to 720p or lower on mobile connections.`,
    coverImage: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'connectivity',
    tags: ['Data', 'Mobile Plan', 'Savings', 'Tips'],
    seo: {
      metaTitle: 'Understanding Your Data Bundle & Saving Megabytes',
      metaDescription: 'Practical ways to stop background data drain and stretch your mobile internet allowance.',
      focusQuestion: 'Why is my data bundle running out so fast?'
    },
    publishedAt: '2026-06-08T11:15:00Z',
    updatedAt: '2026-06-08T11:15:00Z'
  },
  {
    id: 'art-4',
    title: 'Phone Storage Full? Here Is How to Clear Gigabytes Instantly',
    slug: 'phone-storage-full-fix',
    type: 'guide',
    status: 'published',
    excerpt: 'Simple, non-destructive methods to reclaim precious gigabytes on iOS and Android without losing your favorite apps.',
    body: `Seeing the dreaded "Storage Full" notification right when you want to capture a memorable video is frustrating. Before deleting precious memories, use these quick storage reclamation techniques.\n\n### Clear App Cache Files\nMessaging apps, social networks, and streaming services accumulate gigabytes of temporary cached data. Clear these caches from your system settings.\n\n### Offload Unused Apps\nIdentify applications you have not opened in six months and uninstall them. Your account data remains safely in the cloud if you ever reinstall them.\n\n### Clean Up Duplicate Photos\nMost modern phone galleries feature built-in duplicate finders and blurry photo detectors that let you sweep away redundant shots in one tap.`,
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'mobile-hardware',
    tags: ['Storage', 'Cleanup', 'Android', 'iOS'],
    seo: {
      metaTitle: 'Phone Storage Full? Quick Fixes to Free Up Space',
      metaDescription: 'Clear gigabytes of storage space on your smartphone quickly and safely.',
      focusQuestion: 'How can I free up phone storage without deleting photos?'
    },
    publishedAt: '2026-06-05T14:20:00Z',
    updatedAt: '2026-06-05T14:20:00Z'
  },
  {
    id: 'art-5',
    title: 'Setting Up Two-Factor Authentication Without Losing Your Mind',
    slug: 'setting-up-two-factor-authentication',
    type: 'news',
    status: 'published',
    excerpt: 'A jargon-free guide to securing your email, banking, and social accounts with authenticator apps and passkeys.',
    body: `Passwords alone are no longer enough to protect your digital identity from credential stuffing attacks. Two-factor authentication (2FA) adds an essential second layer of defense.\n\n### Why SMS 2FA is Not Enough\nWhile text message codes are better than nothing, SIM-swapping attacks make SMS vulnerable. Dedicated authenticator apps or hardware passkeys offer vastly superior security.\n\n### Getting Started\nDownload a reputable authenticator app on your phone, scan the QR code provided by your email or banking security settings, and securely store your backup recovery codes in a physical notebook or encrypted vault.`,
    coverImage: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'security-privacy',
    tags: ['Security', '2FA', 'Privacy', 'Passkeys'],
    seo: {
      metaTitle: 'Setting Up Two-Factor Authentication (2FA) Safely',
      metaDescription: 'Protect your accounts with easy-to-use authenticator apps and secure login habits.',
      focusQuestion: 'How do I set up two-factor authentication?'
    },
    publishedAt: '2026-06-01T09:00:00Z',
    updatedAt: '2026-06-01T09:00:00Z'
  },
  {
    id: 'art-6',
    title: 'Cheap Smartphones That Are Actually Worth Buying in 2026',
    slug: 'cheap-smartphones-worth-buying',
    type: 'news',
    status: 'draft',
    excerpt: 'An evaluation of budget handsets offering premium build quality, reliable battery life, and multi-year software support.',
    body: `Draft article content reviewing budget smartphones for 2026. This draft is not published yet and should not appear on the home page feed until editorial review is complete.`,
    coverImage: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    categorySlug: 'mobile-hardware',
    tags: ['Smartphones', 'Budget', 'Hardware', 'Draft'],
    seo: {
      metaTitle: 'Best Cheap Smartphones in 2026 (Draft)',
      metaDescription: 'Draft review of budget phones.',
      focusQuestion: 'What is the best budget smartphone?'
    },
    publishedAt: '2026-06-18T12:00:00Z',
    updatedAt: '2026-06-18T12:00:00Z'
  }
];
