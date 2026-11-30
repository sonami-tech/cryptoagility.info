import type { Ecosystem } from './types'

export const RESEARCH_DATE = 'November 29, 2026'

export const ecosystems: Ecosystem[] = [
  {
    name: 'CKB',
    ticker: 'CKB',
    level: 1,
    state: 'Mature',
    currentSchemes: 'secp256k1 is the default lock, and any scheme can run as a lock script.',
    pqSchemes: 'SPHINCS+ (SLH-DSA) is live on mainnet, and any other scheme can be deployed.',
    mechanism: 'Anyone deploys a new lock script to CKB-VM and uses it at once, with no fork or vote.',
    summary:
      'CKB does not hard-code any signature scheme in consensus. Locks are RISC-V programs, so anyone can deploy a new scheme and move funds to it. This design has been live since mainnet launch in 2019.',
    keyMilestones: [
      { date: '2019-11', event: 'CKB mainnet launches with programmable lock scripts.' },
      { date: '2023', event: 'Cryptape builds a SPHINCS+ quantum-resistant lock script.' },
      { date: '2025', event: 'The SPHINCS+ lock script is deployed on CKB mainnet.' },
      { date: '2026-11', event: 'A Sōnami drill deploys a hybrid HAETAE-5 and QR-UOV lock on testnet in about an hour.' },
    ],
    sources: [
      { title: 'Native Quantum Resistance (Nervos Docs)', url: 'https://docs.nervos.org/docs/ckb-features/native-quantum-resistance', date: 'unknown' },
      { title: 'cryptape/quantum-resistant-lock-script', url: 'https://github.com/cryptape/quantum-resistant-lock-script', date: 'unknown' },
      { title: 'Q-Day: A Worst-Case Analysis of Crypto Agility', url: 'https://blog.sonami.cc/posts/post-quantum-hybrid-lock-ckb/', date: '2026-11-28' },
    ],
    confidence: 'high',
  },
  {
    name: 'NEAR',
    ticker: 'NEAR',
    level: 2,
    state: 'Fully Operational',
    currentSchemes: 'Ed25519 and secp256k1 access keys are supported.',
    pqSchemes: 'ML-DSA access keys are live and rotatable.',
    mechanism: 'A protocol upgrade adds a new key type, and then users add or rotate access keys freely.',
    summary:
      'NEAR accounts hold many access keys and users can add or remove keys at any time. Adding a new key type needs a protocol upgrade. ML-DSA keys are live, so users can rotate to a post-quantum key today.',
    keyMilestones: [],
    sources: [],
    confidence: 'medium',
  },
  {
    name: 'Algorand',
    ticker: 'ALGO',
    level: 2,
    state: 'Partially Live',
    currentSchemes: 'Ed25519 is the account scheme, and accounts can rekey to another authorizer.',
    pqSchemes: 'Falcon is live in logic signature accounts and in State Proofs.',
    mechanism: 'A consensus upgrade adds new opcodes or schemes, and then accounts can rekey to use them.',
    summary:
      'Algorand added a Falcon verify opcode and Falcon-based State Proofs through consensus upgrades. Users can rekey accounts to Falcon-guarded logic. Wider post-quantum work is still in progress.',
    keyMilestones: [],
    sources: [],
    confidence: 'medium',
  },
  {
    name: 'XRP Ledger',
    ticker: 'XRP',
    level: 3,
    state: 'Planned',
    currentSchemes: 'secp256k1 and Ed25519 are supported, with regular key rotation.',
    pqSchemes: 'Post-quantum schemes are planned but not live.',
    mechanism: 'New algorithms need an amendment that validators vote in.',
    summary:
      'The XRP Ledger lets users rotate regular keys and use multisig. New signature algorithms still need an amendment. Post-quantum support is on the roadmap.',
    keyMilestones: [],
    sources: [],
    confidence: 'medium',
  },
]
