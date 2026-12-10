const dict = {
  "metaTitle": "Export YouTube Comments & Live Chat to CSV, Excel – Free",
  "metaDesc": "Free Chrome extension to export YouTube comments, replies, community posts and live chat to CSV, Excel, JSON, HTML or TXT. No login needed.",
  "nav": {
    "how": "How it works",
    "features": "Features",
    "faq": "FAQ",
    "privacy": "Privacy Policy"
  },
  "heroTitle": "Export YouTube comments and live chat",
  "heroSub": "A free Chrome extension that downloads the comments, replies, community posts and live chat of a video as CSV, Excel, JSON, HTML or TXT.",
  "cta": "Add to Chrome",
  "ctaSoon": "Coming soon to the Chrome Web Store",
  "badges": [
    "Free",
    "No login needed",
    "Runs in your browser"
  ],
  "shotAlt": [
    "Table of exported YouTube comments with search and filters",
    "Export form for a YouTube video link",
    "Live progress while comments are collected",
    "Table of an exported YouTube live chat with timestamps and Super Chats"
  ],
  "stepsTitle": "How to download YouTube comments",
  "steps": [
    [
      "Open a video or post",
      "Click “Export comments” next to the comment count, or click the toolbar icon and paste the link of a video, live stream or community post."
    ],
    [
      "Start the export",
      "Choose Comments or Live chat, decide whether to include replies and follow the progress live."
    ],
    [
      "Download your file",
      "Search, filter and sort the results, then export them as CSV, Excel, JSON, HTML or TXT."
    ]
  ],
  "newTitle": "New in version 1.1",
  "news": [
    [
      "Live chat export",
      "Export the chat of a live stream or a past stream: message text, video timestamp, Super Chats, memberships and owner, moderator, member, verified and bot flags."
    ],
    [
      "Button in the chat header",
      "A “Comment Exporter” button appears in YouTube’s live chat. Choose a format and the file downloads when the export is done."
    ],
    [
      "Community posts",
      "Paste a community post link to export its comments and replies, just like a video."
    ],
    [
      "Five export formats",
      "Download as CSV, Excel, JSON, HTML or TXT, with the columns and filters you picked."
    ]
  ],
  "featuresTitle": "Everything in one export",
  "features": [
    [
      "Comments and replies",
      "Collect top-level comments together with their reply threads."
    ],
    [
      "Useful data",
      "Author, channel, text, likes, replies, publish time, owner and member flags."
    ],
    [
      "Search and filters",
      "Find comments by text or author and sort by likes or replies."
    ],
    [
      "Export history",
      "Reopen earlier exports and download them again."
    ],
    [
      "Rate-limit handling",
      "The extension waits and retries automatically when YouTube limits requests."
    ],
    [
      "Private by design",
      "Results are stored on your device and are not sent to the developer."
    ]
  ],
  "faqTitle": "Frequently asked questions",
  "faq": [
    [
      "Is it free?",
      "Yes. There are no paid plans."
    ],
    [
      "Do I need to sign in or enter a password?",
      "No. The extension never asks for your YouTube or Google password."
    ],
    [
      "Why is my row count different from YouTube’s number?",
      "YouTube counts replies too, so turn on “Include replies”. Deleted, held or hidden comments may still be counted by YouTube."
    ],
    [
      "Which file formats can I download?",
      "CSV, Excel (.xlsx), JSON, HTML and TXT. The CSV is UTF-8 encoded, so it opens correctly in Excel and Google Sheets."
    ],
    [
      "Can I export live chat?",
      "Yes. For a past stream you get the full chat replay. For a stream that is live now, the extension records messages until you press “Stop & save”. Use the “Comment Exporter” button in the chat header or choose “Live chat” in the extension."
    ],
    [
      "Does it work with community posts?",
      "Yes. Paste a community post link (youtube.com/post/… or a channel posts link ending in ?lb=…) to export its comments and replies."
    ],
    [
      "How does the “Is Bot” column work?",
      "YouTube does not label bots, so this column is a best guess based on well-known bot names such as Nightbot and StreamElements."
    ]
  ],
  "disclaimer": "Not affiliated with, endorsed by or sponsored by YouTube or Google. YouTube is a trademark of Google LLC.",
  "privacy": {
    "title": "Privacy Policy",
    "metaDesc": "How Comment Exporter for YouTube handles data: exports are stored on your device and are not sent to the developer.",
    "updated": "Last updated",
    "intro": "Comment Exporter for YouTube is a Chrome extension that exports YouTube comments, community post comments and live chat messages to files such as CSV, Excel, JSON, HTML or TXT.",
    "sections": [
      [
        "What the extension processes",
        "When you start an export, the extension requests the comments or live chat from YouTube using your browser’s existing YouTube session. It processes the video or post title, channel name, comment or chat message text, author names, channel IDs, profile picture links, publish times, like counts, reply counts and, for live chat, message types, Super Chat amounts and badges (owner, moderator, member, verified). It does not read or store your password or cookies."
      ],
      [
        "Where data is stored",
        "Export results and your settings are stored only in your browser on your device. Exported files (CSV, Excel, JSON, HTML or TXT) are saved to your computer when you choose to download them."
      ],
      [
        "Sharing",
        "The developer does not collect, receive, sell or share your data. The extension has no analytics or advertising trackers. It communicates with YouTube to fetch comments and loads thumbnails and profile pictures from YouTube’s image servers."
      ],
      [
        "Deleting your data",
        "You can delete any export inside the extension. Uninstalling the extension removes the data it stored in your browser. Downloaded files stay on your computer until you delete them."
      ],
      [
        "Buttons added to YouTube pages",
        "The extension adds an “Export comments” button next to the comment count and a “Comment Exporter” button to the live chat header. They only open the exporter; they do not read your activity on YouTube or send anything to the developer."
      ],
      [
        "This website",
        "This website sets no cookies and uses no analytics. The hosting provider may keep standard server logs."
      ],
      [
        "Limited Use",
        "The use of information handled by this extension adheres to the Chrome Web Store User Data Policy, including the Limited Use requirements."
      ]
    ],
    "contact": "Contact",
    "contactFallback": "You can contact us through the support section of the Chrome Web Store listing.",
    "prevails": "If this translation differs from the English version, the English version applies:"
  }
};
export default dict;
