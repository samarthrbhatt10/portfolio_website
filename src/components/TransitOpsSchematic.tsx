export function TransitOpsSchematic() {
  return (
    <div
      className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-surface-2)] p-6 sm:p-8"
      aria-label="Architectural diagram showing concurrent dispatchers safely serialized via Firestore atomic runTransaction"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4">
        <div>
          <p className="font-mono text-xs text-[var(--accent)]">
            Firestore Atomic Trip Lifecycle
          </p>
          <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
            Zero double-bookings under simultaneous dispatch writes
          </p>
        </div>
        <span className="font-mono text-xs text-[var(--text-muted)]">
          runTransaction() guard
        </span>
      </div>

      <svg
        viewBox="0 0 680 280"
        fill="none"
        className="my-4 h-auto w-full"
        role="img"
        aria-label="Concurrency control flow from Dispatcher A and Dispatcher B through Firestore runTransaction to committed vehicle lock"
      >
        {/* Dispatcher A */}
        <rect
          x="16"
          y="26"
          width="176"
          height="84"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="32"
          y="54"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Dispatcher A · t = 0ms
        </text>
        <text
          x="32"
          y="76"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          assign(Vehicle #14)
        </text>
        <text
          x="32"
          y="96"
          fill="var(--accent)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          reads status: idle
        </text>

        {/* Dispatcher B */}
        <rect
          x="16"
          y="168"
          width="176"
          height="84"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="32"
          y="196"
          fill="var(--text-primary)"
          fontSize="13"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Dispatcher B · t = 80ms
        </text>
        <text
          x="32"
          y="218"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="JetBrains Mono, monospace"
        >
          assign(Vehicle #14)
        </text>
        <text
          x="32"
          y="238"
          fill="var(--accent-warm)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          contended write
        </text>

        {/* Arrows into transaction guard */}
        <path
          d="M192 68 C 228 68, 228 118, 256 124"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <path
          d="M192 210 C 228 210, 228 162, 256 156"
          stroke="var(--accent-warm)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Central Firestore Transaction Guard */}
        <rect
          x="256"
          y="74"
          width="172"
          height="132"
          rx="12"
          fill="var(--bg-surface)"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <text
          x="274"
          y="104"
          fill="var(--accent)"
          fontSize="11"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          ATOMIC BOUNDARY
        </text>
        <text
          x="274"
          y="128"
          fill="var(--text-primary)"
          fontSize="14"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          runTransaction()
        </text>
        <text
          x="274"
          y="152"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          1. Verify vehicle.idle
        </text>
        <text
          x="274"
          y="170"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          2. Create Trip doc
        </text>
        <text
          x="274"
          y="188"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          3. Lock status: assigned
        </text>

        {/* Arrows out */}
        <path
          d="M428 118 C 460 118, 464 74, 492 74"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <path
          d="M428 164 C 460 164, 464 206, 492 206"
          stroke="var(--accent-warm)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Committed outcome */}
        <rect
          x="492"
          y="30"
          width="172"
          height="84"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--accent)"
          strokeWidth="1.4"
        />
        <text
          x="508"
          y="58"
          fill="var(--accent)"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          COMMITTED (A)
        </text>
        <text
          x="508"
          y="80"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Trip #409 Active
        </text>
        <text
          x="508"
          y="99"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          Vehicle #14 locked
        </text>

        {/* Rejected outcome */}
        <rect
          x="492"
          y="166"
          width="172"
          height="84"
          rx="10"
          fill="var(--bg-surface)"
          stroke="var(--border-strong)"
          strokeWidth="1.25"
        />
        <text
          x="508"
          y="194"
          fill="var(--accent-warm)"
          fontSize="11.5"
          fontWeight="600"
          fontFamily="JetBrains Mono, monospace"
        >
          SAFELY ABORTED (B)
        </text>
        <text
          x="508"
          y="216"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="600"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Conflict Surfaced
        </text>
        <text
          x="508"
          y="235"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="JetBrains Mono, monospace"
        >
          UI suggests next idle
        </text>
      </svg>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-4 text-xs text-[var(--text-muted)]">
        <span className="font-mono">Idle → Assigned → In-Transit → Completed</span>
        <span>React 19 · Vite · Firebase Firestore</span>
      </div>
    </div>
  );
}
