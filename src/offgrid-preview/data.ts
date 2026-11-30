// What the preview shows: Offgrid's model catalog with the sizes and memory estimates the app reports on a 16 GB Mac,
// and two chats copied from runs of Qwen3 0.6B. Answers are kept as finished HTML (the app renders Markdown and
// highlights code; here that work is done once, by hand, to keep the page light).

export interface Model {
  id: string;
  name: string;
  maker: string;
  summary: string;
  params: string;
  size: string;
  memory: string;
  reasoning: boolean;
  ready: boolean;
}

export const MODELS: readonly Model[] = [
  {
    id: 'qwen3-0.6b',
    name: 'Qwen3 0.6B',
    maker: 'Alibaba',
    summary: 'Smallest download. Quick answers and short rewrites on any machine.',
    params: '0.6B',
    size: '382 MB',
    memory: '1.4 GB',
    reasoning: true,
    ready: true,
  },
  {
    id: 'llama-3.2-1b',
    name: 'Llama 3.2 1B',
    maker: 'Meta',
    summary: 'Light and direct. Good for summaries and everyday questions.',
    params: '1B',
    size: '773 MB',
    memory: '1.5 GB',
    reasoning: false,
    ready: false,
  },
  {
    id: 'qwen3-1.7b',
    name: 'Qwen3 1.7B',
    maker: 'Alibaba',
    summary: 'A good balance for laptops with 8 GB of memory.',
    params: '1.7B',
    size: '1.1 GB',
    memory: '2.2 GB',
    reasoning: true,
    ready: false,
  },
  {
    id: 'qwen3-4b',
    name: 'Qwen3 4B',
    maker: 'Alibaba',
    summary: 'Noticeably better writing and code. Comfortable with 16 GB.',
    params: '4B',
    size: '2.5 GB',
    memory: '3.9 GB',
    reasoning: true,
    ready: false,
  },
  {
    id: 'qwen3-8b',
    name: 'Qwen3 8B',
    maker: 'Alibaba',
    summary: 'The strongest answers here. Wants a fast GPU and spare memory.',
    params: '8B',
    size: '5.0 GB',
    memory: '6.1 GB',
    reasoning: true,
    ready: false,
  },
];

export const MODEL_NAME = 'Qwen3 0.6B';

/** A piece of an answer: finished HTML, or a code block with its plain text for the Copy button. */
export type Block = { html: string } | { lang: string; html: string; text: string };

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  /** The plain text: what Copy and search use. */
  text: string;
  blocks?: Block[];
  thinking?: string;
  /** The facts under an answer: model, speed, time to start, device. */
  facts?: string[];
  error?: string;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
}

const CODE = `def reverse_string(s: str) -> str:
    return s[::-1]

print(reverse_string("offgrid"))  # dirgffo`;

// the code above with the classes the app's highlighting gives it (k keyword, t title, b built-in, s string, n number,
// c comment)
const CODE_HTML = `<span class="k">def</span> <span class="t">reverse_string</span>(s: <span class="b">str</span>) -&gt; <span class="b">str</span>:
    <span class="k">return</span> s[::<span class="n">-1</span>]

<span class="b">print</span>(reverse_string(<span class="s">"offgrid"</span>))  <span class="c"># dirgffo</span>`;

export const CHATS: Chat[] = [
  {
    id: 'reverse',
    title: 'Write a short Python function that reverses a s…',
    messages: [
      {
        id: 'r1',
        role: 'user',
        text: 'Write a short Python function that reverses a string. Use a code block.',
      },
      {
        id: 'r2',
        role: 'assistant',
        thinking:
          'They want a short function and a code block. Slicing with a step of -1 is the usual way in Python, so one line is enough. I can show a call too.',
        text: `Here is a short Python function that reverses a string:\n\n${CODE}\n\nThe slice s[::-1] walks the whole string with a step of -1, so it reads the characters from the last to the first.`,
        blocks: [
          { html: '<p>Here is a short Python function that reverses a string:</p>' },
          { lang: 'python', html: CODE_HTML, text: CODE },
          {
            html: '<p>The slice <code>s[::-1]</code> walks the whole string with a step of <strong>-1</strong>, so it reads the characters from the last to the first.</p>',
          },
        ],
        facts: [MODEL_NAME, '205 tokens/s', '0.2 s to start', 'on GPU'],
      },
      { id: 'r3', role: 'user', text: 'My favourite colour is teal. Reply with OK.' },
      {
        id: 'r4',
        role: 'assistant',
        text: 'OK.',
        blocks: [{ html: '<p>OK.</p>' }],
        facts: [MODEL_NAME, '189 tokens/s', 'on GPU'],
      },
    ],
  },
  {
    id: 'prime',
    title: 'Is 17 prime? Answer in one sentence.',
    messages: [
      { id: 'p1', role: 'user', text: 'Is 17 prime? Answer in one sentence.' },
      {
        id: 'p2',
        role: 'assistant',
        thinking:
          'Check divisors up to the square root of 17, which is a little over 4. 17 is odd, 1 + 7 = 8 is not a multiple of 3, and 4 is covered by 2. No divisors, so it is prime.',
        text: 'Yes, 17 is a prime number: it has no divisors other than 1 and itself.',
        blocks: [{ html: '<p>Yes, 17 is a prime number: it has no divisors other than 1 and itself.</p>' }],
        facts: [MODEL_NAME, '212 tokens/s', '0.1 s to start', 'on GPU'],
      },
    ],
  },
];

export const STARTERS = [
  'Explain how a local language model works, in plain words',
  'Rewrite this to sound friendlier: ',
  'Write a Python function that removes duplicate lines from a file',
];
