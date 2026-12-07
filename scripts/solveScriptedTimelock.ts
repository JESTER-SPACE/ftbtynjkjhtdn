
const MAX_ITERATIONS = 3_100_000;
const BATCH_SIZE = 512;
const TIME_BUDGET_MS = 4;

interface TimelockChallenge {
  base: string;
  expires_at: number;
  iterations: number;
  mac: string;
  modulus: string;
  token: string;
}

interface TimelockSolution {
  mac: string;
  solution: string;
  token: string;
}

function parseHex(value: string): bigint {
  if (!/^[0-9a-f]+$/.test(value)) {
    throw new Error("Invalid timelock integer");
  }

  return BigInt("0x" + value);
}

function yieldToEventLoop(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, 0));
}

async function repeatedSquaring(
  base: bigint,
  modulus: bigint,
  iterations: number
): Promise<bigint> {
  let result = base;
  let remaining = iterations;

  while (remaining > 0) {
    const deadline = performance.now() + TIME_BUDGET_MS;
    let count = 0;

    do {
      result = (result * result) % modulus;
      remaining--;
      count++;
    } while (
      remaining > 0 &&
      count < BATCH_SIZE &&
      performance.now() < deadline
    );

    if (remaining > 0) {
      await yieldToEventLoop();
    }
  }

  return result;
}

async function solveScriptedTimelockPuzzle(
  base: string,
  modulus: string,
  iterations: number
): Promise<string> {
  if (
    !Number.isInteger(iterations) ||
    iterations < 1 ||
    iterations > MAX_ITERATIONS
  ) {
    throw new Error("Invalid timelock iteration count");
  }

  const n = parseHex(modulus);
  const x = parseHex(base);

  if (n % 2n === 0n || x >= n) {
    throw new Error("Invalid timelock challenge");
  }

  const result = await repeatedSquaring(x, n, iterations);
  return result.toString(16);
}

export async function solveScriptedTimelock(
  challenge: TimelockChallenge,
  now: number = Math.floor(Date.now() / 1000)
): Promise<TimelockSolution> {
  const {
    base,
    expires_at,
    iterations,
    mac,
    modulus,
    token
  } = challenge;

  if (
    base == null ||
    expires_at == null ||
    iterations == null ||
    mac == null ||
    modulus == null ||
    token == null
  ) {
    throw new Error("Incomplete timelock challenge");
  }

//   if (expires_at <= now) {
//     throw new Error("Expired timelock challenge");
//   }

  const solution = await solveScriptedTimelockPuzzle(
    base,
    modulus,
    iterations
  );

  return { mac, solution, token };
}
