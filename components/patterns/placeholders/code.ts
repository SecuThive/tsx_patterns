import { type CodeFile } from '@/lib/patterns';

const snippet = String.raw`'use client';

export default function ComingSoonPreview() {
  return (
    <section
      style={{
        border: '1px dashed rgba(148, 163, 184, 0.4)',
        padding: '1.5rem',
        borderRadius: '1rem',
        color: 'white',
      }}
    >
      <p style={{ textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: '0.65rem', opacity: 0.7 }}>Work in progress</p>
      <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>Pattern documentation coming soon</h3>
      <p style={{ fontSize: '0.9rem', opacity: 0.7 }}>Follow the repository or changelog to get notified when the full Preview/Code experience lands.</p>
    </section>
  );
}
`;

export const files: readonly CodeFile[] = [
  {
    label: 'ComingSoon.tsx',
    language: 'tsx',
    code: snippet,
  },
];

export default { files };
